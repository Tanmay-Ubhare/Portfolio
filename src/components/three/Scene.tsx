"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei/core/Texture";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  MathUtils,
  ShaderMaterial,
  PerspectiveCamera,
  RepeatWrapping,
  Vector2,
  Vector3,
  AdditiveBlending,
} from "three";
import { anchors, levels, optics, timeline, type Quality } from "@/lib/scene";
import { makeCompass } from "./sculpture";
import { waterFragment, waterVertex } from "@/shaders/water";
import { particlesFragment, particlesVertex } from "@/shaders/particles";

function currents() {
  let seed = 12;
  return Float32Array.from({ length: levels.high.samples * 3 }, () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  });
}

function Ocean({ quality }: { quality: Quality }) {
  const { gl, size, setDpr } = useThree();
  const settings = levels[quality];
  const source = useTexture("/scene/spectrum.webp");
  const texture = useMemo(() => {
    const map = source.clone();
    map.wrapS = map.wrapT = RepeatWrapping;
    map.flipY = false;
    map.needsUpdate = true;
    return map;
  }, [source]);
  const positions = useMemo(() => currents(), []);
  const initial = useMemo(
    () => ({
      input: new Vector2(),
      face: null as HTMLElement | null,
      origin: new Vector2(),
      projected: new Vector3(),
      bearings: [] as { button: HTMLElement; point: Vector3 }[],
      diameter: 0,
      offsets: [0],
      params: timeline[0].slice(),
      age: 0,
      frames: 0,
      seconds: 0,
      ready: false,
      u: {
        clock: { value: 1 },
        dive: { value: 0 },
        scroll: { value: 0 },
        light: { value: 1 },
        strength: { value: 1 },
        pixels: { value: 1 },
        aspect: { value: 1 },
        pulseTime: { value: -15 },
        pulse: { value: new Vector2() },
        pointer: { value: new Vector2() },
        spectrum: { value: texture },
      },
    }),
    [texture],
  );
  const state = useRef(initial);
  // R3F copies uniform records passed as JSX props. Construct the materials
  // together so every pass reads the same mutable clock and depth uniforms.
  const compass = useMemo(
    () => makeCompass(settings.detail, initial.u.clock, initial.u.strength),
    [settings, initial],
  );
  const materials = useMemo(() => {
    const data = {
      uniforms: initial.u,
      defines: settings.fine ? { FINE: 1 } : {},
    };
    return {
      sea: new ShaderMaterial({
        ...data,
        vertexShader: waterVertex,
        fragmentShader: waterFragment,
        depthWrite: false,
      }),
      bubbles: new ShaderMaterial({
        ...data,
        vertexShader: particlesVertex,
        fragmentShader: particlesFragment,
        transparent: true,
        blending: AdditiveBlending,
        depthTest: false,
        depthWrite: false,
      }),
    };
  }, [initial, settings]);
  useEffect(() => {
    const controls = state.current;
    controls.face = document.querySelector(".compass-face");
    const buttons = controls.face?.querySelectorAll<HTMLElement>(".bearing") ?? [];
    controls.bearings = Array.from(buttons, (button, index) => {
      const angle = (index + 0.5) * 2 * Math.PI / buttons.length;
      return { button, point: new Vector3(0.67 * Math.sin(angle), 0.67 * Math.cos(angle), 0) };
    });
    const measure = () => {
      const rect = controls.face?.getBoundingClientRect();
      if (rect) {
        controls.diameter = rect.width;
        controls.origin.set(rect.left + rect.width / 2, rect.top + scrollY + rect.height / 2);
      }
      controls.offsets = anchors.map((id) =>
        Math.min(
          document.body.scrollHeight - innerHeight,
          (document.getElementById(id)?.getBoundingClientRect().top ?? 0) +
            scrollY,
        ),
      );
    };
    const move = (e: PointerEvent) =>
      controls.input.set(
        e.clientX / innerWidth - 0.5,
        e.clientY / innerHeight - 0.5,
      );
    const ripple = (e: PointerEvent) => {
      controls.u.pulse.value.set(
        e.clientX / innerWidth,
        e.clientY / innerHeight,
      );
      controls.u.pulseTime.value = controls.u.clock.value;
    };
    const lost = () => {
      gl.domElement.closest(".ocean")?.classList.remove("live");
      controls.bearings.forEach(({ button }) => button.style.removeProperty("transform"));
    };
    const restored = () => {
      controls.ready = false;
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    if (controls.face) observer.observe(controls.face);
    measure();
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", ripple);
    const el = gl.domElement;
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", restored);
    return () => {
      observer.disconnect();
      texture.dispose();
      materials.sea.dispose();
      materials.bubbles.dispose();
      compass.dispose();

      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", ripple);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", restored);
      lost();
    };
  }, [texture, gl, materials, compass]);

  useFrame(({ camera }, delta) => {
    const controls = state.current;
    if (document.hidden || gl.getContext().isContextLost())
      return;
    const { u, params: p, offsets } = controls;
    const dt = Math.min(0.12, delta);
    const cam = camera as PerspectiveCamera;
    controls.age += dt;
    const time = 1 + controls.age;
    u.clock.value = time;
    const ratio = size.width / size.height;
    const mobile = size.width <= 700 || ratio < 0.83;
    let i = 0;
    while (i < offsets.length - 2 && scrollY > offsets[i + 1]) i++;
    const f = MathUtils.smoothstep(scrollY, offsets[i], offsets[i + 1] || 1);
    const damping = controls.ready
      ? 1 - Math.exp(-optics.damping * Math.min(0.35, delta))
      : 1;
    for (let j = 0; j < p.length; j++) {
      p[j] +=
        damping *
        (MathUtils.lerp(timeline[i][j], timeline[i + 1][j], f) - p[j]);
    }
    u.scroll.value = scrollY / size.height;
    u.dive.value = p[5];
    u.aspect.value = ratio;
    u.pointer.value.lerp(
      controls.input,
      1 - Math.exp(-dt * optics.hoverDamping),
    );
    const { x, y } = u.pointer.value;
    const top = i === 0 ? 1 - f : 0;
    u.light.value = p[6];
    u.strength.value = p[7] * (mobile ? 0.46 + 0.54 * top : 1);
    u.pixels.value =
      gl.getPixelRatio() * MathUtils.clamp(size.height / 800, 0.75, 1.6);
    const targetX = MathUtils.lerp(p[0], controls.origin.x / size.width, top);
    const targetY = MathUtils.lerp(p[1], controls.origin.y / size.height, top);
    cam.fov = p[8] + (mobile ? 6 : 0);
    cam.position.set(x * 0.05, -y * 0.05, p[2] - 0.32 * Math.sin(Math.PI * f));
    cam.lookAt(0, 0, 0);
    cam.setViewOffset(
      size.width,
      size.height,
      size.width * (0.5 - targetX),
      size.height * (0.5 - targetY),
      size.width,
      size.height,
    );
    const { body, needle } = compass;
    const heroScale = controls.diameter / size.height * 5 * Math.tan(cam.fov * Math.PI / 360);
    body.scale.setScalar(MathUtils.lerp(mobile ? 0.62 : 1.12, heroScale, top));
    body.rotation.set(
      -0.23 + 0.038 * Math.sin(time * 0.46) + y * 0.19,
      p[3] + 0.038 * Math.sin(time * 0.34) + x * 0.21,
      p[4],
      "ZXY",
    );
    const heading = parseFloat(controls.face?.style.getPropertyValue("--heading") || "30");
    const diff = -MathUtils.degToRad(heading) - needle.rotation.z;
    const turn = Math.atan2(Math.sin(diff), Math.cos(diff));
    needle.rotateZ(turn * (controls.ready ? 1 - Math.exp(-dt * 12) : 1));
    // Match the six accessible controls to their bearings on the tilted face.
    if (scrollY < size.height * 0.3) {
      body.updateMatrixWorld();
      cam.updateMatrixWorld();
      for (const { button, point } of controls.bearings) {
        const pos = controls.projected.copy(point).applyMatrix4(body.matrixWorld).project(cam);
        const dx = (pos.x + 1) * size.width / 2 - controls.origin.x - point.x * controls.diameter / 2;
        const dy = (1 - pos.y) * size.height / 2 - controls.origin.y + point.y * controls.diameter / 2;
        const transform = `translate(${Math.round(dx)}px,${Math.round(dy)}px)`;
        if (button.style.transform !== transform) button.style.setProperty("transform", transform);
      }
    }
    if (!controls.ready && controls.age > 0.08) {
      controls.ready = true;
      gl.domElement.closest(".ocean")?.classList.add("live");
    }
    // Use a sliding sample window, ignoring tab resumes and shader compilation.
    if (controls.age > 0.48) {
      controls.frames++;
      controls.seconds += Math.min(0.25, delta);
      if (controls.seconds > 2) {
        const fps = controls.frames / controls.seconds;
        const current = gl.getPixelRatio();
        // A phone already has a small drawing buffer. Reducing it below one
        // pixel per CSS pixel can erase the thin bevels and break the silhouette.
        const floor = size.width < 700 ? 1 : fps < 15 ? 0.72 : 0.8;
        const ceiling = Math.min(window.devicePixelRatio, settings.dpr);
        if (current < floor) setDpr(floor);
        else if (fps < 34 && current > floor + 0.01)
          setDpr(Math.max(floor, current * 0.84));
        else if (fps > 55 && current < ceiling)
          setDpr(Math.min(ceiling, current + 0.1));
        controls.frames = 0;
        controls.seconds = 0;
      }
    }
  });
  return (
    <>
      <mesh frustumCulled={false} renderOrder={-1} material={materials.sea}>
        <planeGeometry args={[2, 2, 44, 28]} />
      </mesh>
      <primitive object={compass.body} />
      <points
        frustumCulled={false}
        renderOrder={6}
        material={materials.bubbles}
      >
        <bufferGeometry drawRange={{ start: 0, count: settings.samples }}>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
      </points>
    </>
  );
}

export default function Scene({ quality }: { quality: Quality }) {
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const change = () => setShown(!document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  return (
    <Canvas
      frameloop={shown ? "always" : "never"}
      dpr={[0.75, levels[quality].dpr]}
      gl={{ antialias: levels[quality].antialias, alpha: false }}
      camera={{ position: [0, 0, 5], fov: 40, near: 0.1, far: 50 }}
    >
      <Ocean quality={quality} />
    </Canvas>
  );
}
