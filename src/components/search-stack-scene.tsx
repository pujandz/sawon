'use client';

import { Edges } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import type { Group } from 'three';
import { gsap, ScrollTrigger } from '@/motion/gsap';
import styles from './search-stack.module.css';

const INK = '#6C5DFA', PAPER = '#EBEAE5', SOFT = '#B9B2F3', COUNT = 9, GAP = 0.42;
const slotY = (slot: number) => ((COUNT - 1) / 2 - slot) * GAP;
const ease = gsap.parseEase('power2.inOut'), out = gsap.parseEase('power3.out');
const part = (p: number, from: number, to: number) => gsap.utils.clamp(0, 1, (p - from) / (to - from));

function Bar({ x, y, w, h = 0.045, z = 0.041, color }: { x: number; y: number; w: number; h?: number; z?: number; color: string }) {
  return <mesh position={[x + w / 2, y, z]}><planeGeometry args={[w, h]} /><meshBasicMaterial color={color} /></mesh>;
}
/** One search result: a thin card with a title line and a text line. */
function Result({ chosen = false, short = 0 }: { chosen?: boolean; short?: number }) {
  return (
    <>
      <mesh><boxGeometry args={[3.3, 0.33, 0.08]} /><meshBasicMaterial color={chosen ? INK : PAPER} /><Edges color={INK} /></mesh>
      <Bar x={-1.5} y={0.065} w={1.15 - short * 0.12} color={chosen ? PAPER : INK} h={0.055} />
      <Bar x={-1.5} y={-0.06} w={2.5 - short * 0.3} color={chosen ? PAPER : SOFT} />
    </>
  );
}

function Stack({ progress }: { progress: { value: number } }) {
  const all = useRef<Group>(null), cards = useRef<(Group | null)[]>([]), chosen = useRef<Group>(null), passage = useRef<Group>(null), answer = useRef<Group>(null);
  const others = useMemo(() => [...Array(COUNT - 1).keys()], []);
  // the whole picture shrinks to fit a narrow screen
  const fit = useThree((s) => Math.min(1, s.size.width / s.size.height / 1.8));
  useFrame(() => {
    const p = progress.value, last = COUNT - 1;
    // SEO: the chosen page climbs; every page it passes drops one place
    const climb = ease(part(p, 0.04, 0.56)), place = last * (1 - climb);
    others.forEach((i) => { const passed = gsap.utils.clamp(0, 1, i + 1 - place); cards.current[i]?.position.set(0, slotY(i + ease(passed)), 0); });
    const pull = Math.sin(Math.PI * part(p, 0, 0.62));
    chosen.current?.position.set(pull * 0.22, slotY(place), pull * 0.75);
    // AEO: one passage leaves the page and lands in the answer
    const show = out(part(p, 0.54, 0.74)), fly = ease(part(p, 0.62, 0.92));
    const ax = 3.55, ay = 0.55, az = 0.4;
    if (answer.current) { answer.current.visible = show > 0.01; answer.current.position.set(ax, ay - (1 - show) * 0.5, az); answer.current.scale.setScalar(0.82 + 0.18 * show); }
    if (passage.current) {
      passage.current.visible = p > 0.6;
      passage.current.position.set(gsap.utils.interpolate(-0.2, ax, fly), gsap.utils.interpolate(slotY(0), ay - 0.08, fly) + Math.sin(Math.PI * fly) * 0.35, gsap.utils.interpolate(0.1, az + 0.08, fly) + Math.sin(Math.PI * fly) * 0.7);
    }
    all.current?.rotation.set(0.16 - p * 0.06, 0.44 - p * 0.3, 0);
  });
  return (
    <group ref={all} position={[-1.7 * fit, 0, 0]} scale={fit}>
      {others.map((i) => <group key={i} ref={(g) => { cards.current[i] = g; }}><Result short={i % 4} /></group>)}
      <group ref={chosen}><Result chosen /></group>
      <group ref={answer} visible={false}>
        <mesh><boxGeometry args={[2.7, 1.75, 0.08]} /><meshBasicMaterial color={PAPER} /><Edges color={INK} /></mesh>
        <Bar x={-1.15} y={0.6} w={0.75} color={INK} h={0.06} /><Bar x={-1.15} y={0.4} w={2.2} color={SOFT} /><Bar x={-1.15} y={0.27} w={1.9} color={SOFT} /><Bar x={-1.15} y={-0.42} w={2.1} color={SOFT} /><Bar x={-1.15} y={-0.62} w={0.5} color={INK} h={0.06} />
      </group>
      <group ref={passage} visible={false}>
        <mesh><boxGeometry args={[2.3, 0.36, 0.05]} /><meshBasicMaterial color={INK} /></mesh>
        <Bar x={-1.0} y={0.06} w={1.9} z={0.027} color={PAPER} /><Bar x={-1.0} y={-0.06} w={1.4} z={0.027} color={PAPER} />
      </group>
    </group>
  );
}

/** Ties the scene to the scroll. A frame is drawn only when the progress changes, so the picture costs nothing while it rests. */
function Scrub({ progress }: { progress: { value: number } }) {
  const invalidate = useThree((s) => s.invalidate), canvas = useThree((s) => s.gl.domElement);
  useEffect(() => {
    const tween = gsap.to(progress, { value: 1, ease: 'none', onUpdate: () => invalidate(), scrollTrigger: { trigger: canvas, start: 'top 82%', end: 'bottom 45%', scrub: 0.6 } });
    ScrollTrigger.refresh();
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [canvas, invalidate, progress]);
  return null;
}

export default function SearchStackScene({ onReady }: { onReady: () => void }) {
  const progress = useMemo(() => ({ value: 0 }), []);
  return (
    <Canvas className={styles.canvas} frameloop="demand" flat dpr={[1, 1.75]} camera={{ position: [0, 0, 8.6], fov: 32 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }} onCreated={onReady} aria-hidden="true">
      <Stack progress={progress} />
      <Scrub progress={progress} />
    </Canvas>
  );
}
