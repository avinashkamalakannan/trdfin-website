import React, {
  forwardRef, useRef, useImperativeHandle, useEffect, useMemo
} from 'react';
import { Html, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { MarketplaceUI } from './MarketplaceUI';

/* ══════════════════════════════════════════════════
   TYPES
══════════════════════════════════════════════════ */
export interface LaptopRefs {
  group: THREE.Group;
  lid: THREE.Group;
  materials: THREE.MeshStandardMaterial[];
  screenDiv: HTMLDivElement | null;
}

/* ══════════════════════════════════════════════════
   LAPTOP 3D MESH — Space Black MacBook Pro style
══════════════════════════════════════════════════ */
export const Laptop = forwardRef<LaptopRefs, any>((props, ref) => {
  const groupRef  = useRef<THREE.Group>(null!);
  const lidRef    = useRef<THREE.Group>(null!);
  const screenRef = useRef<HTMLDivElement>(null);

  /* ─ PBR Materials: space black MacBook ─ */
  const bodyMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6a6e75'),   // classic space grey
    metalness: 0.9,
    roughness: 0.14,
    transparent: true, opacity: 1,
    envMapIntensity: 1.8,
  }), []);

  const innerDarkMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#111214'),
    metalness: 0.92, roughness: 0.22,
    transparent: true, opacity: 1,
  }), []);

  const keysMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#000000'), // pure black recess
    metalness: 0.20, roughness: 0.90,
    transparent: true, opacity: 1,
  }), []);

  const padMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#222428'),
    metalness: 0.95, roughness: 0.10,
    transparent: true, opacity: 1,
  }), []);

  const glassMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color('#020204'),
    metalness: 0.0, roughness: 0.0,
    transparent: true, opacity: 0.97,
    envMapIntensity: 0.5,
  }), []);

  const physicalKeys = useMemo(() => generatePhysicalKeys(), []);

  useImperativeHandle(ref, () => ({
    group: groupRef.current,
    lid: lidRef.current,
    materials: [bodyMat, innerDarkMat, keysMat, padMat, glassMat],
    screenDiv: screenRef.current,
  }));

  /* Auto-open + screen boot */
  useEffect(() => {
    if (!lidRef.current || !screenRef.current) return;
    lidRef.current.rotation.x = 0;
    screenRef.current.style.opacity = '0';

    const tl = gsap.timeline({ delay: 0.5 });
    tl.to(lidRef.current.rotation, { x: 1.96, duration: 2.6, ease: 'power4.out' });
    tl.to(screenRef.current, { opacity: 0.06, duration: 0.5, ease: 'power2.in' }, '-=0.85');
    tl.to(screenRef.current, { opacity: 1, duration: 1.5, ease: 'power2.out' });
    return () => { tl.kill(); };
  }, []);

  const W = 3.9;
  const D_BASE = 2.55;
  const D_LID  = 2.44;
  const H_BASE = 0.074;
  const H_LID  = 0.058;
  const HINGE_Z = -(D_BASE / 2 - 0.04);

  return (
    <group ref={groupRef} {...props}>

      {/* ─── BASE ─── */}
      {/* Main unibody */}
      <RoundedBox args={[W, H_BASE, D_BASE]} radius={0.042} smoothness={4} position={[0, H_BASE / 2, 0]}>
        <primitive object={bodyMat} attach="material" />
      </RoundedBox>

      {/* Keyboard area recess */}
      <RoundedBox args={[W - 0.32, 0.013, D_BASE - 0.48]} radius={0.016} smoothness={3}
        position={[0, H_BASE + 0.002, -0.06]}>
        <primitive object={keysMat} attach="material" />
      </RoundedBox>

      {/* Physical Keyboard Base Recess */}
      <RoundedBox args={[W - 0.32, 0.007, 1.82]} radius={0.004} smoothness={2}
        position={[0, H_BASE + 0.009, -0.16]}>
        <meshStandardMaterial color="#000000" roughness={0.7} metalness={0.15} />
      </RoundedBox>

      {/* Individual 3D Keys */}
      <group position={[0, H_BASE + 0.012, 0.75]}>
        {physicalKeys.map((k, i) => (
          <group key={i} position={[k.x, 0, k.z]}>
            {/* Key Cap */}
            <RoundedBox args={[k.w, 0.005, k.h]} radius={0.015} smoothness={2}>
              <meshStandardMaterial color="#111316" roughness={0.8} metalness={0.1} />
            </RoundedBox>
            
            {/* Emissive Text on the Key */}
            {k.l && (
              <Text 
                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
                position={[
                  k.l.length > 2 ? k.w / 2 - 0.03 : 0, 
                  0.003, 
                  k.l.length > 2 ? k.h / 2 - 0.03 : 0
                ]} 
                rotation={[-Math.PI / 2, 0, 0]}
                fontSize={k.l.length > 2 ? 0.035 : 0.055} 
                color="#ffffff"
                anchorX={k.l.length > 2 ? 'right' : 'center'}
                anchorY={k.l.length > 2 ? 'bottom' : 'middle'}
              >
                {k.l}
              </Text>
            )}
          </group>
        ))}
      </group>

      {/* Trackpad */}
      <RoundedBox args={[1.16, 0.009, 0.68]} radius={0.010} smoothness={4}
        position={[0, H_BASE + 0.004, 0.78]}>
        <primitive object={padMat} attach="material" />
      </RoundedBox>

      {/* Speaker bars — left */}
      {[0, 0.052, 0.104].map((dx, i) => (
        <RoundedBox key={i} args={[0.006, 0.007, 0.55]} radius={0.002} smoothness={1}
          position={[-(W / 2 - 0.08) - dx, H_BASE + 0.003, -0.05]}>
          <meshStandardMaterial color="#060708" roughness={0.95} />
        </RoundedBox>
      ))}
      {/* Speaker bars — right */}
      {[0, 0.052, 0.104].map((dx, i) => (
        <RoundedBox key={i} args={[0.006, 0.007, 0.55]} radius={0.002} smoothness={1}
          position={[(W / 2 - 0.08) + dx, H_BASE + 0.003, -0.05]}>
          <meshStandardMaterial color="#060708" roughness={0.95} />
        </RoundedBox>
      ))}

      {/* Rubber feet × 4 */}
      {[[-1.82, -1.14], [1.82, -1.14], [-1.82, 1.14], [1.82, 1.14]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.003, z]}>
          <cylinderGeometry args={[0.07, 0.07, 0.006, 8]} />
          <meshStandardMaterial color="#080808" roughness={0.97} />
        </mesh>
      ))}

      {/* ─── LID ─── */}
      <group position={[0, H_BASE, HINGE_Z]}>
        <group ref={lidRef} rotation={[0, 0, 0]}>

          {/* Outer lid shell */}
          <RoundedBox args={[W, D_LID, H_LID]} radius={0.042} smoothness={4}
            position={[0, D_LID / 2, H_LID / 2]}>
            <primitive object={bodyMat} attach="material" />
          </RoundedBox>

          {/* Inner bezel */}
          <RoundedBox args={[W - 0.055, D_LID - 0.055, 0.015]} radius={0.036} smoothness={3}
            position={[0, D_LID / 2, H_LID - 0.001]}>
            <primitive object={innerDarkMat} attach="material" />
          </RoundedBox>

          {/* Glass display */}
          <RoundedBox args={[W - 0.13, D_LID - 0.13, 0.005]} radius={0.028} smoothness={2}
            position={[0, D_LID / 2, H_LID + 0.001]}>
            <primitive object={glassMat} attach="material" />
          </RoundedBox>

          {/* Notch — top center */}
          <RoundedBox args={[0.14, 0.044, 0.016]} radius={0.007} smoothness={2}
            position={[0, D_LID - 0.038, H_LID + 0.003]}>
            <meshStandardMaterial color="#000000" roughness={0.9} />
          </RoundedBox>

          {/* Camera lens in notch */}
          <mesh position={[0, D_LID - 0.038, H_LID + 0.012]}>
             <circleGeometry args={[0.006, 16]} />
             <meshBasicMaterial color="#1a1c20" />
          </mesh>
          {/* Green camera indicator light */}
          <mesh position={[0.03, D_LID - 0.038, H_LID + 0.012]}>
             <circleGeometry args={[0.002, 16]} />
             <meshBasicMaterial color="#22c55e" />
          </mesh>

          {/* MacBook Pro Text on Bottom Bezel */}
          <Text 
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyeMZhrib2Bg-4.ttf"
            position={[0, 0.08, H_LID + 0.003]} 
            fontSize={0.035} 
            color="#4a4c52" 
            letterSpacing={0.12} 
          >
            MacBook Pro
          </Text>



          {/* Screen HTML */}
          <Html
            transform
            position={[0, D_LID / 2, H_LID + 0.01]}
            distanceFactor={1.04}
            zIndexRange={[100, 200]}
            style={{ pointerEvents: 'none' }}
          >
            <div ref={screenRef} style={{
              width: '1440px', height: '900px',
              borderRadius: '26px', overflow: 'hidden',
              position: 'relative',
              background: '#ffffff',
              opacity: 1,
            }}>
              {/* CSS Notch Overlay for the display */}
              <div style={{
                position: 'absolute', top: '-1px', left: '50%', transform: 'translateX(-50%)',
                width: '210px', height: '36px', backgroundColor: '#000000',
                borderBottomLeftRadius: '18px', borderBottomRightRadius: '18px',
                zIndex: 99999,
                display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px'
              }}>
                 {/* True camera lens cutouts in the screen */}
                 <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#111', border: '1px solid #222' }} />
                 <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#22c55e', opacity: 0.8 }} />
              </div>
              
              <MarketplaceUI />
            </div>
          </Html>
        </group>
      </group>
    </group>
  );
});

