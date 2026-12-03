import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment, PerspectiveCamera, ContactShadows,
  AdaptiveDpr, AdaptiveEvents
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { Laptop } from './Laptop';
import type { LaptopRefs } from './Laptop';
import { MarketplaceUI } from './MarketplaceUI';
import './CinematicHero.css';

gsap.registerPlugin(ScrollTrigger);

/* ════════════════════════════════════════════════
   PARTICLES — warm amber/gold tones
════════════════════════════════════════════════ */
const PARTICLES = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  w: Math.random() * 2.2 + 0.6,
  dur: `${12 + Math.random() * 12}s`,
  delay: `${-(Math.random() * 12)}s`,
  color: i % 4 === 0
    ? 'rgba(59, 130, 246, 0.15)'
    : i % 4 === 1
      ? 'rgba(148, 163, 184, 0.12)'
      : i % 4 === 2
        ? 'rgba(96, 165, 250, 0.15)'
        : 'rgba(203, 213, 225, 0.2)',
  dx: `${(Math.random() - 0.5) * 100}px`,
  blur: Math.random() > 0.6 ? '1px' : '0',
}));



/* ════════════════════════════════════════════════
   THREE.JS SCENE — Warm amber studio
════════════════════════════════════════════════ */
const ThreeScene: React.FC<{
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  marketplaceRef: React.RefObject<HTMLDivElement | null>;
}> = ({ wrapperRef, marketplaceRef }) => {
  const { camera } = useThree();
  const laptopRef = useRef<LaptopRefs>(null);
  const floatGroup = useRef<THREE.Group>(null);
  const proxy = useRef({ z: 4.4, y: 0.20, fov: 36, rotX: -0.05, mp: 0 });

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    if (!wrapperRef.current || !marketplaceRef.current) return;
    const mp = marketplaceRef.current;

    cam.position.set(0, 0.20, 4.4);
    cam.rotation.x = -0.05;
    cam.fov = 36;
    cam.updateProjectionMatrix();

    const tl = gsap.timeline({
      paused: true,
      onUpdate() {
        cam.position.z = proxy.current.z;
        cam.position.y = proxy.current.y;
        cam.rotation.x = proxy.current.rotX;
        cam.fov = proxy.current.fov;
        cam.updateProjectionMatrix();

        const o = proxy.current.mp;
        mp.style.opacity = String(o);
        mp.style.pointerEvents = o > 0.5 ? 'auto' : 'none';

        // Keep canvas visible as a backdrop for the new glass UI
        const canvasContainer = document.querySelector('.ch-canvas-container') as HTMLElement;
        if (canvasContainer) {
          canvasContainer.style.visibility = 'visible';
        }

        if (laptopRef.current) {
          const fade = Math.max(0, 1 - o * 1.1); // Fade out slightly slower so it matches the rapid UI fade
          if (laptopRef.current.materials) {
            laptopRef.current.materials.forEach(m => { m.opacity = fade; });
          }
          if (laptopRef.current.screenDiv) {
            laptopRef.current.screenDiv.style.opacity = String(fade);
          }
        }
      }
    });

    // 1. Camera dives directly into the laptop screen (perpendicular tilt)
    tl.to(proxy.current, { z: -0.6, y: 0.68, rotX: 0.39, fov: 45, duration: 4.0, ease: 'power2.inOut' }, 0);

    // 2. Real UI fades in rapidly at the very end of the zoom to prevent a messy prolonged crossfade
    tl.to(proxy.current, { mp: 1, duration: 0.6, ease: 'power1.inOut' }, 3.6);

    ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: 'top top',
      end: '+=2000', // 2000px is perfect for a quick, snappy transition
      pin: true,
      scrub: 0.1, // Tighter scrub for less lag
      animation: tl,
    });

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); tl.kill(); };
  }, [camera, wrapperRef, marketplaceRef]);

  useFrame(({ clock }) => {
    if (!floatGroup.current) return;
    const t = clock.getElapsedTime();
    floatGroup.current.position.y = Math.sin(t * 0.65) * 0.016;
    floatGroup.current.rotation.y = Math.sin(t * 0.38) * 0.007;
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.45, 5.2]} fov={36} near={0.005} far={200} />

      <Environment preset="studio" background={false} />
      <ambientLight intensity={1.5} color="#ffffff" />
      <spotLight position={[0, 8, 6]} angle={0.30} penumbra={0.85} intensity={8} color="#ffffff" />
      <spotLight position={[0, 4, -8]} angle={0.50} penumbra={1} intensity={4} color="#f8fafc" />
      <pointLight position={[-7, 3, 1]} intensity={2.0} color="#ffffff" distance={22} decay={2} />
      <pointLight position={[7, 2, 2]} intensity={2.0} color="#ffffff" distance={16} decay={2} />
      <pointLight position={[0, 1.0, 2.0]} intensity={2.5} color="#ffffff" distance={4} decay={2} />

      <group ref={floatGroup} scale={0.82}>
        <Laptop ref={laptopRef} position={[0, -1.1, 0]} />
      </group>

      <ContactShadows position={[0, -0.86, 0]} opacity={0.6} scale={14} blur={2.5} far={3} resolution={256} color="#000000" frames={1} />
    </>
  );
};

/* ════════════════════════════════════════════════
   ROOT
════════════════════════════════════════════════ */
const CinematicHero: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const marketplaceRef = useRef<HTMLDivElement>(null);

  return (
    <div className="ch-wrapper" ref={wrapperRef}>

      {/* 3D Background - fixed to viewport */}
      <div className="ch-canvas-container">
        <div className="ch-particles" aria-hidden="true">
          {PARTICLES.map(p => (
            <div key={p.id} className="ch-particle" style={{
              left: p.left, bottom: '-6px',
              width: `${p.w}px`, height: `${p.w}px`,
              background: p.color,
              filter: p.blur ? `blur(${p.blur})` : undefined,
              animationDuration: p.dur,
              animationDelay: p.delay,
              '--dx': p.dx,
            } as React.CSSProperties} />
          ))}
        </div>
        <div className="ch-top-vignette" aria-hidden="true" />
        <div className="ch-bottom-vignette" aria-hidden="true" />

        <Canvas dpr={[1, 1.5]} gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          outputColorSpace: THREE.SRGBColorSpace,
          powerPreference: 'high-performance',
        }}>
          <React.Suspense fallback={null}>
            <ThreeScene wrapperRef={wrapperRef} marketplaceRef={marketplaceRef} />
          </React.Suspense>
        </Canvas>
      </div>

      {/* Marketplace UI - relative flow, fades in during pin, scrolls normally after pin */}
      <div className="ch-marketplace-container" ref={marketplaceRef}>
        <MarketplaceUI />
      </div>

    </div>
  );
};

export default CinematicHero;
