import { useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Story beats on a 0..1 progress:
 *  0.00–0.14 idle · 0.14–0.46 lead seeps out and settles in the bowl · 0.46–0.58 hold
 *  0.58–0.72 lead pulled out, pot melts molten · 0.72–0.86 reforms · 0.86–1 certified glow. */
export type PotVariant = 'hero' | 'closing';

function potProfile() {
  // outer wall bottom → rim → inner wall (lathe around Y)
  const pts: THREE.Vector2[] = [];
  const R = 1.25, H = 1.3;
  pts.push(new THREE.Vector2(0, -H / 2));
  for (let i = 0; i <= 8; i++) { const a = (i / 8) * (Math.PI / 2); pts.push(new THREE.Vector2(R - 0.22 + Math.sin(a) * 0.22, -H / 2 + 0.22 - Math.cos(a) * 0.22)); }
  pts.push(new THREE.Vector2(R + 0.04, H / 2 - 0.08));
  pts.push(new THREE.Vector2(R + 0.13, H / 2 - 0.02));
  pts.push(new THREE.Vector2(R + 0.13, H / 2 + 0.04));
  pts.push(new THREE.Vector2(R - 0.02, H / 2 + 0.04));
  pts.push(new THREE.Vector2(R - 0.05, H / 2 - 0.06));
  for (let i = 8; i >= 0; i--) { const a = (i / 8) * (Math.PI / 2); pts.push(new THREE.Vector2(R - 0.27 + Math.sin(a) * 0.17, -H / 2 + 0.27 - Math.cos(a) * 0.17)); }
  pts.push(new THREE.Vector2(0, -H / 2 + 0.06));
  return pts;
}

function bowlProfile() {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 12; i++) { const a = (i / 12) * (Math.PI / 2); pts.push(new THREE.Vector2(Math.sin(a) * 0.95, -Math.cos(a) * 0.55)); }
  pts.push(new THREE.Vector2(0.98, 0.02));
  for (let i = 12; i >= 0; i--) { const a = (i / 12) * (Math.PI / 2); pts.push(new THREE.Vector2(Math.sin(a) * 0.9, -Math.cos(a) * 0.5)); }
  return pts;
}

const BOWL_POS = new THREE.Vector3(1.9, -1.15, 0.9);

