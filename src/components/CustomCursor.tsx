'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<SVGSVGElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let mx = -200, my = -200;
    let rx = -200, ry = -200;
    let rafId: number;
    let overInteractive = false;

    const heroFluid = document.querySelector('.hero-fluid') as HTMLElement | null;

    const updateVisibility = () => {
      setVisible(!overInteractive);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    };

    const onEnterFluid = () => {
      if (!overInteractive) setVisible(true);
    };
    const onLeaveFluid = () => setVisible(false);

    // Hide custom cursor when hovering interactive elements (contact blobs)
    const onEnterInteractive = () => {
      overInteractive = true;
      setVisible(false);
    };
    const onLeaveInteractive = () => {
      overInteractive = false;
      // Restore custom cursor if still inside hero-fluid
      if (heroFluid?.matches(':hover')) {
        setVisible(true);
      }
    };

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    };

    window.addEventListener('mousemove', onMove);

    if (heroFluid) {
      heroFluid.addEventListener('mouseenter', onEnterFluid);
      heroFluid.addEventListener('mouseleave', onLeaveFluid);
    }

    // Attach listeners to contact blobs
    const blobs = document.querySelectorAll('.contact-blob');
    blobs.forEach((blob) => {
      blob.addEventListener('mouseenter', onEnterInteractive);
      blob.addEventListener('mouseleave', onLeaveInteractive);
    });

    loop();
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
      if (heroFluid) {
        heroFluid.removeEventListener('mouseenter', onEnterFluid);
        heroFluid.removeEventListener('mouseleave', onLeaveFluid);
      }
      blobs.forEach((blob) => {
        blob.removeEventListener('mouseenter', onEnterInteractive);
        blob.removeEventListener('mouseleave', onLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        style={{
          position: 'fixed', top: 0, left: 0, zIndex: 9998, pointerEvents: 'none',
          width: 64, height: 64, borderRadius: '50%',
          border: '1px solid rgba(245, 232, 220, 0.4)',
          willChange: 'transform',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }}
      />
      <svg
        ref={cursorRef}
        width="10"
        height="10"
        viewBox="0 0 10 10"
        style={{
          position: 'fixed', top: 0, left: 0, zIndex: 9999, pointerEvents: 'none',
          willChange: 'transform', overflow: 'visible',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.25s ease',
        }}
      >
        <circle cx="5" cy="5" r="3" fill="rgba(245, 232, 220, 0.95)" />
      </svg>
    </>
  );
}
