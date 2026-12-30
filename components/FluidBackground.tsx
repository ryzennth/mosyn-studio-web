"use client";

import { useEffect, useRef, useState } from "react";

const VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;

varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

// Subtle hash for smooth value noise and anti-banding dither.
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  // Quintic interpolation eliminates grid creases.
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Octave rotation prevents axis-aligned streaks in FBM.
const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);

float fbm(vec2 p) {
  float val = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    val += amp * noise(p);
    p = ROT * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return val;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.45;

  // Subtle mouse-reactive fluid distortion (soft Gaussian pull).
  vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0) * 1.45;
  vec2 dm = p - m;
  float dist2 = dot(dm, dm);
  p -= dm * 0.14 * exp(-dist2 * 3.2);

  float t = u_time * 0.11;

  // Domain warp level 1.
  vec2 q = vec2(
    fbm(p + vec2(0.0, 0.0) + t * vec2(0.32, -0.18)),
    fbm(p + vec2(5.2, 1.3) + t * vec2(-0.24, 0.28))
  );

  // Domain warp level 2.
  vec2 r = vec2(
    fbm(p + 1.95 * q + vec2(1.7, 9.2) + t * vec2(0.18, 0.12)),
    fbm(p + 1.85 * q + vec2(8.3, 2.8) + t * vec2(-0.14, -0.20))
  );

  // Level 3 density field for organic swirling ribbons.
  float f = fbm(p + 2.15 * r);

  // Palette (deep void, violet/purple, molten amber/orange filaments, delicate magenta peak).
  vec3 cVoid    = vec3(0.020, 0.016, 0.031); // #050408
  vec3 cDeep    = vec3(0.047, 0.027, 0.086); // #0C0716
  vec3 cViolet  = vec3(0.486, 0.227, 0.929); // #7C3AED
  vec3 cPurple  = vec3(0.659, 0.333, 0.969); // #A855F7
  vec3 cOrange  = vec3(0.976, 0.451, 0.086); // #F97316
  vec3 cAmber   = vec3(0.984, 0.573, 0.235); // #FB923C
  vec3 cMagenta = vec3(0.925, 0.282, 0.600); // #EC4899

  // Broad violet fluid body.
  float bodyMask = smoothstep(0.24, 0.88, f);
  vec3 col = mix(cVoid, cDeep, smoothstep(0.05, 0.58, length(q)));
  col = mix(col, cViolet, bodyMask * 0.52);

  // Secondary luminous purple fold drifting through corners (reaches behind navbar & glass buttons).
  float purpleFold = smoothstep(0.32, 0.92, dot(q, r) * 1.15);
  col += cPurple * purpleFold * 0.32;

  // Molten orange/amber filaments concentrated along sharp ridges where warps converge.
  float ridgeA = 1.0 - abs(r.x - r.y) * 2.2;
  float ridge = pow(clamp(ridgeA, 0.0, 1.0), 3.6);
  float flowGate = smoothstep(0.26, 0.80, f);
  vec3 fire = mix(cOrange, cAmber, smoothstep(0.32, 0.92, r.x));
  col += fire * ridge * flowGate * 0.96;

  // Fine magenta-rose shimmer strictly at the hottest convergence peaks.
  float peak = smoothstep(0.58, 0.92, f) * smoothstep(0.42, 0.90, ridge);
  col += cMagenta * peak * 0.42;

  // Keep center slightly calmer so white hero typography remains crisp.
  float centerDist = length((uv - 0.5) * vec2(1.0, 1.2));
  float vignette = smoothstep(1.18, 0.16, centerDist);
  col *= mix(0.64, 1.06, vignette);

  // Gentle soft compression & anti-banding dither.
  col = col / (1.0 + col * 0.38);
  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.008;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Lightweight raw WebGL domain-warped FBM fluid background.
 * Zero external dependencies, capped resolution, pauses when tab is hidden,
 * and falls back gracefully to CSS gradient when WebGL is unavailable.
 */
export function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFallback(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      setFallback(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uMouse = gl.getUniformLocation(program, "u_mouse");

    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;

    function resize() {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      // Render at 0.72x scaled DPR so gradients stay silky smooth while GPU stays cool.
      const scale = dpr * 0.72;
      const width = Math.max(1, Math.round(canvas.clientWidth * scale));
      const height = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    }

    function drawFrame(timeSec: number) {
      if (!gl) return;
      gl.uniform1f(uTime, timeSec);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    resize();

    if (reduce) {
      // Static calm frame for users who prefer reduced motion.
      drawFrame(4.2);
      const onResizeStatic = () => {
        resize();
        drawFrame(4.2);
      };
      window.addEventListener("resize", onResizeStatic, { passive: true });
      return () => {
        window.removeEventListener("resize", onResizeStatic);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    }

    let rafId = 0;
    let running = true;
    const start = performance.now();

    function onMove(e: PointerEvent) {
      if (!fine) return;
      targetX = e.clientX / Math.max(window.innerWidth, 1);
      targetY = 1 - e.clientY / Math.max(window.innerHeight, 1);
    }

    function loop(now: number) {
      if (!running) return;
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;
      drawFrame((now - start) * 0.001 + 4.2);
      rafId = window.requestAnimationFrame(loop);
    }

    function onVisibility() {
      if (document.hidden) {
        running = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function onContextLost(e: Event) {
      e.preventDefault();
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      setFallback(true);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onContextLost);

    rafId = window.requestAnimationFrame(loop);

    return () => {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className="fluid-field" aria-hidden="true">
      {fallback ? (
        <span className="fluid-fallback" />
      ) : (
        <canvas className="fluid-canvas" ref={canvasRef} />
      )}
      <span className="hero-grain" />
      <span className="hero-scrim" />
    </div>
  );
}
