"use client";

import { useEffect, useRef } from "react";
import { BrandBackdrop, CURVES, HEIGHT, WIDTH } from "@/components/landing/brand-backdrop";

const VERTEX = "attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }";

const FRAGMENT = `
precision highp float;
uniform vec2 res;
uniform float scale;
uniform float time;
uniform vec2 mouse;
uniform sampler2D curves;

vec3 backdrop(vec2 pos) {
  vec2 q = (pos - 0.5 * res) / scale / vec2(${WIDTH}.0, ${HEIGHT}.0) + 0.5;
  float y = clamp(q.y, 0.0, 1.0);
  vec3 color = mix(vec3(0.106, 0.051, 0.271), vec3(0.150, 0.080, 0.360), smoothstep(0.0, 0.22, y));
  color = mix(color, vec3(0.098, 0.047, 0.227), smoothstep(0.22, 0.58, y));
  color = mix(color, vec3(0.063, 0.035, 0.122), smoothstep(0.58, 1.0, y));
  float band = 0.215 + 0.13 * q.x + 0.018 * sin(q.x * 15.0);
  float d = y - band;
  color += vec3(0.30, 0.22, 0.56) * exp(-d * d / 0.0042) * (1.0 - 0.35 * q.x);
  float wave = 0.5 + 0.5 * cos(6.2832 * (q.x * 9.5 - 0.30 * sin(q.x * 6.0) - y * 0.9));
  float tail = smoothstep(-0.09, 0.04, d) * exp(-max(d, 0.0) / (0.09 + 0.22 * q.x));
  color += vec3(0.26, 0.19, 0.52) * pow(wave, 4.0) * tail * smoothstep(0.02, 0.55, q.x);
  vec2 corner = (q - vec2(1.0, 0.0)) * vec2(3.0, 3.4);
  color += vec3(0.26, 0.09, 0.62) * exp(-dot(corner, corner));
  return color + texture2D(curves, pos / res).rgb * 0.55;
}

void main() {
  vec2 pos = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 design = (pos - 0.5 * res) / scale + 0.5 * vec2(${WIDTH}.0, ${HEIGHT}.0);
  vec2 bend = vec2(0.0);
  float shine = 0.0;
  for (int i = 0; i < 6; i++) {
    float n = float(i);
    float lane = i == 0 ? 225.0 : i == 1 ? 690.0 : i == 2 ? 860.0 : i == 3 ? 130.0 : i == 4 ? 560.0 : 330.0;
    float radius = 62.0 + 17.0 * mod(n * 1.7, 3.0);
    float way = mod(n, 2.0) < 0.5 ? 1.0 : -1.0;
    vec2 center = vec2(
      lane + 75.0 * sin(time * (0.35 + 0.06 * n) + n * 2.1),
      mod(n * 233.0 + way * time * (48.0 + 9.0 * n), ${HEIGHT}.0 + 260.0) - 130.0
    );
    vec2 away = design - center;
    float k = max(0.0, 1.0 - length(away) / radius);
    bend -= away * k * k * 1.25;
    vec2 spot = (away - radius * vec2(-0.16, 0.22)) / (radius * vec2(0.42, 0.10));
    spot = mat2(0.9, -0.43, 0.43, 0.9) * spot;
    shine += exp(-dot(spot, spot)) * 0.11;
  }
  // Bolha que acompanha o cursor (mouse em coordenadas de design; fora da tela quando não há cursor sobre o painel).
  {
    float radius = 104.0;
    vec2 away = design - mouse;
    float k = max(0.0, 1.0 - length(away) / radius);
    bend -= away * k * k * 1.25;
    vec2 spot = (away - radius * vec2(-0.16, 0.22)) / (radius * vec2(0.42, 0.10));
    spot = mat2(0.9, -0.43, 0.43, 0.9) * spot;
    shine += exp(-dot(spot, spot)) * 0.11;
  }
  vec2 offset = bend * scale;
  vec3 color = vec3(
    backdrop(pos + offset * 0.80).r,
    backdrop(pos + offset).g,
    backdrop(pos + offset * 1.22).b
  );
  gl_FragColor = vec4(color + shine * vec3(0.82, 0.80, 1.0), 1.0);
}`;

function startBubbles(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const attribute = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(attribute);
  gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  for (const [name, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, name, value);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const [resolution, scaleAt, timeAt, mouseAt] = [uniform("res"), uniform("scale"), uniform("time"), uniform("mouse")];
  const sheet = document.createElement("canvas");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  const mouse = new Float32Array([-1e4, -1e4]);
  const view = { scale: 1, width: 0, height: 0, ratio: 1 };
  const draw = (milliseconds: number) => {
    gl.uniform1f(timeAt, still ? 4 : milliseconds / 1000);
    gl.uniform2f(mouseAt, mouse[0], mouse[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.style.opacity = "1";
    if (!still) frame = window.requestAnimationFrame(draw);
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    const pen = sheet.getContext("2d");
    if (!width || !height || !pen) return;
    canvas.width = sheet.width = width;
    canvas.height = sheet.height = height;
    const scale = Math.max(width / WIDTH, height / HEIGHT);
    view.scale = scale; view.width = width; view.height = height; view.ratio = ratio;
    pen.fillStyle = "#000";
    pen.fillRect(0, 0, width, height);
    pen.setTransform(scale, 0, 0, scale, (width - WIDTH * scale) / 2, (height - HEIGHT * scale) / 2);
    pen.strokeStyle = "#fff";
    pen.lineWidth = 1.3;
    pen.stroke(new Path2D(CURVES));
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, sheet);
    gl.viewport(0, 0, width, height);
    gl.uniform2f(resolution, width, height);
    gl.uniform1f(scaleAt, scale);
    window.cancelAnimationFrame(frame);
    draw(performance.now());
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const lost = () => { window.cancelAnimationFrame(frame); canvas.style.opacity = "0"; };
  canvas.addEventListener("webglcontextlost", lost);

  const onMove = (event: PointerEvent) => {
    if (!view.width) return;
    const rect = canvas.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      mouse[0] = mouse[1] = -1e4;
      return;
    }
    mouse[0] = ((event.clientX - rect.left) * view.ratio - 0.5 * view.width) / view.scale + 0.5 * WIDTH;
    mouse[1] = ((event.clientY - rect.top) * view.ratio - 0.5 * view.height) / view.scale + 0.5 * HEIGHT;
  };
  const clearMouse = () => { mouse[0] = mouse[1] = -1e4; };
  if (!still) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", clearMouse);
  }

  return () => {
    window.cancelAnimationFrame(frame);
    observer.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    if (!still) {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", clearMouse);
    }
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
  };
}

// Fundo roxo com bolhas, usado no hero e no CTA final.
export function BubbleBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvasRef.current ? startBubbles(canvasRef.current) : undefined), []);
  return (
    <BrandBackdrop>
      <canvas className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700" ref={canvasRef} />
    </BrandBackdrop>
  );
}
