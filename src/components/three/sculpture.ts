import { Group, MathUtils, Mesh, PlaneGeometry, ShaderMaterial, type Texture } from "three";
import { frameVertex, frameFragment } from "@/shaders/glass";

export function makeGallery(covers: Texture[], clock: { value: number }, spectrum: Texture) {
  const body = new Group();
  const geometry = new PlaneGeometry(2, 1.25, 32, 1);
  const panels = covers.map((cover) => {
    const material = new ShaderMaterial({
      vertexShader: frameVertex,
      fragmentShader: frameFragment,
      uniforms: {
        artwork: { value: cover },
        spectrum: { value: spectrum },
        clock,
        focus: { value: 1 },
        opacity: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
    });
    const panel = new Mesh(geometry, material);
    body.add(panel);
    return panel;
  });
  let cursor = 0;
  return {
    body,
    setVisible(visible: boolean) {
      body.visible = visible;
    },
    update(turn: number, time: number, dt: number, x: number, y: number, alpha: number) {
      cursor = MathUtils.damp(cursor, turn, 8, dt);
      const n = panels.length;
      panels.forEach((panel, i) => {
        // Wrap out of sight behind the two outer prints.
        const d = MathUtils.euclideanModulo(i - cursor + n / 2, n) - n / 2;
        const distance = Math.abs(d);
        panel.visible = distance < 1.65;
        if (!panel.visible) return;
        const side = Math.min(1, distance);
        const focus = 1 - MathUtils.smoothstep(side, 0, 1);
        panel.material.uniforms.focus.value = focus;
        panel.material.uniforms.opacity.value = alpha * (1 - MathUtils.smoothstep(distance, 1, 1.65));
        panel.renderOrder = 3 - distance;
        panel.position.set(
          d * 1.59,
          Math.sin(time * 0.72 + i) * 0.024,
          -side * 1.38 - Math.max(0, distance - 1) * 3,
        );
        panel.scale.setScalar(1 - side * 0.12);
        panel.rotation.set(
          -0.07 + y * 0.13,
          d * 0.84 + x * 0.16 - focus * 0.09,
          0.016 * Math.sin(time * 0.54 + i),
        );
      });
    },
    dispose() {
      panels.forEach((panel) => panel.material.dispose());
      geometry.dispose();
    },
  };
}
