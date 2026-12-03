"use client";
/* eslint-disable react-hooks/immutability -- Three.js objects, typed arrays and the screen painter are mutated imperatively inside useFrame by design (standard React Three Fiber pattern). */

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import { ScreenPainter } from "./screenPainter";
import { THEME } from "@/lib/theme";

export interface IntroSettings {
  ambient: boolean;
  glow: boolean;
  sound: boolean;
  onType?: () => void;
}

interface SceneProps {
  progress: MotionValue<number>;
  settings: RefObject<IntroSettings>;
  fpsRef: RefObject<HTMLSpanElement | null>;
}

/* ------------------------------------------------------------------ helpers */

const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.45)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

const KEYS = [
  { p: 0, pos: [2.73, 1.24, 1.83], tgt: [-0.19, 0.94, 0.84] },
  { p: 0.22, pos: [1.55, 1.38, 1.7], tgt: [-0.1, 1.1, 0.1] },
  { p: 0.5, pos: [0.42, 1.48, 1.3], tgt: [0, 1.3, -0.2] },
  { p: 0.82, pos: [0, 1.31, 0.84], tgt: [0, 1.3, -0.2] },
  { p: 1, pos: [0, 1.31, 0.78], tgt: [0, 1.3, -0.2] },
] as const;

/** Curved ultrawide, sized like a real 34" so he reads at true scale next to it. */
const MON = { R: 1.2, y: 1.3, z: 1.0, h: 0.475 };

/* ------------------------------------------------------------------ materials */

function useMaterials() {
  return useMemo(() => {
    const gold = new THREE.Color(THEME.accent);
    return {
      shell: new THREE.MeshStandardMaterial({ color: "#6a675f", roughness: 0.42, metalness: 0.55, flatShading: true }),
      plate: new THREE.MeshStandardMaterial({ color: "#8a867c", roughness: 0.35, metalness: 0.6, flatShading: true }),
      dark: new THREE.MeshStandardMaterial({ color: "#26241f", roughness: 0.6, metalness: 0.4, flatShading: true }),
      joint: new THREE.MeshStandardMaterial({ color: "#1a1916", roughness: 0.7, metalness: 0.3, flatShading: true }),
      glow: new THREE.MeshStandardMaterial({ color: gold, emissive: gold, emissiveIntensity: 2.4, toneMapped: false }),
      desk: new THREE.MeshStandardMaterial({ color: "#16140f", roughness: 0.35, metalness: 0.2 }),
      deskEdge: new THREE.MeshStandardMaterial({ color: "#2b2822", roughness: 0.5, metalness: 0.5 }),
      matte: new THREE.MeshStandardMaterial({ color: "#121110", roughness: 0.8, metalness: 0.2 }),
      mug: new THREE.MeshStandardMaterial({ color: "#e9dfcd", roughness: 0.5, flatShading: true }),
      pot: new THREE.MeshStandardMaterial({ color: "#efe7d8", roughness: 0.45, flatShading: true, emissive: "#3a2f1d", emissiveIntensity: 0.4 }),
      leaf: new THREE.MeshStandardMaterial({ color: "#5d7f3e", roughness: 0.6, flatShading: true }),
    };
  }, []);
}

type Mats = ReturnType<typeof useMaterials>;

/* ------------------------------------------------------------------ me */

/**
 * Vector illustration of Alfahad typing, traced from his photo (four frames that differ only in the fingers).
 * `hand` is where his typing hand sits in the mirrored frame (0..1 from left, 0..1 from bottom).
 */
const ME = {
  frames: [0, 1, 2, 3].map((i) => `/me/alfahad-typing-${i}.webp`),
  aspect: 979 / 1400,
  height: 1.36,
  hand: { u: 0.725, v: 0.677 },
  /** world point the hand rests on: the middle of the keyboard */
  pivot: [0.04, 0.83, 0.4] as const,
};
/**
 * frames: 0 both hands resting, 1 near hand taps, 2 far hand taps, 3 near hand reaches.
 * Press, release, other hand: alternating hands reads as real typing.
 */
const STROKE = [1, 0, 2, 0, 3, 0, 2, 0];
/** one stroke step per ~20px of intro scroll (the intro scrolls ~1 progress unit over ~2,200px) */
const STEPS_PER_PROGRESS = 110;
/** fastest a finger can move, seconds per step */
const MIN_STEP = 0.055;
/** how long the scroll must be still before both hands settle on the keys */
const REST_AFTER = 0.14;
/** cross-fade between frames so fingers move instead of popping */
const BLEND = 0.08;
/** keyboard columns under each hand, for the key flashes */
const HAND_COLS = { near: [8, 12], far: [3, 7] } as const;

