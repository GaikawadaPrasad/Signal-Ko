"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./SiteFooter.module.css";

interface FooterLiquidBackgroundProps {
  paused: boolean;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Domain-warped flowing crimson silk & liquid height-field shader with soft specular ridges.
const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;

  uniform vec2 u_resolution;
  uniform float u_time;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = rot * p * 1.98 + vec2(1.3, -0.9);
      amp *= 0.5;
    }
    return value;
  }

  // Organic flowing liquid / silk elevation field
  float silkField(vec2 uv, float t) {
    vec2 p = uv * vec2(1.55, 1.35);

    // Subtle diagonal current pulling from bottom-right toward mid-left
    vec2 drift = vec2(-t * 0.085, t * 0.032);

    vec2 q = vec2(
      fbm(p + drift + vec2(0.0, 1.4)),
      fbm(p - drift * 0.72 + vec2(4.2, 2.7))
    );

    // Add gentle ribbon sweeping waves
    vec2 waveShift = vec2(
      sin(p.y * 2.1 - t * 0.24 + q.x * 2.4) * 0.34,
      cos(p.x * 1.6 + t * 0.19 + q.y * 2.0) * 0.26
    );

    vec2 r = vec2(
      fbm(p + 1.85 * q + waveShift + vec2(1.7, 9.2) + vec2(t * 0.055, -t * 0.035)),
      fbm(p + 1.85 * q - waveShift * 0.6 + vec2(8.3, 2.8) + vec2(-t * 0.04, t * 0.048))
    );

    float flow = fbm(p + 2.05 * r + vec2(0.4, -t * 0.04));

    // Layer long curving silk folds for unmistakable liquid ribbon depth
    float fold1 = 0.5 + 0.5 * sin(uv.x * 3.1 + uv.y * 2.3 + r.x * 4.4 - t * 0.28);
    float fold2 = 0.5 + 0.5 * sin(uv.x * 2.1 - uv.y * 3.2 + q.y * 3.6 + t * 0.21);
    float ribbon = smoothstep(0.08, 0.94, mix(fold1, fold2, 0.42));

    return mix(flow, ribbon, 0.56);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect * 0.85, uv.y);

    float t = u_time;

    // Height field and finite-difference normal for realistic soft shadows & silk sheen
    float eps = 0.014;
    float h = silkField(p, t);
    float hx = silkField(p + vec2(eps, 0.0), t);
    float hy = silkField(p + vec2(0.0, eps), t);

    vec3 normal = normalize(vec3((h - hx) * 7.5, (h - hy) * 7.5, 1.0));
    vec3 lightDir = normalize(vec3(0.42, 0.62, 0.66));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);

    float diffuse = clamp(dot(normal, lightDir), 0.0, 1.0);
    float spec = pow(clamp(dot(normal, halfVec), 0.0, 1.0), 16.0);
    float rim = pow(clamp(1.0 - normal.z, 0.0, 1.0), 2.3);

    // Organic rising horizon: upper navigation area stays predominantly #080808 black
    // while sweeping lush red liquid folds rise higher behind SIGNAL & KO.
    float horizonWave =
      0.075 * sin(uv.x * 3.6 + t * 0.22) +
      0.048 * cos(uv.x * 6.2 - t * 0.16) +
      0.092 * (h - 0.5) +
      0.085 * (1.0 - uv.x);

    // WebGL y=0 is bottom, y=1 is top
    float verticalMask = smoothstep(0.79 - horizonWave, 0.24 - horizonWave * 0.45, uv.y);

    // Rich continuous liquid presence across the lower half (keeps mobile & tablet vibrant too)
    float lowerGlow = smoothstep(0.88, 0.08, uv.y) * (0.82 + 0.18 * uv.x);
    float envelope = clamp(verticalMask * 0.92 + lowerGlow * 0.42, 0.0, 1.0);

    // Brand-aligned obsidian -> wine -> crimson -> Signal Red (#EF4053) palette
    vec3 obsidian = vec3(0.0314, 0.0314, 0.0314); // #080808
    vec3 deepWine = vec3(0.185, 0.008, 0.032);    // #2F0208
    vec3 crimson  = vec3(0.66, 0.028, 0.115);     // #A8071D
    vec3 ruby     = vec3(0.89, 0.095, 0.205);     // #E31834
    vec3 signal   = vec3(0.937, 0.251, 0.325);    // #EF4053
    vec3 sheen    = vec3(1.0, 0.52, 0.58);        // soft warm coral silk sheen

    float ridge = smoothstep(0.18, 0.84, h);
    float crest = smoothstep(0.46, 0.94, h) * smoothstep(0.24, 0.90, diffuse);

    vec3 liquidColor = mix(deepWine, crimson, smoothstep(0.08, 0.54, ridge));
    liquidColor = mix(liquidColor, ruby, smoothstep(0.38, 0.82, ridge * (0.52 + 0.48 * diffuse)));
    liquidColor = mix(liquidColor, signal, crest * 0.94);

    // Carve velvety shadow valleys inside folds for true cinematic liquid depth
    float valleyShadow = mix(0.26, 1.18, smoothstep(0.10, 0.86, diffuse * 0.74 + ridge * 0.42));
    liquidColor *= valleyShadow;

    // Gentle silk specular sheen and fold-edge grazing light (never neon)
    liquidColor += sheen * spec * 0.28 * envelope;
    liquidColor += signal * rim * 0.22 * smoothstep(0.20, 0.92, h);

    vec3 finalColor = mix(obsidian, liquidColor, envelope);

    // Very subtle micro-dither to eliminate gradient banding on dark displays
    float dither = (hash(gl_FragCoord.xy + fract(t) * 17.0) - 0.5) / 255.0;
    finalColor = clamp(finalColor + dither, 0.0, 1.0);

    gl_FragColor = vec4(finalColor, 1.0);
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

