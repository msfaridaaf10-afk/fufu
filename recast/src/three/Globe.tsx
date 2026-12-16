import { useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { QuadraticBezierLine } from '@react-three/drei';
import * as THREE from 'three';
import { DOTS, GHANA, KUMASI } from '../data/geo';

export type DotState = 'none' | 'lead' | 'safe' | 'home';

const toXYZ = (lon: number, lat: number, r = 1) => {
  const phi = (90 - lat) * (Math.PI / 180), th = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};

const COL: Record<DotState, THREE.Color> = {
  none: new THREE.Color('#3a3d44'),
  lead: new THREE.Color('#FF2E88'),
  safe: new THREE.Color('#2FCB89'),
  home: new THREE.Color('#FF6A1A'),
};

function Arc({ to, delay, live }: { to: [number, number]; delay: number; live: boolean }) {
  const ref = useRef<any>(null);
  const [s, e, m] = useMemo(() => {
    const a = toXYZ(KUMASI[0], KUMASI[1], 1.01), b = toXYZ(to[0], to[1], 1.01);
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.normalize().multiplyScalar(1 + a.distanceTo(b) * 0.45);
    return [a, b, mid];
  }, [to]);
  useFrame((st) => {
    if (!ref.current) return;
    ref.current.material.dashOffset = -st.clock.elapsedTime * 0.6 + delay;
    ref.current.material.opacity += ((live ? 1 : 0) - ref.current.material.opacity) * 0.06;
  });
  return <QuadraticBezierLine ref={ref} start={s} end={e} mid={m} color="#FF8A3D" lineWidth={2} dashed dashSize={0.08} gapSize={0.05} transparent opacity={0} />;
}

function GlobeInner({ states, arcs, spin, focusLon, onHover }: {
  states: MutableRefObject<Record<string, DotState>>;
  arcs: { to: [number, number]; live: boolean }[];
  spin: boolean;
  focusLon?: MutableRefObject<number | null>;
  onHover?: (id: string | null, x: number, y: number) => void;
}) {
  const g = useRef<THREE.Group>(null!);
  const pts = useRef<THREE.Points>(null!);
  const { geo, ids } = useMemo(() => {
    const pos = new Float32Array(DOTS.length * 3), col = new Float32Array(DOTS.length * 3);
    DOTS.forEach(([lon, lat], i) => { toXYZ(lon, lat, 1.002).toArray(pos, i * 3); COL.none.toArray(col, i * 3); });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return { geo, ids: DOTS.map(d => d[2]) };
  }, []);
  const mat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uPR: { value: Math.min(2, window.devicePixelRatio) } },
    vertexShader: `attribute vec3 color; varying vec3 vC; varying float vF; uniform float uPR;
      void main(){ vC = color; vec4 mv = modelViewMatrix*vec4(position,1.0); vec3 n = normalize((modelViewMatrix*vec4(position,0.0)).xyz);
      vF = smoothstep(-0.15, 0.35, dot(n, vec3(0.0,0.0,1.0))); gl_Position = projectionMatrix*mv; gl_PointSize = 7.0*uPR*(2.6/-mv.z); }`,
    fragmentShader: `varying vec3 vC; varying float vF; void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.25,d); if(a<0.01||vF<0.01) discard; gl_FragColor=vec4(vC, a*vF); }`,
  }), []);
  const cur = useMemo(() => DOTS.map(() => new THREE.Color('#3a3d44')), []);

  useFrame((_, dt) => {
    if (focusLon?.current != null) {
      const target = -(focusLon.current + 90) * Math.PI / 180;
      let diff = target - g.current.rotation.y; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      g.current.rotation.y += diff * 0.04;
    } else if (spin) g.current.rotation.y += dt * 0.12;
    const col = geo.attributes.color as THREE.BufferAttribute;
    let dirty = false;
    for (let i = 0; i < ids.length; i++) {
      const target = COL[states.current[ids[i]] ?? 'none'];
      const c = cur[i];
      if (Math.abs(c.r - target.r) + Math.abs(c.g - target.g) + Math.abs(c.b - target.b) > 0.004) {
        c.lerp(target, 0.07); c.toArray(col.array as Float32Array, i * 3); dirty = true;
      }
    }
    if (dirty) col.needsUpdate = true;
  });

  const onMove = (e: ThreeEvent<PointerEvent>) => {
    if (!onHover) return;
    const local = g.current.worldToLocal(e.point.clone()).normalize();
    const lat = 90 - Math.acos(local.y) * 180 / Math.PI;
    let lon = Math.atan2(local.z, -local.x) * 180 / Math.PI - 180; if (lon < -180) lon += 360;
    let best = -1, bd = 9;
    for (let i = 0; i < DOTS.length; i++) { const dl = DOTS[i][0] - lon, dt2 = DOTS[i][1] - lat; const dd = dl * dl + dt2 * dt2; if (dd < bd) { bd = dd; best = i; } }
    const id = best >= 0 && bd < 16 ? DOTS[best][2] : null;
    onHover(id && (states.current[id] ?? 'none') !== 'none' ? id : null, e.nativeEvent.clientX, e.nativeEvent.clientY);
  };

  return (
    <group ref={g} rotation={[0.35, -(KUMASI[0] + 90) * Math.PI / 180, 0]}>
      <mesh onPointerMove={onMove} onPointerOut={() => onHover?.(null, 0, 0)}>
        <sphereGeometry args={[0.995, 64, 64]} />
        <meshBasicMaterial color="#0f1013" />
      </mesh>
      <mesh scale={1.06}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial transparent side={THREE.BackSide} depthWrite={false}
          vertexShader={`varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`}
          fragmentShader={`varying vec3 vN; void main(){ float i = pow(0.75 - dot(vN, vec3(0,0,1.0)), 3.0); gl_FragColor = vec4(1.0,0.42,0.1,1.0)*i*0.9; }`} />
      </mesh>
      <points ref={pts} geometry={geo} material={mat} />
      {arcs.map((a, i) => <Arc key={i} to={a.to} delay={i * 0.3} live={a.live} />)}
    </group>
  );
}

export default function Globe(props: {
  states: MutableRefObject<Record<string, DotState>>;
  arcs?: { to: [number, number]; live: boolean }[];
  spin?: boolean;
  focusLon?: MutableRefObject<number | null>;
  onHover?: (id: string | null, x: number, y: number) => void;
  className?: string;
}) {
  return (
    <Canvas className={props.className} dpr={[1, 1.75]} camera={{ position: [0, 0, 3.35], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <GlobeInner states={props.states} arcs={props.arcs ?? []} spin={props.spin ?? true} focusLon={props.focusLon} onHover={props.onHover} />
    </Canvas>
  );
}

export { GHANA };
