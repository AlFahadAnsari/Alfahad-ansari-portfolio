"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { THEME } from "@/lib/theme";

const NODE_COUNT = 110;
const NEIGHBOURS = 3;
const PACKETS = 18;
const RADIUS = 2.25;

/** Evenly distributed points on a sphere (Fibonacci lattice) with slight jitter. */
function buildNodes() {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < NODE_COUNT; i++) {
    const y = 1 - (i / (NODE_COUNT - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const jitter = 1 + (rand() - 0.5) * 0.14;
    pts.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(RADIUS * jitter));
  }
  return { pts, rand };
}

function buildEdges(pts: THREE.Vector3[]) {
  const edges: [number, number][] = [];
  const seen = new Set<string>();
  pts.forEach((p, i) => {
    const nearest = pts
      .map((q, j) => ({ j, d: p.distanceToSquared(q) }))
      .filter((n) => n.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, NEIGHBOURS);
    nearest.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!seen.has(key)) {
        seen.add(key);
        edges.push([i, j]);
      }
    });
  });
  return edges;
}

export function SystemSphere({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const packetGeo = useRef<THREE.BufferGeometry>(null);

  const { nodePositions, linePositions, edges, pts, packetSeeds, accentPositions } = useMemo(() => {
    const { pts, rand } = buildNodes();
    const edges = buildEdges(pts);
    const nodePositions = new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z]));
    const linePositions = new Float32Array(
      edges.flatMap(([a, b]) => [pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z]),
    );
    const packetSeeds = Array.from({ length: PACKETS }, () => ({
      edge: Math.floor(rand() * edges.length),
      speed: 0.25 + rand() * 0.45,
      offset: rand(),
      cycle: -1,
    }));
    const accentIdx = Array.from({ length: 9 }, () => Math.floor(rand() * pts.length));
    const accentPositions = new Float32Array(accentIdx.flatMap((i) => [pts[i].x, pts[i].y, pts[i].z]));
    return { nodePositions, linePositions, edges, pts, packetSeeds, accentPositions };
  }, []);

  const packetPositions = useMemo(() => new Float32Array(PACKETS * 3), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;

    // Slow drift plus pointer-driven tilt.
    g.rotation.y += delta * 0.06;
    const px = pointer.current?.x ?? 0;
    const py = pointer.current?.y ?? 0;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, py * 0.25 + Math.sin(t * 0.2) * 0.05, 0.04);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -px * 0.12, 0.04);

    // Move packets along their edges; when one completes, hop to a connected edge.
    packetSeeds.forEach((s, i) => {
      const travelled = t * s.speed + s.offset;
      const cycle = Math.floor(travelled);
      if (cycle !== s.cycle) {
        // Completed an edge: continue from its end node onto a connected edge.
        const end = edges[s.edge][1];
        const options = edges.reduce<number[]>((acc, [x], k) => (x === end && k !== s.edge ? [...acc, k] : acc), []);
        if (s.cycle !== -1 && options.length) s.edge = options[cycle % options.length];
        s.cycle = cycle;
      }
      const [a, b] = edges[s.edge];
      tmp.copy(pts[a]).lerp(pts[b], travelled - cycle);
      packetPositions.set([tmp.x, tmp.y, tmp.z], i * 3);
    });
    const geo = packetGeo.current;
    if (geo) geo.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={THEME.fg} transparent opacity={0.11} />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={THEME.fg} size={0.035} sizeAttenuation transparent opacity={0.7} />
      </points>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[accentPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={THEME.accent} size={0.09} sizeAttenuation transparent opacity={0.95} />
      </points>

      <points>
        <bufferGeometry ref={packetGeo}>
          <bufferAttribute attach="attributes-position" args={[packetPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={THEME.accentLight} size={0.06} sizeAttenuation transparent opacity={1} />
      </points>

      {/* Orbit rings */}
      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[3.15, 0.0035, 8, 220]} />
        <meshBasicMaterial color={THEME.fg} transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[Math.PI / 1.7, -0.5, 0.3]}>
        <torusGeometry args={[3.6, 0.0025, 8, 220]} />
        <meshBasicMaterial color={THEME.accent} transparent opacity={0.22} />
      </mesh>
    </group>
  );
}
