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
  AdditiveBlending,
  DoubleSide,
} from "three";
import { anchors, depthAt, levels, optics, type Quality } from "@/lib/scene";
import { makeGallery } from "./sculpture";
import { waterFragment, waterVertex } from "@/shaders/water";
import { shoalFragment, shoalVertex } from "@/shaders/shoal";
import { particlesFragment, particlesVertex } from "@/shaders/particles";

// Body profile, forked tail, dorsal and pelvic fins.
const fish = new Float32Array([
  -.33,0,0, -.04,.12,0, .34,.078,0, .54,0,0, .24,-.10,0, -.04,-.105,0,
  -.55,.17,0, -.48,0,0, -.55,-.17,0, -.16,.19,0, .04,-.19,0,
]);
const triangles = new Uint16Array([
  0,1,2, 0,2,3, 0,3,4, 0,4,5, 0,6,7, 0,7,8, 0,9,1, 4,5,10,
]);

function currents() {
  let seed = 12;
  return Float32Array.from({ length: levels.high.samples * 3 }, () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  });
}

type SceneProps = { quality: Quality; covers: string[] };

function Ocean({ quality, covers: urls }: SceneProps) {
  const { gl, size, setDpr } = useThree();
  const settings = levels[quality];
  const covers = useTexture(urls);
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
      width: 0,
      offsets: [0, 1],
      age: 0,
      frames: 0,
      seconds: 0,
      ready: false,
      u: {
        clock: { value: 1 },
        dive: { value: 0 },
        ascent: { value: 0 },
        scroll: { value: 0 },
        light: { value: 1 },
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
  const gallery = useMemo(() => makeGallery(covers, initial.u.clock, texture), [covers, initial, texture]);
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
      shoal: new ShaderMaterial({
        ...data,
        vertexShader: shoalVertex,
        fragmentShader: shoalFragment,
        side: DoubleSide,
        forceSinglePass: true,
        transparent: true,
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
    controls.face = document.querySelector(".exhibition");
    const measure = () => {
      const rect = controls.face?.getBoundingClientRect();
      if (rect) {
        controls.width = rect.width * 0.60;
        controls.origin.set(rect.left + rect.width / 2, rect.top + scrollY + rect.height / 2);
      }
      controls.offsets = anchors.map((id) =>
        Math.min(
          document.documentElement.scrollHeight - innerHeight,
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
      materials.shoal.dispose();
      gallery.dispose();

      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", ripple);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", restored);
      lost();
    };
  }, [texture, gl, materials, gallery]);

  useFrame(({ camera }, delta) => {
    const controls = state.current;
    if (document.hidden || gl.getContext().isContextLost())
      return;
    const { u, offsets } = controls;
    const dt = Math.min(0.12, delta);
    const cam = camera as PerspectiveCamera;
    controls.age += dt;
    const time = 1 + controls.age;
    u.clock.value = time;
    const ratio = size.width / size.height;
    const depth = depthAt(scrollY, offsets) / 1000;
    const ascending = document.documentElement.classList.contains("surfacing");
    const speed = ascending ? 13 : optics.damping;
    u.ascent.value = MathUtils.damp(u.ascent.value, ascending ? 1 : 0, 6, dt);
    u.dive.value = controls.ready ? MathUtils.damp(u.dive.value, depth, speed, dt) : depth;
    u.light.value = Math.exp(-3.5 * u.dive.value);
    u.scroll.value = scrollY / size.height;
    u.aspect.value = ratio;
    u.pointer.value.lerp(
      controls.input,
      1 - Math.exp(-dt * optics.hoverDamping),
    );
    const { x, y } = u.pointer.value;
    u.pixels.value =
      gl.getPixelRatio() * MathUtils.clamp(size.height / 800, 0.75, 1.6);
    gallery.setVisible(scrollY < offsets[1] * 0.3);
    if (gallery.body.visible && controls.width) {
      // Fit the artwork to its HTML controls, even on tall phone screens.
      cam.position.z = size.height / (controls.width * Math.tan(cam.fov * Math.PI / 360));
      cam.setViewOffset(
        size.width, size.height,
        size.width / 2 - controls.origin.x,
        size.height / 2 - controls.origin.y + scrollY,
        size.width, size.height,
      );
      gallery.update(Number(controls.face?.dataset.turn || 0), time,
        controls.ready ? dt : 1, x, y, 1 - MathUtils.smoothstep(scrollY, 0, offsets[1] * 0.27));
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
      <mesh frustumCulled={false} material={materials.shoal}>
        <instancedBufferGeometry instanceCount={Math.round(18 * settings.detail)}>
          <bufferAttribute attach="attributes-position" args={[fish, 3]} />
          <bufferAttribute attach="index" args={[triangles, 1]} />
        </instancedBufferGeometry>
      </mesh>
      <primitive object={gallery.body} />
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

export default function Scene({ quality, covers }: SceneProps) {
  const [shown, setShown] = useState(true);
  useEffect(() => {
    const visible = new Set<Element>();
    const change = () => setShown(!document.hidden && visible.size > 0);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      change();
    }, { rootMargin: "80px" });
    document.querySelectorAll("#intro, #work, #contact").forEach((section) => observer.observe(section));
    document.addEventListener("visibilitychange", change);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", change);
    };
  }, []);
  return (
    <Canvas
      frameloop={shown ? "always" : "never"}
      dpr={[0.75, levels[quality].dpr]}
      gl={{ antialias: levels[quality].antialias, alpha: false }}
      camera={{ position: [0, 0, 5], fov: 40, near: 0.1, far: 50 }}
    >
      <Ocean quality={quality} covers={covers} />
    </Canvas>
  );
}
