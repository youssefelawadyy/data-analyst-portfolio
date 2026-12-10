import { BufferAttribute, BufferGeometry, Color, LineBasicMaterial, LineLoop, OrthographicCamera, Points, Scene, ShaderMaterial } from "three";
import type { Experience } from "./renderer";

type Point = { x: number; y: number; emphasis: number };

export function createApproachScene(compact: boolean): Experience {
  const count = compact ? 65 : 105;
  const positions = new Float32Array(count * 3);
  const emphasis = new Float32Array(count);
  let seed = 314159;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const layouts: Point[][] = Array.from({ length: 5 }, () => []);
  const centers = [[-.52, .19], [0, -.32], [.49, .26]];
  for (let i = 0; i < count; i++) {
    const a = random(), b = random(), c = random();
    const group = i % 3;
    const [centerX, centerY] = centers[group];
    const angle = a * Math.PI * 2;
    const radius = Math.sqrt(b) * .22;
    const clusterX = centerX + Math.cos(angle) * radius;
    const clusterY = centerY + Math.sin(angle) * radius;
    layouts[0].push({ x: (a - .5) * 1.66, y: (b - .5) * 1.55, emphasis: .24 + c * .24 });
    layouts[1].push({
      x: ((i % 13) / 12 - .5) * 1.56,
      y: (.5 - Math.floor(i / 13) / (Math.ceil(count / 13) - 1)) * 1.32,
      emphasis: i % 11 === 0 ? .10 : .48,
    });
    layouts[2].push({ x: clusterX, y: clusterY, emphasis: .47 + group * .05 });
    layouts[3].push({ x: clusterX, y: clusterY, emphasis: group === 2 ? .98 : .25 });
    const t = a;
    const endpoint = i % 4;
    layouts[4].push({
      x: endpoint === 0 ? .25 + t * .46 : endpoint === 1 ? .71 - t * .34 : endpoint === 2 ? .71 - t * .34 : -.67 + t * .93,
      y: (endpoint === 1 ? t * .43 : endpoint === 2 ? -t * .43 : 0) + (b - .5) * .055,
      emphasis: endpoint === 3 && t < .36 ? .48 : .88,
    });
  }

  const geometry = new BufferGeometry();
  const position = new BufferAttribute(positions, 3);
  const strength = new BufferAttribute(emphasis, 1);
  geometry.setAttribute("position", position);
  geometry.setAttribute("strength", strength);
  const material = new ShaderMaterial({
    uniforms: { ratio: { value: 1 }, aspect: { value: 1 }, ink: { value: new Color() }, teal: { value: new Color() } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float ratio;
      uniform float aspect;
      attribute float strength;
      varying float value;
      void main() {
        value = strength;
        float scale = clamp(1.65 / aspect, .60, 1.);
        gl_Position = vec4(position.x * scale, position.y, 0., 1.);
        gl_PointSize = (3.3 + strength * 4.5) * ratio;
      }
    `,
    fragmentShader: `
      uniform vec3 ink;
      uniform vec3 teal;
      varying float value;
      void main() {
        float shape = 1. - smoothstep(.28, .5, length(gl_PointCoord - .5));
        gl_FragColor = vec4(mix(ink, teal, smoothstep(.55, .93, value)), shape * (.18 + .76 * value));
      }
    `,
  });

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 10);
  camera.position.z = 1;
  const particles = new Points(geometry, material);
  particles.frustumCulled = false;
  scene.add(particles);
  const ringGeometry = new BufferGeometry();
  const ringPositions = new Float32Array(48 * 3);
  for (let i = 0; i < 48; i++) {
    const angle = i * Math.PI / 24;
    ringPositions[i * 3] = .49 + Math.cos(angle) * .28;
    ringPositions[i * 3 + 1] = .26 + Math.sin(angle) * .28;
  }
  ringGeometry.setAttribute("position", new BufferAttribute(ringPositions, 3));
  const ringMaterial = new LineBasicMaterial({ transparent: true, depthWrite: false });
  const ring = new LineLoop(ringGeometry, ringMaterial);
  ring.visible = false;
  scene.add(ring);
  let current: number | undefined;

  return {
    scene,
    camera,
    setPalette({ ink, teal, line }) {
      material.uniforms.ink.value.copy(ink);
      material.uniforms.teal.value.copy(teal);
      ringMaterial.color.copy(line);
    },
    update(_, __, ___, ratio, progress, delta, aspect) {
      current ??= progress;
      current += (progress - current) * (1 - Math.exp(-Math.max(delta, 1 / 60) * 12));
      const moving = Math.abs(progress - current) > .006;
      if (!moving) current = progress;
      const from = Math.min(3, Math.floor(current));
      const amount = current - from;
      const mix = amount * amount * (3 - 2 * amount);
      for (let i = 0; i < count; i++) {
        const a = layouts[from][i], b = layouts[from + 1][i];
        positions[i * 3] = a.x + (b.x - a.x) * mix;
        positions[i * 3 + 1] = a.y + (b.y - a.y) * mix;
        emphasis[i] = a.emphasis + (b.emphasis - a.emphasis) * mix;
      }
      position.needsUpdate = strength.needsUpdate = true;
      material.uniforms.ratio.value = ratio;
      material.uniforms.aspect.value = aspect;
      const insight = Math.max(0, 1 - Math.abs(current - 3) / .6);
      ring.visible = insight > .01;
      ring.scale.x = Math.min(1, Math.max(.60, 1.65 / aspect));
      ringMaterial.opacity = insight * .59;
      return moving;
    },
    dispose() {
      scene.remove(particles);
      geometry.dispose();
      material.dispose();
      scene.remove(ring);
      ringGeometry.dispose();
      ringMaterial.dispose();
    },
  };
}
