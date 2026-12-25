"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei/core/Texture";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Group,
  MathUtils,
  ShaderMaterial,
  PerspectiveCamera,
  RepeatWrapping,
  FrontSide,
  Vector2,
  AdditiveBlending,
} from "three";
import { anchors, levels, optics, timeline, type Quality } from "@/lib/scene";
import { makeStack, gap } from "./sculpture";
import { waterFragment, waterVertex } from "@/shaders/water";
import { glassFragment, glassVertex } from "@/shaders/glass";
import { particlesFragment, particlesVertex } from "@/shaders/particles";

function currents() {
  let seed = 12;
  return Float32Array.from({ length: levels.high.samples * 3 }, () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  });
}

function Ocean({ quality }: { quality: Quality }) {
  const lens = useRef<Group>(null);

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
  const [glass, positions] = useMemo(
    () => [makeStack(settings.detail), currents()] as const,
    [settings],
  );
  const initial = useMemo(
    () => ({
      input: new Vector2(),
      hover: -1,
      highlights: [{ value: 0 }, { value: 0 }, { value: 0 }],
      offsets: [0],
      params: timeline[0].slice(),
      skill: 0,
      bend: 0,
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
        ior: { value: optics.ior },
        spectrum: { value: texture },
      },
    }),
    [texture],
  );
  const state = useRef(initial);
  // R3F copies uniform records passed as JSX props. Construct the materials
  // together so every pass reads the same mutable clock and depth uniforms.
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
      layers: [0, 1, 2].map(
        (layer) =>
          new ShaderMaterial({
            ...data,
            uniforms: {
              ...initial.u,
              layer: { value: layer },
              focus: initial.highlights[layer],
            },
            vertexShader: glassVertex,
            fragmentShader: glassFragment,
            side: FrontSide,
            transparent: true,
          }),
      ),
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
    const measure = () => {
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
    const change = (e: Event) => {
      controls.skill = (e as CustomEvent<number>).detail;
    };
    const hover = (e: Event) => {
      controls.hover = (e as CustomEvent<number>).detail;
    };
    const lost = () =>
      gl.domElement.closest(".ocean")?.classList.remove("live");
    const restored = () => {
      controls.ready = false;
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    measure();
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", ripple);
    window.addEventListener("skill", change);
    window.addEventListener("layerHover", hover);
    const el = gl.domElement;
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", restored);
    return () => {
      observer.disconnect();
      texture.dispose();
      materials.sea.dispose();
      materials.layers.forEach((m) => m.dispose());
      materials.bubbles.dispose();
      glass.dispose();

      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", ripple);
      window.removeEventListener("skill", change);
      window.removeEventListener("layerHover", hover);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", restored);
      lost();
    };
  }, [texture, gl, materials, glass]);

  useFrame(({ camera }, delta) => {
    const controls = state.current;
    if (!lens.current || document.hidden || gl.getContext().isContextLost())
      return;
    const { u, params: p, offsets } = controls;
    const dt = Math.min(0.12, delta);
    const cam = camera as PerspectiveCamera;
    controls.age += dt;
    const time = (u.clock.value = 1 + controls.age);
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
    controls.bend = MathUtils.damp(controls.bend, controls.skill * 0.34, 3, dt);
    const { x, y } = u.pointer.value;
    const top = i === 0 ? 1 - f : 0;
    const directory = i === 1 ? f : i === 2 ? 1 - f : 0;
    u.light.value = p[6] + directory * controls.bend * 0.22;
    u.strength.value = p[7] * (mobile ? 0.46 + 0.54 * top : 1);
    u.pixels.value =
      gl.getPixelRatio() * MathUtils.clamp(size.height / 800, 0.75, 1.6);
    const targetX = p[0] + (mobile ? -0.266 * top : 0);
    const targetY = p[1] - (mobile ? 0.236 * top : 0);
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
    const scale = mobile
      ? Math.min(0.666, ratio * 1.026)
      : Math.min(1.09, ratio * 0.514);
    lens.current.scale.setScalar(scale);
    lens.current.position.y = 0.012 * Math.sin(time * 0.84);
    lens.current.rotation.set(
      0.504 + 0.025 * Math.sin(time * 0.38) + y * 0.075,
      p[3] + 0.04 * Math.sin(time * 0.32) + x * 0.16,
      p[4] + 0.017 * Math.sin(time * 0.35) + directory * controls.bend * 0.24,
      "ZXY",
    );
    for (let k = 0; k < 3; k++) {
      const plate = lens.current.children[k];
      const highlight = controls.highlights[k];
      const focus =
        controls.hover === k ? top : controls.skill === k ? directory : 0;
      highlight.value = MathUtils.damp(highlight.value, focus, 9, dt);
      plate.position.y =
        (1 - k) * (gap + 0.024 * Math.sin(time * 0.7) + 0.17 * directory) +
        0.06 * highlight.value;
      plate.position.z = 0.14 * highlight.value;
      plate.rotation.y =
        0.023 * Math.sin(time * 0.68 + k) + 0.15 * highlight.value;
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
      <group ref={lens}>
        {materials.layers.map((m, i) => (
          <mesh key={i} geometry={glass} material={m} />
        ))}
      </group>
      <points
        frustumCulled={false}
        renderOrder={2}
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