function Pot({ progress, variant }: { progress: MutableRefObject<number>; variant: PotVariant }) {
  const group = useRef<THREE.Group>(null!);
  const potMesh = useRef<THREE.Group>(null!);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null!);
  const halo = useRef<THREE.Mesh>(null!);
  const haloMat = useRef<THREE.MeshBasicMaterial>(null!);
  const greenLight = useRef<THREE.PointLight>(null!);
  const moltenLight = useRef<THREE.PointLight>(null!);
  const bowl = useRef<THREE.Group>(null!);
  const pts = useRef<THREE.Points>(null!);
  const { camera, pointer, size } = useThree();

  const potGeo = useMemo(() => new THREE.LatheGeometry(potProfile(), 96), []);
  const bowlGeo = useMemo(() => new THREE.LatheGeometry(bowlProfile(), 64), []);
  const N = size.width < 700 ? 1600 : 3600;

  const data = useMemo(() => {
    const a = new Float32Array(N * 3), c = new Float32Array(N * 3), b = new Float32Array(N * 3), d = new Float32Array(N), pos = new Float32Array(N * 3), alpha = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const th = Math.random() * Math.PI * 2, y = -0.55 + Math.random() * 1.05, r = 1.2;
      a.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3);
      const out = 0.4 + Math.random() * 1.1;
      c.set([Math.cos(th) * (r + out), y + 0.4 + Math.random() * 1.2, Math.sin(th) * (r + out)], i * 3);
      if (variant === 'hero') {
        const rr = Math.sqrt(Math.random()) * 0.82, t2 = Math.random() * Math.PI * 2;
        b.set([BOWL_POS.x + Math.cos(t2) * rr, BOWL_POS.y + 0.02 + Math.random() * 0.06 * (1 - rr), BOWL_POS.z + Math.sin(t2) * rr], i * 3);
      } else {
        b.set([Math.cos(th) * (r + 0.15 + Math.random() * 0.4), y + Math.random() * 0.2, Math.sin(th) * (r + 0.15 + Math.random() * 0.4)], i * 3);
      }
      d[i] = Math.random();
    }
    return { a, b, c, d, pos, alpha };
  }, [N, variant]);

  const pointsGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(data.pos, 3));
    g.setAttribute('alpha', new THREE.BufferAttribute(data.alpha, 1));
    return g;
  }, [data]);

  const pointsMat = useMemo(() => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color('#FF2E88') }, uSize: { value: size.width < 700 ? 34 : 42 }, uPR: { value: Math.min(2, window.devicePixelRatio) } },
    vertexShader: `attribute float alpha; varying float vA; uniform float uSize; uniform float uPR;
      void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uSize * uPR * (0.35 + alpha*0.65) / -mv.z; }`,
    fragmentShader: `varying float vA; uniform vec3 uColor;
      void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.0,d); if(vA<=0.001) discard; gl_FragColor = vec4(uColor*(1.0+a*0.8), a*a*vA); }`,
  }), [size.width]);

  const clean = useMemo(() => new THREE.Color('#d9dce0'), []);
  const raw = useMemo(() => new THREE.Color('#a9adb3'), []);
  const molten = useMemo(() => new THREE.Color('#ff7a2a'), []);
  const tmp = useMemo(() => new THREE.Color(), []);
  const camTarget = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const p = progress.current;
    const t = state.clock.elapsedTime;
    // idle rotation + cursor tilt
    potMesh.current.rotation.y += dt * 0.18;
    group.current.rotation.x += ((-pointer.y * 0.18 + 0.12) - group.current.rotation.x) * 0.05;
    group.current.rotation.z += ((-pointer.x * 0.08) - group.current.rotation.z) * 0.05;

    // at rest the pot sits beside (desktop) or above (mobile) the headline
    const rest = 1 - easeIO(seg(p, 0.02, 0.13));
    const isMobile = size.width < 700;
    group.current.position.x = isMobile ? 0 : rest * (size.width < 1300 ? 1.75 : 1.45);
    group.current.position.y = isMobile ? rest * 1.55 : 0;
    group.current.scale.setScalar(isMobile ? 1 - rest * 0.35 : 1 - rest * 0.08);

    // camera: push in toward the metal, then pull back
    const push = ease(seg(p, 0.06, 0.3)) - ease(seg(p, 0.5, 0.66));
    const toBowl = variant === 'hero' ? easeIO(seg(p, 0.28, 0.42)) - easeIO(seg(p, 0.56, 0.68)) : 0;
    const mobile = size.width < 700;
    camTarget.set(0.15 * push + toBowl * 0.7, 0.25 - push * 0.1 - toBowl * 0.5, (mobile ? 8.4 : 7.0) - push * 1.7 + toBowl * 1.1);
    camera.position.lerp(camTarget, 0.08);
    look.set(toBowl * 0.95, -toBowl * 0.6, 0);
    camera.lookAt(look);

    // melt + reform
    const melt = easeIO(seg(p, 0.6, 0.72)) - easeIO(seg(p, 0.72, 0.86));
    const heat = seg(p, 0.58, 0.68) - seg(p, 0.76, 0.9);
    potMesh.current.scale.set(1 + melt * 0.12, 1 - melt * 0.42, 1 + melt * 0.12);
    potMesh.current.position.y = -melt * 0.3;
    const cleaned = seg(p, 0.78, 0.92);
    tmp.copy(raw).lerp(clean, cleaned).lerp(molten, Math.max(0, heat));
    mat.current.color.copy(tmp);
    mat.current.emissive.set('#ff5a10');
    mat.current.emissiveIntensity = Math.max(0, heat) * 1.4;
    mat.current.roughness = 0.34 - cleaned * 0.12 + Math.max(0, heat) * 0.3;
    moltenLight.current.intensity = Math.max(0, heat) * 18;

    // certified glow
    const glow = seg(p, 0.84, 0.96);
    haloMat.current.opacity = glow * (0.28 + Math.sin(t * 2) * 0.05);
    halo.current.scale.setScalar(1 + glow * 0.08 + Math.sin(t * 2) * 0.01);
    greenLight.current.intensity = glow * 14;

    // bowl
    if (bowl.current) {
      const show = variant === 'hero' ? ease(seg(p, 0.2, 0.32)) * (1 - ease(seg(p, 0.66, 0.76))) : 0;
      bowl.current.visible = show > 0.01;
      bowl.current.scale.setScalar(0.001 + show);
    }

    // particles
    const { a, b, c, d, pos, alpha } = data;
    for (let i = 0; i < N; i++) {
      const k = d[i], j = i * 3;
      const out = ease(seg(p, 0.13 + k * 0.1, 0.27 + k * 0.1));
      const settle = easeIO(seg(p, 0.29 + k * 0.08, 0.42 + k * 0.05));
      const pull = easeIO(seg(p, 0.56 + k * 0.05, 0.68 + k * 0.04));
      const wob = (1 - settle) * out * 0.08;
      let x = a[j] + (c[j] - a[j]) * out, y = a[j + 1] + (c[j + 1] - a[j + 1]) * out, z = a[j + 2] + (c[j + 2] - a[j + 2]) * out;
      x += (b[j] - x) * settle; y += (b[j + 1] - y) * settle; z += (b[j + 2] - z) * settle;
      // pulled back out: drawn up and away into the furnace
      x += (0 - x) * pull * 0.85; y += (3.2 - y) * pull; z += (-1.5 - z) * pull;
      pos[j] = x + Math.sin(t * 1.3 + k * 40) * wob;
      pos[j + 1] = y + Math.cos(t * 1.1 + k * 30) * wob;
      pos[j + 2] = z + Math.sin(t * 0.9 + k * 20) * wob;
      alpha[i] = out * (1 - pull);
    }
    pointsGeo.attributes.position.needsUpdate = true;
    pointsGeo.attributes.alpha.needsUpdate = true;
  });

  return (
    <>
      <group ref={group}>
        <group ref={potMesh}>
          <mesh geometry={potGeo} castShadow>
            <meshPhysicalMaterial ref={mat} color="#a9adb3" metalness={1} roughness={0.32} anisotropy={0.8} anisotropyRotation={Math.PI / 2} clearcoat={0.3} clearcoatRoughness={0.4} side={THREE.DoubleSide} envMapIntensity={1.2} />
          </mesh>
          {[-1, 1].map(s => (
            <mesh key={s} position={[s * 1.48, 0.48, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.16, 0.045, 16, 32, Math.PI]} />
              <meshPhysicalMaterial color="#8d9198" metalness={1} roughness={0.35} />
            </mesh>
          ))}
        </group>
        <mesh ref={halo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.66, 0]}>
          <ringGeometry args={[1.38, 1.62, 96]} />
          <meshBasicMaterial ref={haloMat} color="#2FCB89" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <pointLight ref={greenLight} position={[0, 0.4, 1.8]} color="#2FCB89" intensity={0} distance={6} />
        <pointLight ref={moltenLight} position={[0, 0.2, 1.6]} color="#FF6A1A" intensity={0} distance={6} />
      </group>
      {variant === 'hero' && (
        <group ref={bowl} position={BOWL_POS.toArray()}>
          <mesh geometry={bowlGeo}><meshStandardMaterial color="#26272b" roughness={0.6} metalness={0.1} side={THREE.DoubleSide} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}><circleGeometry args={[0.9, 48]} /><meshStandardMaterial color="#6b3f1f" roughness={0.9} /></mesh>
        </group>
      )}
      <points ref={pts} geometry={pointsGeo} material={pointsMat} frustumCulled={false} />
    </>
  );
}

export default function PotScene({ progress, variant = 'hero', className }: { progress: MutableRefObject<number>; variant?: PotVariant; className?: string }) {
  return (
    <Canvas className={className} dpr={[1, 1.75]} camera={{ position: [0, 0.25, 7], fov: 35 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} />
      <Pot progress={progress} variant={variant} />
      {/* Procedural studio environment: no network fetch. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-4, 1, -2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[4, 0, -1]} rotation-y={-Math.PI / 2} scale={[6, 1, 1]} color="#ffd9bf" />
        <Lightformer form="ring" intensity={1.5} position={[0, 0, -5]} scale={3} color="#ffffff" />
      </Environment>
    </Canvas>
  );
}
