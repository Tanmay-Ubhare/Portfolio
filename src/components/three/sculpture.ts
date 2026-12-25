import {
  AdditiveBlending, BufferGeometry, CircleGeometry, DoubleSide,
  Float32BufferAttribute, Group, LatheGeometry, Mesh, ShaderMaterial, Vector2,
} from "three";
import { compassFragment, compassVertex } from "@/shaders/glass";

// Profiles are [radius, depth] around the local Z axis of the dial.
export function makeCompass(detail: number, clock: { value: number }, strength: { value: number }) {
  const segments = Math.round(80 + 80 * detail);
  const body = new Group();
  function turn(points: number[][]) {
    return new LatheGeometry(
      points.map(([r, z]) => new Vector2(r, z)),
      segments,
    ).rotateX(Math.PI / 2);
  }

  function add(geometry: BufferGeometry, part: number) {
    const material = new ShaderMaterial({
      vertexShader: compassVertex,
      fragmentShader: compassFragment,
      uniforms: { clock, strength, part: { value: part } },
      transparent: true,
      side: DoubleSide,
    });
    material.forceSinglePass = true;
    if (part === 4) {
      material.blending = AdditiveBlending;
      material.depthWrite = false;
    }
    const mesh = new Mesh(geometry, material);
    mesh.renderOrder = part + 1;
    body.add(mesh);
    return mesh;
  }

  add(new CircleGeometry(0.88, segments), 0);
  add(turn([
    [0, -0.19], [0.88, -0.19], [0.94, -0.175], [0.965, -0.15],
    [0.975, -0.135], [0.975, -0.11], [0.951, -0.102], [0.951, -0.08],
    [0.985, -0.071], [1, -0.052], [1, 0.016], [0.982, 0.041],
    [0.97, 0.049], [0.965, 0.068], [0.945, 0.077], [0.935, 0.078],
    [0.91, 0.068], [0.9, 0.08], [0.88, 0.076], [0.858, 0.058],
    [0.851, 0.03], [0.851, -0.015],
  ]), 1);
  const blade = new BufferGeometry();
  const vertices = [];
  for (const length of [0.595, -0.465]) {
    for (const side of [-1, 1]) {
      vertices.push(0, length, 0.039, side * 0.086, 0, 0.035, 0, 0, 0.093);
    }
  }
  blade.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  blade.computeVertexNormals();
  const needle = add(blade, 2);
  add(turn([
    [0.111, 0.015], [0.117, 0.081], [0.107, 0.105], [0.095, 0.11],
    [0.079, 0.106], [0.069, 0.118], [0.056, 0.134], [0, 0.143],
  ]), 3);
  add(turn(Array.from({ length: 18 }, (_, i) => {
    const t = 1 - i / 17;
    return [t * 0.86, 0.184 - t * t * 0.134];
  })), 4);
  return {
    body,
    needle,
    dispose() {
      body.children.forEach((part) => {
        const mesh = part as Mesh<BufferGeometry, ShaderMaterial>;
        mesh.geometry.dispose();
        mesh.material.dispose();
      });
    },
  };
}