type Pulse = { count: number; hand: keyof typeof HAND_COLS };

/**
 * Alfahad at the desk: his real photo on a plane that turns to face the camera (2.5D),
 * pivoting around his hand so his fingers stay on the keyboard from every angle.
 * Typing runs at a calm idle pace and speeds up with scroll velocity.
 */
function Person({ progress, settings, pulse }: { progress: MotionValue<number>; settings: RefObject<IntroSettings>; pulse: Pulse }) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const prevMat = useRef<THREE.MeshBasicMaterial>(null);
  const [tex, setTex] = useState<THREE.Texture[] | null>(null);
  const typing = useRef({ last: -1, acc: 0, still: 1, cool: 0, step: STROKE.length - 1, frame: 0, fade: 0 });
  const shadow = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(0,0,0,0.92)");
    grad.addColorStop(0.45, "rgba(0,0,0,0.6)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);

  useEffect(() => {
    let alive = true;
    const loader = new THREE.TextureLoader();
    Promise.all(
      ME.frames.map(
        (src) =>
          new Promise<THREE.Texture>((resolve, reject) =>
            loader.load(
              src,
              (t) => {
                t.colorSpace = THREE.SRGBColorSpace;
                t.anisotropy = 4;
                t.wrapS = THREE.RepeatWrapping;
                t.repeat.x = -1; // mirror: face the monitor
                t.offset.x = 1;
                resolve(t);
              },
              undefined,
              reject,
            ),
          ),
      ),
    )
      .then((t) => {
        if (alive) setTex(t);
        else t.forEach((x) => x.dispose());
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => () => tex?.forEach((t) => t.dispose()), [tex]);

  useFrame(({ camera }, dt) => {
    const g = group.current;
    if (!g) return;
    const target = Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, target, 1 - Math.exp(-dt * 8));

    const m = mat.current;
    const pm = prevMat.current;
    if (!m || !pm || !tex) return;
    // fade out as the camera pushes into the screen
    const p = progress.get();
    const vis = 1 - THREE.MathUtils.smoothstep(p, 0.5, 0.6);
    g.visible = vis > 0.01;

    // typing is driven by scrolling only: distance scrolled becomes keystrokes, stillness rests the hands
    const c = typing.current;
    if (c.last < 0) c.last = p;
    const moved = Math.abs(p - c.last);
    c.last = p;
    c.cool = Math.max(0, c.cool - dt);
    if (moved > 1e-5) {
      c.still = 0;
      c.acc = Math.min(c.acc + moved * STEPS_PER_PROGRESS, 3);
    } else {
      c.still += dt;
    }
    let next = c.frame;
    if (c.still > REST_AFTER) {
      next = 0;
      c.acc = 0;
    } else if (c.acc >= 1 && c.cool <= 0) {
      c.acc -= 1;
      c.cool = MIN_STEP;
      c.step = (c.step + 1) % STROKE.length;
      next = STROKE[c.step];
    }
    if (next !== c.frame) {
      pm.map = tex[c.frame]; // outgoing pose fades out on top of the incoming one
      m.map = tex[next];
      c.fade = 1;
      if (next !== 0) {
        pulse.count++;
        pulse.hand = next === 2 ? "far" : "near";
        if (settings.current?.sound) settings.current.onType?.();
      }
      c.frame = next;
    }
    c.fade = Math.max(0, c.fade - dt / BLEND);
    m.opacity = vis;
    pm.opacity = vis * c.fade;
  });

  const w = ME.height * ME.aspect;
  const [px, py, pz] = ME.pivot;
  const base = py - ME.hand.v * ME.height; // feet sit slightly under the floor line, hidden by the desk shadow
  return (
    <group ref={group} position={[px, 0, pz]}>
      {/* contact shadow under the chair base and shoes */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(0.5 - ME.hand.u) * w, 0.004, 0]}>
        <planeGeometry args={[w * 1.05, 0.42]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {/* drawn over the desk and keyboard: his arms rest above them, so nothing in the set may slice through the photo */}
      {tex && (
        <mesh position={[(0.5 - ME.hand.u) * w, base + ME.height / 2, 0]} renderOrder={10}>
          <planeGeometry args={[w, ME.height]} />
          <meshBasicMaterial ref={mat} map={tex[0]} transparent alphaTest={0.1} depthTest={false} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      )}
      {tex && (
        <mesh position={[(0.5 - ME.hand.u) * w, base + ME.height / 2, 0]} renderOrder={11}>
          <planeGeometry args={[w, ME.height]} />
          <meshBasicMaterial ref={prevMat} map={tex[0]} transparent opacity={0} alphaTest={0.02} depthTest={false} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ desk & props */

function Workstation({ m, painter, settings, pulse }: { m: Mats; painter: ScreenPainter; settings: RefObject<IntroSettings>; pulse: Pulse }) {
  const keys = useRef<THREE.InstancedMesh>(null);
  const screenMat = useRef<THREE.MeshBasicMaterial>(null);
  const leds = useRef<THREE.Mesh[]>([]);
  const ledMats = useMemo(() => [0, 1, 2].map(() => m.glow.clone()), [m]);
  const heat = useMemo(() => new Float32Array(15 * 5), []);
  const base = useMemo(() => new THREE.Color("#2b2925"), []);
  const hot = useMemo(() => new THREE.Color(THEME.accent).multiplyScalar(2.2), []);
  const col = useMemo(() => new THREE.Color(), []);
  const seen = useRef(0);
  const R = MON.R;

  useLayoutEffect(() => {
    const k = keys.current;
    if (!k) return;
    const o = new THREE.Object3D();
    let i = 0;
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 15; c++) {
        o.position.set(-0.266 + c * 0.038, 0.808, 0.284 + r * 0.038);
        o.updateMatrix();
        k.setMatrixAt(i, o.matrix);
        k.setColorAt(i, base);
        i++;
      }
    k.instanceMatrix.needsUpdate = true;
    if (k.instanceColor) k.instanceColor.needsUpdate = true;
  }, [base]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const k = keys.current;
    if (k) {
      // each of his keystrokes lights a key or two under his hand (keys only light while he types)
      if (pulse.count !== seen.current) {
        seen.current = pulse.count;
        for (let n = 0; n < 1 + Math.round(Math.random()); n++) {
          const r = 1 + Math.floor(Math.random() * 3);
          const [lo, hi] = HAND_COLS[pulse.hand];
          const c = lo + Math.floor(Math.random() * (hi - lo + 1));
          heat[r * 15 + c] = 1;
        }
      }
      for (let i = 0; i < heat.length; i++) {
        heat[i] = Math.max(0, heat[i] - dt * 4);
        col.copy(base).lerp(hot, heat[i]);
        k.setColorAt(i, col);
      }
      if (k.instanceColor) k.instanceColor.needsUpdate = true;
    }
    if (screenMat.current) {
      const target = settings.current?.glow ? 1 : 0.82;
      screenMat.current.color.setScalar(THREE.MathUtils.lerp(screenMat.current.color.r, target, 0.1));
    }
    leds.current.forEach((l, i) => {
      (l.material as THREE.MeshStandardMaterial).emissiveIntensity = Math.sin(t * (2 + i) + i) > 0.2 ? 2.4 : 0.3;
    });
  });

  const arc = { start: Math.PI - 0.475, len: 0.95 };

  return (
    <group>
      {/* desk */}
      <mesh position={[0.25, 0.75, -0.1]} material={m.desk}>
        <boxGeometry args={[1.8, 0.05, 1.15]} />
      </mesh>
      <mesh position={[0.25, 0.722, 0.471]} material={m.glow}>
        <boxGeometry args={[1.7, 0.006, 0.008]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.25 + 0.85 * s, 0.37, -0.1]} material={m.deskEdge}>
          <boxGeometry args={[0.05, 0.74, 1.0]} />
        </mesh>
      ))}

      {/* monitor: curved ultrawide */}
      <group position={[0, MON.y, MON.z]}>
        <mesh>
          <cylinderGeometry args={[R + 0.035, R + 0.035, MON.h + 0.02, 40, 1, true, arc.start - 0.01, arc.len + 0.02]} />
          <meshStandardMaterial color="#1c1a17" roughness={0.6} metalness={0.4} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[R + 0.008, R + 0.008, MON.h + 0.035, 40, 1, true, arc.start - 0.012, arc.len + 0.024]} />
          <meshStandardMaterial color="#0d0c0b" roughness={0.4} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[R, R, MON.h, 48, 1, true, arc.start, arc.len]} />
          <meshBasicMaterial ref={screenMat} map={painter.texture} side={THREE.BackSide} toneMapped={false} />
        </mesh>
      </group>
      <mesh position={[0, 0.94, -0.26]} material={m.deskEdge}>
        <boxGeometry args={[0.05, 0.32, 0.05]} />
      </mesh>
      <mesh position={[0, 0.785, -0.22]} material={m.deskEdge}>
        <boxGeometry args={[0.3, 0.02, 0.18]} />
      </mesh>

      {/* keyboard + mouse */}
      <mesh position={[0, 0.79, 0.36]} material={m.matte}>
        <boxGeometry args={[0.6, 0.025, 0.21]} />
      </mesh>
      <instancedMesh ref={keys} args={[undefined, undefined, 75]}>
        <boxGeometry args={[0.032, 0.012, 0.032]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} toneMapped={false} />
      </instancedMesh>
      <mesh position={[0.43, 0.79, 0.36]} scale={[1, 0.45, 1.5]} material={m.matte}>
        <sphereGeometry args={[0.035, 10, 8]} />
      </mesh>

      {/* mug */}
      <group position={[0.62, 0.83, 0.2]}>
        <mesh material={m.mug}>
          <cylinderGeometry args={[0.045, 0.04, 0.1, 10]} />
        </mesh>
        <mesh position={[0.05, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.mug}>
          <torusGeometry args={[0.025, 0.008, 6, 12]} />
        </mesh>
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.glow}>
          <circleGeometry args={[0.04, 10]} />
        </mesh>
      </group>

      {/* plant */}
      <group position={[0.74, 0.78, -0.36]} scale={0.72}>
        <mesh position={[0, 0.07, 0]} material={m.pot}>
          <cylinderGeometry args={[0.08, 0.065, 0.14, 8]} />
        </mesh>
        {Array.from({ length: 9 }).map((_, i) => {
          const a = (i / 9) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.03, 0.22, Math.sin(a) * 0.03]} rotation={[Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55]} material={m.leaf}>
              <coneGeometry args={[0.018, 0.26, 4]} />
            </mesh>
          );
        })}
      </group>

      {/* server box with status LEDs */}
      <group position={[-0.42, 0.9, -0.5]}>
        <mesh material={m.dark}>
          <boxGeometry args={[0.2, 0.28, 0.32]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(el) => void (el && (leds.current[i] = el))} position={[0.05 - i * 0.04, 0.09, 0.162]} material={ledMats[i]}>
            <boxGeometry args={[0.018, 0.018, 0.004]} />
          </mesh>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <mesh key={`v${i}`} position={[0, -0.02 - i * 0.03, 0.162]} material={m.joint}>
            <boxGeometry args={[0.14, 0.008, 0.004]} />
          </mesh>
        ))}
      </group>

      {/* warm desk-lamp light (source kept off frame so nothing clips at the edge) */}
      <pointLight position={[0.64, 1.06, -0.6]} color="#ffd9a0" intensity={1.6} distance={1.6} decay={2} />

    </group>
  );
}