export function FooterLiquidBackground({ paused }: FooterLiquidBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const [webglReady, setWebglReady] = useState(false);

  pausedRef.current = paused;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "low-power",
    });

    if (!gl) return;

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      return;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLocation);
    gl.vertexAttribPointer(posLocation, 2, gl.FLOAT, false, 0, 0);

    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const timeLocation = gl.getUniformLocation(program, "u_time");

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = reducedMotionQuery.matches;
    let isVisible = false;
    let isPageVisible = document.visibilityState === "visible";
    let contextLost = false;
    let rafId = 0;
    let lastTimestamp = 0;
    // Start at a flattering sculpted fold composition immediately on frame 1
    let elapsedTime = 14.2;

    const resize = () => {
      if (contextLost) return;
      const rect = container.getBoundingClientRect();
      // Fluid silk is naturally soft: capped internal scale keeps 60fps with minimal GPU load
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const scale = rect.width < 768 ? 0.58 : 0.62;
      const width = Math.max(160, Math.min(1280, Math.round(rect.width * dpr * scale)));
      const height = Math.max(120, Math.min(720, Math.round(rect.height * dpr * scale)));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.uniform2f(resolutionLocation, width, height);
      }
    };

    const drawFrame = () => {
      if (contextLost) return;
      gl.uniform1f(timeLocation, elapsedTime);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTimestamp = 0;
    };

    const shouldAnimate = () =>
      !contextLost && !reduceMotion && !pausedRef.current && isVisible && isPageVisible;

    const tick = (timestamp: number) => {
      rafId = 0;
      if (!shouldAnimate()) return;

      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      } else {
        // Clamp delta so returning from a background tab never jumps the liquid
        const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
        lastTimestamp = timestamp;
        elapsedTime += dt;
      }

      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (shouldAnimate()) {
        if (!rafId) {
          lastTimestamp = 0;
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
        drawFrame();
      }
    };

    // Listen to pause prop changes through a custom event emitted below via effect
    const handleSyncEvent = () => syncLoop();
    canvas.addEventListener("sk-footer-liquid-sync", handleSyncEvent);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reduceMotion = event.matches;
      syncLoop();
    };
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    const handleVisibilityChange = () => {
      isPageVisible = document.visibilityState === "visible";
      syncLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      setWebglReady(false);
    };
    const handleContextRestored = () => {
      contextLost = false;
      resize();
      drawFrame();
      setWebglReady(true);
      syncLoop();
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { threshold: 0, rootMargin: "160px 0px" }
    );
    intersectionObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawFrame();
    });
    resizeObserver.observe(container);

    resize();
    drawFrame();
    setWebglReady(true);
    syncLoop();

    return () => {
      stopLoop();
      canvas.removeEventListener("sk-footer-liquid-sync", handleSyncEvent);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
    };
  }, []);

  useEffect(() => {
    canvasRef.current?.dispatchEvent(new Event("sk-footer-liquid-sync"));
  }, [paused]);

  return (
    <div
      ref={containerRef}
      className={styles.liquidBackdrop}
      data-paused={paused ? "true" : "false"}
      aria-hidden="true"
    >
      {/* Layered SVG/CSS flowing silk fallback (instant SSR paint & no-WebGL safety net) */}
      <div className={styles.fallbackSilk}>
        <svg
          className={styles.fallbackSvg}
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMax slice"
          focusable="false"
        >
          <defs>
            <linearGradient id="sk-silk-deep" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1b0105" />
              <stop offset="45%" stopColor="#6c0515" />
              <stop offset="100%" stopColor="#260208" />
            </linearGradient>
            <linearGradient id="sk-silk-mid" x1="15%" y1="10%" x2="90%" y2="95%">
              <stop offset="0%" stopColor="#42020b" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#c4122c" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7a0617" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="sk-silk-crest" x1="0%" y1="20%" x2="100%" y2="85%">
              <stop offset="0%" stopColor="#8d071b" stopOpacity="0.82" />
              <stop offset="48%" stopColor="#ef4053" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#4f030e" stopOpacity="0.72" />
            </linearGradient>
          </defs>

          <path
            className={`${styles.silkWave} ${styles.silkWaveBack}`}
            fill="url(#sk-silk-deep)"
            d="M-120,520 C160,360 410,610 740,460 C1040,320 1240,210 1580,290 L1580,820 L-120,820 Z"
          />
          <path
            className={`${styles.silkWave} ${styles.silkWaveMid}`}
            fill="url(#sk-silk-mid)"
            d="M-140,610 C180,470 460,670 790,505 C1090,355 1290,415 1590,305 L1590,820 L-140,820 Z"
          />
          <path
            className={`${styles.silkWave} ${styles.silkWaveFront}`}
            fill="url(#sk-silk-crest)"
            d="M-100,675 C210,555 510,725 860,565 C1130,440 1320,520 1560,410 L1560,820 L-100,820 Z"
          />
        </svg>
      </div>

      {/* Live WebGL cinematic red liquid-silk canvas */}
      <canvas
        ref={canvasRef}
        className={`${styles.liquidCanvas} ${webglReady ? styles.liquidCanvasReady : ""}`}
      />

      {/* Atmospheric obsidian top vignette & subtle bottom contrast scrim */}
      <div className={styles.liquidShade} />
      <div className={styles.liquidBottomVignette} />
    </div>
  );
}