Laptop.displayName = 'Laptop';

/* ══════════════════════════════════════════════════
   PHYSICAL KEYBOARD GENERATOR
══════════════════════════════════════════════════ */
function generatePhysicalKeys() {
  const keys: { x: number, z: number, w: number, h: number, l: string }[] = [];
  const startX = -1.74; // exactly centered for width 3.48
  const startZ = -1.60;
  const gap = 0.04;
  
  const layout = [
    [{l:'esc', w: 0.3}, {l:'F1', w: 0.2}, {l:'F2', w: 0.2}, {l:'F3', w: 0.2}, {l:'F4', w: 0.2}, {l:'F5', w: 0.2}, {l:'F6', w: 0.2}, {l:'F7', w: 0.2}, {l:'F8', w: 0.2}, {l:'F9', w: 0.2}, {l:'F10', w: 0.2}, {l:'F11', w: 0.2}, {l:'F12', w: 0.2}, {l:'◎', w: 0.26}],
    [{l:'~', w: 0.2}, {l:'1', w: 0.2}, {l:'2', w: 0.2}, {l:'3', w: 0.2}, {l:'4', w: 0.2}, {l:'5', w: 0.2}, {l:'6', w: 0.2}, {l:'7', w: 0.2}, {l:'8', w: 0.2}, {l:'9', w: 0.2}, {l:'0', w: 0.2}, {l:'-', w: 0.2}, {l:'+', w: 0.2}, {l:'del', w: 0.36}],
    [{l:'tab', w: 0.32}, {l:'Q', w: 0.2}, {l:'W', w: 0.2}, {l:'E', w: 0.2}, {l:'R', w: 0.2}, {l:'T', w: 0.2}, {l:'Y', w: 0.2}, {l:'U', w: 0.2}, {l:'I', w: 0.2}, {l:'O', w: 0.2}, {l:'P', w: 0.2}, {l:'[', w: 0.2}, {l:']', w: 0.2}, {l:'\\', w: 0.24}],
    [{l:'caps', w: 0.4}, {l:'A', w: 0.2}, {l:'S', w: 0.2}, {l:'D', w: 0.2}, {l:'F', w: 0.2}, {l:'G', w: 0.2}, {l:'H', w: 0.2}, {l:'J', w: 0.2}, {l:'K', w: 0.2}, {l:'L', w: 0.2}, {l:';', w: 0.2}, {l:'\'', w: 0.2}, {l:'return', w: 0.4}],
    [{l:'shift', w: 0.52}, {l:'Z', w: 0.2}, {l:'X', w: 0.2}, {l:'C', w: 0.2}, {l:'V', w: 0.2}, {l:'B', w: 0.2}, {l:'N', w: 0.2}, {l:'M', w: 0.2}, {l:',', w: 0.2}, {l:'.', w: 0.2}, {l:'/', w: 0.2}, {l:'shift', w: 0.52}],
    [{l:'fn', w: 0.2}, {l:'ctrl', w: 0.2}, {l:'opt', w: 0.2}, {l:'cmd', w: 0.26}, {l:'', w: 1.20}, {l:'cmd', w: 0.26}, {l:'opt', w: 0.2}, {l:'◀', w: 0.2}, {l:'▲', w: 0.2}, {l:'▶', w: 0.2}]
  ];

  let currentZ = startZ;
  layout.forEach((row, ri) => {
    let currentX = startX;
    const h = ri === 0 ? 0.12 : 0.22; // F-keys are shorter
    row.forEach(key => {
      keys.push({ x: currentX + key.w / 2, z: currentZ + h / 2, w: key.w, h, l: key.l });
      currentX += key.w + gap;
    });
    currentZ += h + gap;
  });
  return keys;
}
