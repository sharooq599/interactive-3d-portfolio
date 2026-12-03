import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, Stars } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Planet() {
  const group = useRef();
  const blueRing = useRef();
  const violetRing = useRef();
  const material = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const pulse = useRef(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onClick = () => { pulse.current = 1; };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onClick, { passive: true });

    const p = group.current;
    const map = [
      ['home', 2.05, 0, 1.08, 1], ['about', 2.8, -0.1, 0.82, 0.65],
      ['skills', 4.1, 0, 0.56, 0.16], ['projects', 3.35, -0.1, 0.75, 0.22],
      ['experience', 4, 0.1, 0.6, 0.13], ['education', 3.9, 0, 0.6, 0.13],
      ['certifications', 4, 0, 0.56, 0.12], ['contact', 3.8, -0.1, 0.5, 0.1]
    ];
    let activeTweens = [];
    const triggers = [];
    const go = ([, x, y, scale, opacity]) => {
      activeTweens.forEach((t) => t.kill());
      activeTweens = [
        gsap.to(p.position, { x, y, duration: 1.15, ease: 'power3.inOut' }),
        gsap.to(p.scale, { x: scale, y: scale, z: scale, duration: 1.15, ease: 'power3.inOut' })
      ];
      if (material.current) activeTweens.push(gsap.to(material.current, { opacity, duration: 0.8 }));
    };
    map.forEach((item) => {
      const section = document.getElementById(item[0]);
      if (section) triggers.push(ScrollTrigger.create({
        trigger: section, start: 'top 58%', end: 'bottom 42%',
        onEnter: () => go(item), onEnterBack: () => go(item)
      }));
    });
    ScrollTrigger.refresh();
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onClick);
      triggers.forEach((t) => t.kill());
      activeTweens.forEach((t) => t.kill());
    };
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const ease = 1 - Math.exp(-delta * 2.2);
    const motion = reducedMotion.current ? 0 : 1;
    group.current.rotation.y += delta * 0.18 * motion;
    group.current.rotation.x += (pointer.current.y * 0.12 - group.current.rotation.x) * ease * motion;
    group.current.rotation.z += (pointer.current.x * 0.045 - group.current.rotation.z) * ease * motion;
    if (blueRing.current) blueRing.current.rotation.z += delta * 0.12 * motion;
    if (violetRing.current) violetRing.current.rotation.x -= delta * 0.09 * motion;
    pulse.current = Math.max(0, pulse.current - delta * 1.7);
    if (material.current) material.current.emissiveIntensity = 1.05 + pulse.current * 1.6;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.18}>
      <group ref={group} position={[2.05, 0, 0]} scale={1.08}>
        <mesh>
          <sphereGeometry args={[1, 72, 72]} />
          <MeshDistortMaterial ref={material} color="#4338ca" emissive="#312e81" emissiveIntensity={1.05} roughness={0.2} metalness={0.42} distort={0.24} speed={1.65} transparent opacity={1} />
        </mesh>
        <mesh ref={blueRing} rotation={[1.2, 0.3, 0.4]}>
          <torusGeometry args={[1.34, 0.016, 16, 144]} />
          <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={2.3} />
        </mesh>
        <mesh ref={violetRing} rotation={[0.5, 1, 0.2]}>
          <torusGeometry args={[1.16, 0.01, 16, 144]} />
          <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={2.1} />
        </mesh>
        <mesh rotation={[0.2, 0.4, 0.8]}>
          <torusGeometry args={[1.52, 0.003, 8, 160]} />
          <meshBasicMaterial color="#a5b4fc" transparent opacity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 45 }} dpr={[1, 1.25]} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
        <Suspense fallback={null}>
          <ambientLight intensity={1.2} />
          <pointLight position={[3, 3, 3]} intensity={2.6} color="#a855f7" />
          <pointLight position={[-3, -2, 2]} intensity={2.1} color="#3b82f6" />
          <Stars radius={55} depth={45} count={1250} factor={3.4} saturation={0.25} fade speed={0.28} />
          <Sparkles count={85} scale={7} size={2.1} speed={0.32} opacity={0.55} color="#b9a6ff" />
          <Planet />
        </Suspense>
      </Canvas>
    </div>
  );
}