/* ------------------------------------------------------------------ rig */

function Rig({ progress, settings, fpsRef, mouse, painter }: SceneProps & { mouse: RefObject<{ x: number; y: number }>; painter: ScreenPainter }) {
  const { camera, size } = useThree();
  const look = useMemo(() => new THREE.Vector3(-0.19, 0.94, 0.84), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const tgt = useMemo(() => new THREE.Vector3(), []);
  const frames = useRef({ n: 0, t: 0 });
  const glowSprites = useRef<THREE.Sprite[]>([]);

  useFrame((state, dt) => {
    const p = THREE.MathUtils.clamp(progress.get(), 0, 1);
    const t = state.clock.elapsedTime;
    const s = settings.current;
    const portrait = size.width / size.height < 0.9;

    // keyframed camera
    let i = 0;
    while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
    const a = KEYS[i];
    const b = KEYS[i + 1];
    const k = smooth(THREE.MathUtils.clamp((p - a.p) / (b.p - a.p), 0, 1));
    pos.set(...(a.pos as [number, number, number])).lerp(tmpA.set(...(b.pos as [number, number, number])), k);
    tgt.set(...(a.tgt as [number, number, number])).lerp(tmpB.set(...(b.tgt as [number, number, number])), k);
    if (portrait) {
      // pull back early shots on tall screens so he stays in frame
      const early = 1 - smooth(THREE.MathUtils.clamp(p / 0.6, 0, 1));
      const pull = 1 + 0.42 * early;
      pos.sub(tgt).multiplyScalar(pull).add(tgt);
      // aim lower so he sits in the upper half, clear of the headline
      tgt.y -= 0.22 * early;
      tgt.x += 0.55 * (1 - smooth(THREE.MathUtils.clamp(p / 0.2, 0, 1)));
    }
    if (s?.ambient) {
      const mx = mouse.current?.x ?? 0;
      const my = mouse.current?.y ?? 0;
      const sway = 1 - k * (i >= 2 ? 0.7 : 0);
      pos.x += (Math.sin(t * 0.35) * 0.05 + mx * 0.12) * sway;
      pos.y += (Math.cos(t * 0.27) * 0.03 - my * 0.06) * sway;
    }
    const damp = 1 - Math.exp(-dt * 5);
    camera.position.lerp(pos, damp);
    look.lerp(tgt, damp);
    camera.lookAt(look);
    const cam = camera as THREE.PerspectiveCamera;
    const fov = portrait ? 58 : 38;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }

    // screen
    painter.narrow = portrait;
    painter.paint(p, t);

    // glow sprites follow the screen-glow setting
    const g = s?.glow ? 1 : 0.35;
    glowSprites.current.forEach((sp) => {
      const mat = sp.material as THREE.SpriteMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, (sp.userData.base as number) * g, 0.08);
    });

    // fps
    frames.current.n++;
    frames.current.t += dt;
    if (frames.current.t > 0.5) {
      if (fpsRef.current) fpsRef.current.textContent = String(Math.min(120, Math.round(frames.current.n / frames.current.t)));
      frames.current = { n: 0, t: 0 };
    }
  });

  const tex = useMemo(() => glowTexture(), []);
  const sprites = [
    { pos: [0, 1.3, -0.32], scale: [2.7, 1.15, 1], color: "#fff1d8", base: 0.55 },
    { pos: [0.15, 0.72, 0.48], scale: [1.7, 0.1, 1], color: THEME.accent, base: 0.4 },
  ] as const;

  return (
    <>
      {sprites.map((sp, i) => (
        <sprite
          key={i}
          ref={(el) => {
            if (el) {
              el.userData.base = sp.base;
              glowSprites.current[i] = el;
            }
          }}
          position={sp.pos as unknown as [number, number, number]}
          scale={sp.scale as unknown as [number, number, number]}
        >
          <spriteMaterial map={tex} color={sp.color} transparent opacity={sp.base} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </sprite>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ scene */

export default function RobotScene({ progress, settings, fpsRef }: SceneProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const [frameloop, setFrameloop] = useState<"always" | "never">("always");
  const [painter] = useState(() => new ScreenPainter());

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    const io = new IntersectionObserver(([en]) => setFrameloop(en.isIntersecting ? "always" : "never"));
    if (wrap.current) io.observe(wrap.current);
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      painter.dispose();
    };
  }, [painter]);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={frameloop}
        dpr={[1, 1.75]}
        camera={{ position: [2.73, 1.24, 1.83], fov: 38, near: 0.05, far: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl, scene }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          scene.background = new THREE.Color(THEME.bg);
          scene.fog = new THREE.Fog(THEME.bg, 5, 12);
        }}
        aria-hidden
      >
        <Lights settings={settings} />
        <Scene painter={painter} settings={settings} progress={progress} />
        <Rig progress={progress} settings={settings} fpsRef={fpsRef} mouse={mouse} painter={painter} />
      </Canvas>
    </div>
  );
}

