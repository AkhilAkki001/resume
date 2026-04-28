'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const DROP_SHADER = `
uniform sampler2D uTexture;
uniform vec2 uMouse;
uniform float uRadius;
uniform float uStrength;
uniform vec2 uResolution;
varying vec2 vUv;

void main() {
  vec4 texel = texture2D(uTexture, vUv);

  vec2 diff = vUv - uMouse;
  diff.x *= uResolution.x / uResolution.y;
  float dist = length(diff);

  float drop = max(0.0, 1.0 - dist / uRadius);
  drop = pow(drop, 3.0) * uStrength;

  texel.r += drop;
  gl_FragColor = texel;
}
`;

const SIM_SHADER = `
uniform sampler2D uTexture;
uniform vec2 uResolution;
varying vec2 vUv;

void main() {
  vec2 px = 1.0 / uResolution;

  float curr = texture2D(uTexture, vUv).r;
  float prev = texture2D(uTexture, vUv).g;
  float l    = texture2D(uTexture, vUv - vec2(px.x, 0.0)).r;
  float r    = texture2D(uTexture, vUv + vec2(px.x, 0.0)).r;
  float u    = texture2D(uTexture, vUv + vec2(0.0, px.y)).r;
  float d    = texture2D(uTexture, vUv - vec2(0.0, px.y)).r;

  float next = (2.0 * curr - prev) + 0.25 * (l + r + u + d - 4.0 * curr);
  next *= 0.982;

  gl_FragColor = vec4(next, curr, 0.0, 1.0);
}
`;

const RENDER_SHADER = `
uniform sampler2D uSim;
uniform sampler2D uEnv;
uniform vec2 uResolution;
uniform float uDistortStrength;
varying vec2 vUv;

void main() {
  vec2 px = 1.0 / uResolution;

  float l = texture2D(uSim, vUv - vec2(px.x * 2.0, 0.0)).r;
  float r = texture2D(uSim, vUv + vec2(px.x * 2.0, 0.0)).r;
  float u = texture2D(uSim, vUv + vec2(0.0, px.y * 2.0)).r;
  float d = texture2D(uSim, vUv - vec2(0.0, px.y * 2.0)).r;

  vec2 slope = vec2(r - l, u - d);

  vec2 warpedUv = vUv + slope * uDistortStrength;
  warpedUv = clamp(warpedUv, 0.001, 0.999);

  gl_FragColor = texture2D(uEnv, warpedUv);
}
`;

export default function FluidRipple() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const W = mount.clientWidth;
    const H = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setPixelRatio(1);
    renderer.setSize(W, H);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    scene.add(quad);

    const rtOpts: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.FloatType,
    };
    let rtA = new THREE.WebGLRenderTarget(W, H, rtOpts);
    let rtB = new THREE.WebGLRenderTarget(W, H, rtOpts);

    const envCanvas = document.createElement('canvas');
    envCanvas.width = W;
    envCanvas.height = H;
    const ctx = envCanvas.getContext('2d')!;

    // Vibrant orange base — inspired by Gentlerain
    const baseGrad = ctx.createLinearGradient(0, 0, W, H);
    baseGrad.addColorStop(0, '#c2410c');
    baseGrad.addColorStop(0.4, '#ea580c');
    baseGrad.addColorStop(1, '#f97316');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, W, H);

    // Radial vignette — deeper red-orange at edges for depth
    const vignette = ctx.createRadialGradient(W * 0.5, H * 0.45, 0, W / 2, H / 2, Math.max(W, H) * 0.85);
    vignette.addColorStop(0, 'rgba(251, 146, 60, 0.25)');
    vignette.addColorStop(0.6, 'rgba(234, 88, 12, 0.0)');
    vignette.addColorStop(1, 'rgba(154, 52, 18, 0.45)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, W, H);

    // Big distortable typography — the user's name
    ctx.fillStyle = 'rgba(245, 232, 220, 0.95)';
    ctx.font = `bold ${Math.floor(W * 0.13)}px Inter, Georgia, serif`;
    ctx.textBaseline = 'middle';
    const titleY = H * 0.4;
    ctx.fillText('Akhil', W * 0.05, titleY);
    ctx.fillText('Gurijala', W * 0.05, titleY + Math.floor(W * 0.14));

    // Subtitle
    ctx.fillStyle = 'rgba(245, 232, 220, 0.55)';
    ctx.font = `${Math.floor(W * 0.018)}px "Courier New", monospace`;
    ctx.fillText('AI SYSTEMS ENGINEER  ·  VIBE CODER', W * 0.05, H * 0.86);

    // Rule lines
    ctx.strokeStyle = 'rgba(245, 232, 220, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W * 0.05, H * 0.83); ctx.lineTo(W * 0.95, H * 0.83); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W * 0.05, H * 0.95); ctx.lineTo(W * 0.95, H * 0.95); ctx.stroke();

    const envTex = new THREE.CanvasTexture(envCanvas);
    envTex.minFilter = THREE.LinearFilter;

    const dropMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: DROP_SHADER,
      uniforms: {
        uTexture:    { value: null },
        uMouse:      { value: new THREE.Vector2(-1, -1) },
        uRadius:     { value: 0.12 },
        uStrength:   { value: 0.012 },
        uResolution: { value: new THREE.Vector2(W, H) },
      },
    });

    const simMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: SIM_SHADER,
      uniforms: {
        uTexture:    { value: null },
        uResolution: { value: new THREE.Vector2(W, H) },
      },
    });

    const renderMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: RENDER_SHADER,
      uniforms: {
        uSim:             { value: null },
        uEnv:             { value: envTex },
        uResolution:      { value: new THREE.Vector2(W, H) },
        uDistortStrength: { value: 1.8 },
      },
    });

    const mouse = new THREE.Vector2(-2, -2);
    let hasMouse = false;

    const onMove = (clientX: number, clientY: number) => {
      const rect = mount.getBoundingClientRect();
      mouse.x = (clientX - rect.left) / rect.width;
      mouse.y = 1.0 - (clientY - rect.top) / rect.height;
      hasMouse = true;
    };

    const onMouseMove = (e: MouseEvent) => onMove(e.clientX, e.clientY);
    const onMouseLeave = () => { hasMouse = false; };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      onMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    mount.addEventListener('mousemove', onMouseMove);
    mount.addEventListener('mouseleave', onMouseLeave);
    mount.addEventListener('touchmove', onTouchMove, { passive: false });

    let rafId: number;

    const pass = (mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) => {
      quad.material = mat;
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      if (hasMouse) {
        dropMat.uniforms.uTexture.value = rtA.texture;
        dropMat.uniforms.uMouse.value   = mouse;
        pass(dropMat, rtB);
        [rtA, rtB] = [rtB, rtA];
      }

      simMat.uniforms.uTexture.value = rtA.texture;
      pass(simMat, rtB);
      [rtA, rtB] = [rtB, rtA];

      renderMat.uniforms.uSim.value = rtA.texture;
      pass(renderMat, null);
    };

    animate();

    const onResize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      rtA.setSize(w, h); rtB.setSize(w, h);
      simMat.uniforms.uResolution.value.set(w, h);
      dropMat.uniforms.uResolution.value.set(w, h);
      renderMat.uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      mount.removeEventListener('mousemove', onMouseMove);
      mount.removeEventListener('mouseleave', onMouseLeave);
      mount.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose(); rtA.dispose(); rtB.dispose(); envTex.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, cursor: 'none' }}
    />
  );
}
