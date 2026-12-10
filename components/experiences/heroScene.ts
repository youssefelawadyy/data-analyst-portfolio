import { BufferAttribute, BufferGeometry, Color, OrthographicCamera, Points, Scene, ShaderMaterial, Vector2 } from "three";
import type { Experience } from "./renderer";

export function createHeroScene(compact: boolean): Experience {
  const count = compact ? 22 : 52;
  const positions = new Float32Array(count * 3);
  const variation = new Float32Array(count);
  const group = new Float32Array(count);
  let seed = 2701;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const cluster = i % 6;
    const side = cluster % 2 ? 1 : -1;
    const band = Math.floor(cluster / 2);
    const offset = random() - .5;
    positions[i * 3] = side * (.58 + band * .095) + offset * .37;
    positions[i * 3 + 1] = .62 - band * .52 + offset * .27 + (random() - .5) * .29;
    variation[i] = random();
    group[i] = cluster;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("variation", new BufferAttribute(variation, 1));
  geometry.setAttribute("groupId", new BufferAttribute(group, 1));
  const uniforms = {
    teal: { value: new Color() },
    gold: { value: new Color() },
    time: { value: 0 },
    ratio: { value: 1 },
    pointer: { value: new Vector2(-10, -10) },
  };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float time;
      uniform float ratio;
      uniform vec2 pointer;
      attribute float variation;
      attribute float groupId;
      varying float seed;
      void main() {
        seed = variation;
        vec2 point = position.xy;
        float phase = time * .32 + groupId * 1.23;
        vec2 sharedShift = vec2(sin(phase), cos(phase * .83)) * .036;
        point += sharedShift + vec2(sin(phase + seed * 2.), cos(phase + seed * 3.)) * .009;
        vec2 delta = point - pointer;
        float nearby = 1. - smoothstep(0., .43, length(delta));
        point += delta * nearby * .31;
        gl_Position = vec4(point, 0., 1.);
        gl_PointSize = (2. + seed * 3.5) * ratio;
      }`,
    fragmentShader: `
      uniform vec3 teal;
      uniform vec3 gold;
      varying float seed;
      void main() {
        float edge = 1. - smoothstep(.28, .5, length(gl_PointCoord - .5));
        gl_FragColor = vec4(mix(teal, gold, step(.74, seed)), edge * (.25 + seed * .32));
      }`,
  });

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 10);
  camera.position.z = 2;
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  return {
    scene,
    camera,
    setPalette({ teal, heroGold }) {
      uniforms.teal.value.copy(teal);
      uniforms.gold.value.copy(heroGold);
    },
    update(seconds, x, y, ratio) {
      uniforms.time.value = seconds;
      uniforms.ratio.value = ratio;
      uniforms.pointer.value.set(x, y);
    },
    dispose() {
      scene.remove(points);
      geometry.dispose();
      material.dispose();
    },
  };
}
