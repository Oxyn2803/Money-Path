"use client";

import { useEffect, useRef } from "react";

/**
 * Self-contained "Silk" animated background (React Bits style) — no external
 * dependencies. Renders flowing satin folds in the brand primary green using a
 * WebGL fragment shader. Falls back to a CSS gradient when WebGL is missing,
 * and freezes to a single static frame under prefers-reduced-motion.
 */

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec3 u_color;
uniform float u_speed;
uniform float u_scale;
uniform float u_sheen;
uniform float u_reduced;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i + vec2(0.0,0.0)), hash(i + vec2(1.0,0.0)), u.x),
             mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x), u.y);
}

float folds(vec2 p, float t){
  float v = 0.0;
  v += sin(p.x * 1.0 + t * 0.7);
  v += sin(p.y * 1.3 - t * 0.6);
  v += sin((p.x + p.y) * 0.8 + t * 0.5);
  v += sin((p.x - p.y) * 1.1 - t * 0.4);
  v += 0.5 * sin(length(p) * 1.6 - t * 0.9);
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  float m = min(u_res.x, u_res.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / m;
  p *= u_scale;
  float t = (u_reduced > 0.5) ? 0.6 : u_time * u_speed * 0.12;

  vec2 mp = (u_mouse - 0.5 * u_res.xy) / m;
  float md = exp(-length(p - mp) * 2.2);
  vec2 off = mp * md * 0.7;

  float e = 0.16;
  float h0 = folds(p + off, t);
  float hx = folds(p + vec2(e, 0.0) + off, t) - folds(p - vec2(e, 0.0) + off, t);
  float hy = folds(p + vec2(0.0, e) + off, t) - folds(p - vec2(0.0, e) + off, t);
  vec3 n = normalize(vec3(-hx, -hy, e * 2.0));
  vec3 lightDir = normalize(vec3(0.4, 0.55, 0.72));
  float diff = clamp(dot(n, lightDir) * 0.5 + 0.5, 0.0, 1.0);
  float spec = pow(clamp(dot(reflect(-lightDir, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 10.0);

  vec3 valley = vec3(0.015, 0.035, 0.022);
  vec3 col = mix(valley, u_color, smoothstep(0.18, 1.0, diff));
  col += spec * u_sheen * vec3(0.65, 1.0, 0.78);

  float vign = smoothstep(1.45, 0.12, length(uv - 0.5) * 1.35);
  col *= mix(0.32, 1.0, vign);

  col += (hash(gl_FragCoord.xy + floor(t * 8.0)) - 0.5) * 0.025;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export function SilkBackground({
  className,
  color = [0.0, 0.784, 0.325],
  speed = 1.0,
  scale = 1.6,
  sheen = 0.55,
}: {
  className?: string;
  color?: [number, number, number];
  speed?: number;
  scale?: number;
  sheen?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl =
      (canvas.getContext("webgl", { antialias: true, alpha: false }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) {
      canvas.style.display = "none";
      return;
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      canvas.style.display = "none";
      return;
    }
    const prog = gl.createProgram();
    if (!prog) {
      canvas.style.display = "none";
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uColor = gl.getUniformLocation(prog, "u_color");
    const uSpeed = gl.getUniformLocation(prog, "u_speed");
    const uScale = gl.getUniformLocation(prog, "u_scale");
    const uSheen = gl.getUniformLocation(prog, "u_sheen");
    const uReduced = gl.getUniformLocation(prog, "u_reduced");

    gl.uniform3fv(uColor, color);
    gl.uniform1f(uSpeed, speed);
    gl.uniform1f(uScale, scale);
    gl.uniform1f(uSheen, sheen);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gl.uniform1f(uReduced, reduced ? 1 : 0);

    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * dpr;
      mouse.y = (rect.height - (e.clientY - rect.top)) * dpr;
    };
    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x * dpr, mouse.y * dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced) raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    if (reduced) {
      // single static frame
      gl.uniform1f(uTime, 1.2);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [color, speed, scale, sheen]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}
