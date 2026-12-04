/**
 * Lichtband im Kopfbereich (WebGL ohne Bibliothek).
 * Ein ruhiges, waagrechtes Band aus dem Spektrum der Seite. Auf der Startseite
 * folgt die Stärke der Bühnenphase (nigredo:phase), «Pause» hält es an.
 * Rendert nur sichtbar: ab 861 px mit halber Auflösung und höchstens 30 Bildern pro Sekunde,
 * darunter mit einem Drittel der Auflösung und höchstens 20 Bildern pro Sekunde.
 * Bei reduzierter Bewegung nur ein Standbild.
 */

const VERTEX = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';

const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes; uniform float uTime; uniform float uIntensity;
uniform vec3 uA; uniform vec3 uB; uniform vec3 uC;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.02 + vec2(7.3, 3.1); a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.02;
  vec2 q = vec2(fbm(p * 0.9 + vec2(t, -t * 0.6)), fbm(p * 0.9 + vec2(-t * 0.5, t) + 4.7));
  float n = fbm(vec2(p.x * 0.42, p.y * 1.7) + q * 1.2);
  float band = smoothstep(BAND_WIDTH, 0.0, abs(uv.y - BAND_Y + (n - 0.5) * 0.5));
  float x = uv.x + (q.x - 0.5) * 0.25;
  vec3 col = mix(uA, uC, smoothstep(0.05, 0.5, x));
  col = mix(col, uB, smoothstep(0.5, 0.95, x));
  vec3 outc = vec3(0.0196) + col * band * smoothstep(0.25, 0.75, n) * uIntensity * GAIN;
  outc += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
  gl_FragColor = vec4(outc, 1.0);
}`;

// Stellschrauben (nach Sichtprüfung eingestellt).
const TUNING = { BAND_Y: '0.72', BAND_WIDTH: '0.55', GAIN: '2.2' };

const PHASE_INTENSITY = [0.03, 0.08, 0.18, 0.22];
const SUBPAGE_INTENSITY = 0.18;
const STILL_INTENSITY = 0.16;
const FRAME_MS = 33;
const FRAME_MS_SMALL = 50;

function toRgb(value) {
  const probe = document.createElement('canvas');
  probe.width = 1;
  probe.height = 1;
  const ctx = probe.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = '#000';
  ctx.fillStyle = value.trim();
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function initSpectrum() {
  const canvas = document.querySelector('[data-spectrum]');
  if (!canvas || getComputedStyle(canvas).display === 'none') return;
  if (navigator.connection?.saveData) return;

  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;

  const styles = getComputedStyle(document.body);
  const a = toRgb(styles.getPropertyValue('--page-accent-a'));
  const b = toRgb(styles.getPropertyValue('--page-accent-b'));
  if (!a || !b) return;
  const c = a.map((v, i) => (v + b[i]) / 2);
  if ([...a, ...b].every((v) => v === 0)) return;

  const fragment = Object.entries(TUNING).reduce(
    (src, [key, value]) => src.replaceAll(key, value),
    FRAGMENT,
  );
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
  if (!vs || !fs) return;
  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  // Ein bildschirmfüllendes Dreieck.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const attr = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);

  const u = (name) => gl.getUniformLocation(program, name);
  const uRes = u('uRes');
  const uTime = u('uTime');
  const uIntensity = u('uIntensity');
  gl.uniform3fv(u('uA'), a);
  gl.uniform3fv(u('uB'), b);
  gl.uniform3fv(u('uC'), c);

  const isHome = Boolean(document.querySelector('[data-home-stage]'));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 861px)');
  const stillMode = () => motion.matches;

  let intensity = 0;
  let target = isHome ? PHASE_INTENSITY[0] : SUBPAGE_INTENSITY;
  let visible = true;
  let paused = false;
  let lost = false;
  let rafId = 0;
  let last = 0;
  let width = 0;
  let height = 0;
  let ready = false;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const divisor = desktop.matches ? 2 : 3;
    const w = Math.max(1, Math.round(rect.width / divisor));
    const h = Math.max(1, Math.round(rect.height / divisor));
    // Nur bei Breitenwechsel oder deutlicher Höhenänderung (mobile Adressleiste).
    if (w === width && Math.abs(h * 2 - height * 2) <= 120) return false;
    width = w;
    height = h;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    return true;
  };

  const draw = (value) => {
    if (lost) return;
    gl.uniform2f(uRes, width, height);
    gl.uniform1f(uTime, (Date.now() / 1000) % 3600);
    gl.uniform1f(uIntensity, value);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!ready) {
      ready = true;
      if (document.referrer.startsWith(location.origin)) canvas.classList.add('is-instant');
      canvas.classList.add('is-ready');
    }
  };

  const stillValue = () => STILL_INTENSITY;

  const frame = (now) => {
    rafId = 0;
    if (!shouldLoop()) return;
    rafId = requestAnimationFrame(frame);
    if (now - last < (desktop.matches ? FRAME_MS : FRAME_MS_SMALL)) return;
    last = now;
    intensity += (target - intensity) * 0.02;
    draw(intensity);
  };

  const shouldLoop = () => !lost && visible && !paused && !document.hidden && !stillMode();

  const sync = () => {
    if (shouldLoop()) {
      if (!rafId) rafId = requestAnimationFrame(frame);
    } else {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      if (stillMode()) draw(stillValue());
    }
  };

  resize();
  if (stillMode()) draw(stillValue());
  else draw(intensity);
  sync();

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(canvas);
  }

  document.addEventListener('visibilitychange', sync);
  document.addEventListener('nigredo:pause', (event) => {
    paused = Boolean(event.detail);
    sync();
  });
  document.addEventListener('nigredo:phase', (event) => {
    const step = Number(event.detail);
    if (!isHome || !(step in PHASE_INTENSITY)) return;
    target = PHASE_INTENSITY[step];
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (resize()) draw(stillMode() ? stillValue() : intensity);
      sync();
    }, 120);
  }, { passive: true });
  motion.addEventListener('change', sync);
  desktop.addEventListener('change', () => {
    if (resize()) draw(stillMode() ? stillValue() : intensity);
    sync();
  });

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    lost = true;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    canvas.classList.remove('is-ready');
  });
}
