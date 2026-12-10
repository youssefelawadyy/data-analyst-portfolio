import { BufferAttribute, BufferGeometry, Color, LineBasicMaterial, LineSegments, OrthographicCamera, Points, Scene, ShaderMaterial } from "three";
import type { Experience } from "./renderer";

type Variant = "connections" | "purpose";

export function createTransitionScene(variant: Variant, compact: boolean): Experience {
  const nodes = compact ? 9 : 15;
  const count = nodes * 2;
  const positions = new Float32Array(count * 3);
  const source = new Float32Array(count * 2);
  const destination = new Float32Array(count * 2);
  const weights = new Float32Array(count);
  const links: [number, number][] = [];
  let seed = variant === "connections" ? 7211 : 4037;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const branch = i >= nodes;
    const index = i % nodes;
    const t = index / (nodes - 1);
    const x = -0.89 + t * 1.78;
    const wave = Math.sin(t * Math.PI * 2 + .25);
    const y = variant === "purpose" ? wave * .51 + (branch ? .15 : -.12)
      : (index % 2 ? .28 : -.25) + (branch ? .28 : -.11);
    destination[i * 2] = x + (branch ? .026 : 0);
    destination[i * 2 + 1] = y;
    source[i * 2] = variant === "purpose"
      ? (Math.round(t * 4) / 4 - .5) * 1.55 + (random() - .5) * .24
      : x + (random() - .5) * .19;
    source[i * 2 + 1] = (random() - .5) * 1.55;
    weights[i] = i % 5 === 2 ? 1 : branch ? .28 : .58;

    if (index > 0) links.push([i - 1, i]);
    if (variant === "connections" && branch && index % 2 === 0) {
      links.push([i, index]);
    }
  }

  const pointsGeometry = new BufferGeometry();
  const pointsPosition = new BufferAttribute(positions, 3);
  pointsGeometry.setAttribute("position", pointsPosition);
  pointsGeometry.setAttribute("weight", new BufferAttribute(weights, 1));

  const lineGeometry = new BufferGeometry();
  const linePositions = new BufferAttribute(new Float32Array(links.length * 6), 3);
  lineGeometry.setAttribute("position", linePositions);

  const pointsMaterial = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ratio: { value: 1 }, clarity: { value: 0 }, ink: { value: new Color() }, teal: { value: new Color() }, gold: { value: new Color() } },
    vertexShader: `
      uniform float ratio;
      attribute float weight;
      varying float emphasis;
      void main() {
        emphasis = weight;
        gl_Position = vec4(position.xy, 0., 1.);
        gl_PointSize = (2.6 + weight * 3.8) * ratio;
      }`,
    fragmentShader: `
      uniform float clarity;
      uniform vec3 ink;
      uniform vec3 teal;
      uniform vec3 gold;
      varying float emphasis;
      void main() {
        float edge = 1. - smoothstep(.30, .5, length(gl_PointCoord - .5));
        vec3 color = mix(ink, teal, min(.92, .25 + clarity * .67));
        color = mix(color, gold, smoothstep(.72, 1., emphasis) * .82);
        gl_FragColor = vec4(color, edge * (.36 + .43 * emphasis));
      }`,
  });

  const lineMaterial = new LineBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  const lines = new LineSegments(lineGeometry, lineMaterial);
  const points = new Points(pointsGeometry, pointsMaterial);
  points.frustumCulled = lines.frustumCulled = false;
  points.renderOrder = 1;
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 10);
  camera.position.z = 1;
  scene.add(lines, points);
  let current: number | undefined;

  return {
    scene, camera,
    setPalette({ ink, teal, transitionGold, line }) {
      pointsMaterial.uniforms.ink.value.copy(ink);
      pointsMaterial.uniforms.teal.value.copy(teal);
      pointsMaterial.uniforms.gold.value.copy(transitionGold);
      lineMaterial.color.copy(line);
    },
    update(_time, _x, _y, ratio, progress, delta) {
      current ??= progress;
      current += (progress - current) * (1 - Math.exp(-delta * 14));
      const moving = Math.abs(progress - current) > .004;
      if (!moving) current = progress;
      const clarity = current * current * (3 - 2 * current);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = source[i * 2] + (destination[i * 2] - source[i * 2]) * clarity;
        positions[i * 3 + 1] = source[i * 2 + 1] + (destination[i * 2 + 1] - source[i * 2 + 1]) * clarity;
      }
      links.forEach(([a, b], i) => {
        linePositions.setXYZ(i * 2, positions[a * 3], positions[a * 3 + 1], 0);
        linePositions.setXYZ(i * 2 + 1, positions[b * 3], positions[b * 3 + 1], 0);
      });
      pointsPosition.needsUpdate = linePositions.needsUpdate = true;
      pointsMaterial.uniforms.ratio.value = ratio;
      pointsMaterial.uniforms.clarity.value = clarity;
      lineMaterial.opacity = clarity * (variant === "connections" ? .38 : .48);
      return moving;
    },
    dispose() {
      scene.remove(points, lines);
      pointsGeometry.dispose();
      lineGeometry.dispose();
      pointsMaterial.dispose();
      lineMaterial.dispose();
    },
  };
}