function Scene({ painter, settings, progress }: { painter: ScreenPainter; settings: RefObject<IntroSettings>; progress: MotionValue<number> }) {
  const m = useMaterials();
  const [pulse] = useState<Pulse>(() => ({ count: 0, hand: "near" }));
  return (
    <>
      <Person progress={progress} settings={settings} pulse={pulse} />
      <Workstation m={m} painter={painter} settings={settings} pulse={pulse} />
      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#0d0c0a" roughness={0.92} metalness={0.1} />
      </mesh>
      <gridHelper args={[40, 80, THEME.accent, "#3a342a"]} position={[0, 0.002, 0]}>
        <lineBasicMaterial attach="material" color="#3a342a" transparent opacity={0.18} />
      </gridHelper>
    </>
  );
}

function Lights({ settings }: { settings: RefObject<IntroSettings> }) {
  const screenLight = useRef<THREE.PointLight>(null);
  useFrame(() => {
    if (screenLight.current) {
      const target = settings.current?.glow ? 2.6 : 1.2;
      screenLight.current.intensity = THREE.MathUtils.lerp(screenLight.current.intensity, target, 0.08);
    }
  });
  return (
    <>
      <ambientLight intensity={0.22} color="#f2e6d0" />
      <hemisphereLight args={["#e8dcc8", "#0b0a09", 0.35]} />
      <directionalLight position={[3, 4, 3]} intensity={1.1} color="#ffe7c2" />
      <directionalLight position={[-3, 2.5, -2]} intensity={0.9} color={THEME.accent} />
      <pointLight ref={screenLight} position={[0, 1.3, 0.05]} color="#fff2dc" intensity={2.6} distance={3.4} decay={2} />
    </>
  );
}
