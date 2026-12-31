import * as THREE from "three";

/**
 * The paper sky: a stream of coloured script pages with one lead page that
 * carries the visitor's own idea. `bind` gathers every page into one stack.
 */

export interface LeadPage {
  slug: string;
  idea: string;
  beats: [time: string, name: string, note: string][];
  rtl: boolean;
}

export interface PaperScene {
  setLead(page: LeadPage): void;
  setPaper(color: string): void;
  setNight(night: boolean): void;
  setRtl(rtl: boolean): void;
  /** 0 to 1 as the opening screen scrolls away. */
  setLeave(value: number): void;
  /** 0 to 1 as loose pages become a stack. */
  setBind(value: number): void;
  gust(strength: number): void;
  point(x: number, y: number): void;
  setActive(active: boolean): void;
  resize(): void;
  dispose(): void;
}

const PAPERS = ["#ffffff", "#80c8ff", "#ffa3cb", "#ffe047", "#83e39a", "#ffb029", "#ff9675", "#f53d53"];
const PAGE_W = 1024;
const PAGE_H = 1331;
const INK = "#000000";
const PLAYHEAD = "#d50b27";

const vertexShader = /* glsl */ `
  attribute vec3 aColor;
  attribute vec4 aData; // seed, curl, atlas cell, phase
  uniform float uTime;
  uniform float uWind;
  uniform float uFlat;
  varying vec2 vUv;
  varying vec3 vColor;
  varying vec3 vNormalW;
  varying float vDepth;
  varying float vCell;

  vec3 bend(vec3 p) {
    float a = aData.x * 6.2831;
    float s = p.x * cos(a) + p.y * sin(a);
    float loose = 1.0 - uFlat;
    p.z += aData.y * s * s * loose;
    p.z += sin(s * 4.2 + uTime * 1.9 + aData.w) * 0.055 * (0.55 + uWind) * loose;
    p.z += sin(p.y * 5.0 - p.x * 2.0 + uTime * 2.7 + aData.w) * 0.02 * (0.4 + uWind) * loose;
    return p;
  }

  void main() {
    vec3 p = bend(position);
    vec3 px = bend(position + vec3(0.02, 0.0, 0.0));
    vec3 py = bend(position + vec3(0.0, 0.02, 0.0));
    vec3 n = normalize(cross(px - p, py - p));
    mat4 m = modelMatrix * instanceMatrix;
    vec4 mv = viewMatrix * m * vec4(p, 1.0);
    vNormalW = normalize(mat3(m) * n);
    vUv = uv;
    vColor = aColor;
    vCell = aData.z;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uPage;
  uniform float uGrid;
  uniform vec3 uSun;
  uniform vec3 uSunColor;
  uniform vec3 uAmbient;
  uniform vec3 uFog;
  uniform vec2 uFogRange;
  uniform float uLamp;
  varying vec2 vUv;
  varying vec3 vColor;
  varying vec3 vNormalW;
  varying float vDepth;
  varying float vCell;

  void main() {
    vec2 cell = vec2(mod(vCell, uGrid), floor(vCell / uGrid));
    vec4 page = texture2D(uPage, (vUv + cell) / uGrid);
    if (page.a < 0.5) discard;

    vec3 n = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
    float lit = max(dot(n, uSun), 0.0);
    float through = max(dot(-n, uSun), 0.0);
    vec3 print = mix(vec3(1.0), page.rgb, gl_FrontFacing ? 0.94 : 0.1);
    vec3 paper = vColor * print;
    vec3 color = paper * (uAmbient + uSunColor * lit + uLamp);
    // Light passing through a sheet deepens its colour.
    color += vColor * vColor * paper * through * uSunColor * 0.5;
    color = mix(color, uFog, smoothstep(uFogRange.x, uFogRange.y, vDepth) * 0.92);
    gl_FragColor = vec4(min(color, 1.0), 1.0);
  }
`;

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function punch(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rtl: boolean) {
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  for (const at of [0.15, 0.5, 0.85]) {
    ctx.beginPath();
    ctx.arc(x + (rtl ? w * 0.955 : w * 0.045), y + h * at, w * 0.018, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Four page layouts for the loose sheets: action, dialogue, dialogue, action. */
function drawAtlas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const w = canvas.width / 2;
  const h = canvas.height / 2;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = INK;
  const size = Math.round(h * 0.021);
  const action = "The water comes off the boil. Black tea goes in, a spoon at a time, and the steam finds the window.";
  const speech = "Your tea is missing one thing. It's probably in your kitchen.";
  for (let c = 0; c < 4; c++) {
    const ox = (c % 2) * w;
    const oy = Math.floor(c / 2) * h;
    let y = oy + h * 0.07;
    ctx.font = `400 ${size}px "Courier Prime", monospace`;
    ctx.fillText(`${c + 2}.`, ox + w * 0.86, y);
    y += size * 2.6;
    let block = c;
    while (y < oy + h * 0.9) {
      const kind = block++ % 3;
      if (kind === 0) {
        ctx.font = `700 ${size}px "Courier Prime", monospace`;
        ctx.fillText(block % 2 ? "INT. KITCHEN - NIGHT" : "EXT. ROOFTOP - DAY", ox + w * 0.13, y);
        ctx.font = `400 ${size}px "Courier Prime", monospace`;
        y += size * 2;
      }
      const narrow = kind === 1;
      if (narrow) {
        ctx.fillText("HOST", ox + w * 0.44, y);
        y += size * 1.15;
      }
      for (const line of wrap(ctx, narrow ? speech : action, w * (narrow ? 0.42 : 0.74))) {
        if (y > oy + h * 0.93) break;
        ctx.fillText(line, ox + w * (narrow ? 0.28 : 0.13), y);
        y += size * 1.15;
      }
      y += size * 1.3;
    }
    punch(ctx, ox, oy, w, h, false);
  }
}

function drawLead(canvas: HTMLCanvasElement, page: LeadPage) {
  const ctx = canvas.getContext("2d")!;
  const { rtl } = page;
  const w = canvas.width;
  const h = canvas.height;
  const face = rtl ? '"Readex Pro Variable", sans-serif' : '"Courier Prime", monospace';
  const start = rtl ? w - 112 : 112;
  const end = rtl ? 78 : w - 78;
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);
  ctx.direction = rtl ? "rtl" : "ltr";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = INK;

  ctx.textAlign = "start";
  ctx.font = `700 34px ${face}`;
  ctx.fillText(page.slug, start, 118);
  ctx.textAlign = "end";
  ctx.fillText("1.", end, 118);

  // The idea itself, as large as it can be in five lines.
  ctx.textAlign = "start";
  let size = 118;
  let lines: string[] = [];
  const width = Math.abs(end - start);
  for (; size >= 46; size -= 6) {
    ctx.font = `700 ${size}px ${face}`;
    lines = wrap(ctx, page.idea, width - 30);
    if (lines.length * size * 1.14 <= 590 && lines.every((l) => ctx.measureText(l).width <= width)) break;
  }
  lines = lines.slice(0, Math.floor(620 / (size * 1.14)));
  let y = 178 + size;
  let last = 0;
  for (const line of lines) {
    ctx.fillText(line, start, y);
    last = ctx.measureText(line).width;
    y += size * 1.14;
  }
  const caret = y - size * 1.14;
  ctx.fillStyle = PLAYHEAD;
  ctx.fillRect(rtl ? start - last - 14 - size * 0.42 : start + last + 14, caret - size * 0.72, size * 0.42, size * 0.88);

  ctx.fillStyle = INK;
  let row = 905;
  for (const [time, name, note] of page.beats) {
    ctx.fillRect(Math.min(start, end), row - 52, width, 3);
    ctx.font = `700 38px ${face}`;
    ctx.fillText(time, start, row);
    ctx.fillText(name, start + (rtl ? -150 : 150), row);
    ctx.font = `400 30px ${face}`;
    ctx.fillText(note, start + (rtl ? -150 : 150), row + 42);
    row += 112;
  }
  punch(ctx, 0, 0, w, h, rtl);
}

function sheetGeometry(count: number, sx: number, sy: number) {
  const geometry = new THREE.PlaneGeometry(1, PAGE_H / PAGE_W, sx, sy) as THREE.BufferGeometry;
  geometry.setAttribute("aColor", new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute("aData", new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4));
  return geometry;
}

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

export function createPaperScene(canvas: HTMLCanvasElement, still: boolean): PaperScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  // Colours are authored for the screen, so the shader writes them untouched.
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  THREE.ColorManagement.enabled = false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 80);
  camera.position.set(0, 0, 10);

  const atlasCanvas = makeCanvas(1448, 1882);
  const leadCanvas = makeCanvas(PAGE_W, PAGE_H);
  const atlas = new THREE.CanvasTexture(atlasCanvas);
  const leadTexture = new THREE.CanvasTexture(leadCanvas);
  for (const texture of [atlas, leadTexture]) {
    texture.colorSpace = THREE.NoColorSpace;
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }

  const shared = {
    uTime: { value: 0 },
    uWind: { value: 0 },
    uSun: { value: new THREE.Vector3(-0.42, 0.62, 0.66).normalize() },
    uSunColor: { value: new THREE.Color() },
    uAmbient: { value: new THREE.Color() },
    uFog: { value: new THREE.Color() },
  };
  const material = (page: THREE.Texture, grid: number, fog: [number, number]) =>
    new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      side: THREE.DoubleSide,
      uniforms: {
        ...shared,
        uPage: { value: page },
        uGrid: { value: grid },
        uFogRange: { value: new THREE.Vector2(...fog) },
        uFlat: { value: 0 },
        uLamp: { value: 0 },
      },
    });

  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  const COUNT = small ? 64 : 130;
  const flockMaterial = material(atlas, 2, [13, 40]);
  const flock = new THREE.InstancedMesh(sheetGeometry(COUNT, 8, 10), flockMaterial, COUNT);
  const leadMaterial = material(leadTexture, 1, [50, 60]);
  const lead = new THREE.InstancedMesh(sheetGeometry(1, 28, 36), leadMaterial, 1);
  flock.frustumCulled = lead.frustumCulled = false;
  scene.add(flock, lead);

  // Repeatable randomness keeps the composition the same on every visit.
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const colors = flock.geometry.getAttribute("aColor") as THREE.InstancedBufferAttribute;
  const data = flock.geometry.getAttribute("aData") as THREE.InstancedBufferAttribute;
  const paper = new THREE.Color();
  const sheets = Array.from({ length: COUNT }, (_, i) => {
    paper.set(PAPERS[i % PAPERS.length]);
    colors.setXYZ(i, paper.r, paper.g, paper.b);
    data.setXYZW(i, random(), (random() - 0.5) * 1.1, Math.floor(random() * 4), random() * 6.28);
    return {
      at: (i + random() * 0.9) / COUNT,
      angle: random() * 6.283,
      radius: 0.25 + Math.sqrt(random()) * 1.05,
      spin: new THREE.Euler(random() * 6.28, random() * 6.28, random() * 6.28),
      rate: 0.12 + random() * 0.34,
      size: 0.72 + random() * 0.5,
      skew: (random() - 0.5) * 0.34,
      push: new THREE.Vector3(),
    };
  });

  const leadColors = lead.geometry.getAttribute("aColor") as THREE.InstancedBufferAttribute;
  (lead.geometry.getAttribute("aData") as THREE.InstancedBufferAttribute).setXYZW(0, 0.36, 0.2, 0, 1.4);
  const leadColor = new THREE.Color("#ffffff");
  let nextColor = "#ffffff";
  let flip = 1;

  // Where the stream runs, for a wide and for a tall window (mirrored in RTL).
  const wide = [
    [-15, -9.4, -30], [-7.5, -6.4, -17], [-2.2, -4, -7], [1.6, -2.7, -2.2], [5, -0.7, -2.6],
    [5.6, 1.5, -3.6], [5.4, 3.2, -3], [6.2, 5.4, 0.4],
  ];
  const tall = [
    [-8, -10, -30], [-3.4, -6.6, -15], [-1.5, -4.3, -5], [0.4, -3.5, -1.6], [2, -2.7, -2.4],
    [3.4, -1.5, -2], [5, 0.4, 0],
  ];
  let path = new THREE.CatmullRomCurve3(wide.map((p) => new THREE.Vector3(...p)));
  let samples: THREE.Vector3[] = [];
  let portrait = false;
  let roomy = false; // a tall window with tablet width
  let halfW = 5;
  let halfH = 3.15;

  const state = {
    rtl: false, night: false, leave: 0, bind: 0, wind: 0, active: true,
    px: 0, py: 0, tx: 0, ty: 0, leaveNow: 0, bindNow: 0, page: null as LeadPage | null,
  };

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const q2 = new THREE.Quaternion();
  const e = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const stackUp = new THREE.Vector3();
  const stackAt = new THREE.Vector3();
  const stackQ = new THREE.Quaternion();
  const zAxis = new THREE.Vector3(0, 0, 1);

  let flow = 0;
  let time = 3;
  let before = performance.now();
  let handle = 0;
  let disposed = false;

  function pose(delta: number) {
    const mirror = state.rtl ? -1 : 1;
    const ease = 1 - Math.exp(-delta * 5);
    state.px += (state.tx - state.px) * ease;
    state.py += (state.ty - state.py) * ease;
    state.leaveNow += (state.leave - state.leaveNow) * (still ? 1 : ease * 1.6);
    state.bindNow += (state.bind - state.bindNow) * (still ? 1 : ease);
    state.wind *= Math.exp(-delta * 1.5);
    flow += delta * (0.016 + state.wind * 0.07);
    time += delta * (1 + state.wind * 1.6);
    shared.uTime.value = time;
    shared.uWind.value = Math.min(1.6, state.wind);

    const scale = portrait ? 1.5 : 2.15;
    e.set(-1.02, 0, 0.42 * mirror);
    stackQ.setFromEuler(e);
    stackUp.copy(zAxis).applyQuaternion(stackQ);
    stackAt.set((portrait ? 0 : 2.35) * mirror, portrait ? -2.15 : -2.05, portrait ? -1.4 : 0);
    const gap = (portrait ? 1.5 : 2.5) / COUNT;
    const mouseX = state.px * halfW;
    const mouseY = state.py * halfH;

    for (let i = 0; i < COUNT; i++) {
      const sheet = sheets[i];
      const t = (sheet.at + flow) % 1;
      const f = t * (samples.length - 1);
      const k = Math.floor(f);
      p.copy(samples[k]).lerp(samples[Math.min(k + 1, samples.length - 1)], f - k);
      const around = sheet.angle + time * 0.11;
      const spread = sheet.radius * (portrait ? 0.7 : 1) * (0.7 + t * 0.7);
      p.x += Math.cos(around) * spread;
      p.y += Math.sin(around) * spread * 0.8 + state.leaveNow * 3.4;
      p.z += Math.sin(around * 1.3) * spread;
      p.x *= mirror;

      // Pages near the pointer are blown aside.
      const dx = p.x - mouseX;
      const dy = p.y - mouseY;
      const near = Math.max(0, 1 - Math.hypot(dx, dy) / 1.7);
      sheet.push.x += (dx * near * 1.3 - sheet.push.x) * ease;
      sheet.push.y += (dy * near * 1.3 - sheet.push.y) * ease;
      p.x += sheet.push.x;
      p.y += sheet.push.y;

      const turn = time * sheet.rate;
      e.set(sheet.spin.x + turn, sheet.spin.y + turn * 0.7, sheet.spin.z + turn * 0.3);
      q.setFromEuler(e);
      let size = sheet.size * (portrait ? 0.72 : 0.92) * smooth(t * 14) * smooth((1 - t) * 14);

      const bound = smooth(state.bindNow * 1.9 - (i / COUNT) * 0.9);
      if (bound > 0) {
        s.copy(stackAt).addScaledVector(stackUp, i * gap);
        s.y += Math.sin(bound * Math.PI) * 1.3;
        p.lerp(s, bound);
        q2.setFromAxisAngle(zAxis, sheet.skew);
        q2.premultiply(stackQ);
        q.slerp(q2, bound);
        size += (scale - size) * bound;
      }
      m.compose(p, q, s.setScalar(Math.max(size, 0.0001)));
      flock.setMatrixAt(i, m);
    }
    flock.instanceMatrix.needsUpdate = true;
    flockMaterial.uniforms.uFlat.value = smooth(state.bindNow * 1.5 - 0.3) * 0.985;

    // The lead page: faces the reader, leans to the pointer, flips to recolour.
    if (flip < 1) {
      flip = Math.min(1, flip + (still ? 1 : delta * 1.25));
      if (flip > 0.25) leadColor.set(nextColor);
    }
    leadColors.setXYZ(0, leadColor.r, leadColor.g, leadColor.b);
    leadColors.needsUpdate = true;
    const spun = flip < 0.5 ? 4 * flip ** 3 : 1 - (-2 * flip + 2) ** 3 / 2;
    const breathe = Math.sin(time * 0.8);
    p.set(
      (roomy ? 0.7 : portrait ? 0.28 : 2.75) * mirror + state.px * 0.12,
      (roomy ? -1.6 : portrait ? -2.62 : -1.15) + breathe * 0.05 + state.leaveNow * halfH * 2,
      (portrait ? 0.6 : 1.4) + state.leaveNow * 1.6,
    );
    e.set(-0.1 - state.py * 0.14 - state.leaveNow * 0.5, (-0.3 + state.px * 0.16) * mirror + spun * Math.PI * 2, (-0.13 + breathe * 0.012 - state.leaveNow * 0.4) * mirror);
    q.setFromEuler(e);
    let size = roomy ? 2.2 : portrait ? 1.72 : 2.3;
    const bound = smooth(state.bindNow * 1.9 - 0.9);
    if (state.bindNow > 0.01) {
      s.copy(stackAt).addScaledVector(stackUp, COUNT * gap + 0.05);
      s.y += (1 - bound) * 5.5;
      p.copy(s);
      q2.setFromAxisAngle(zAxis, (1 - bound) * 0.7);
      q2.premultiply(stackQ);
      q.copy(q2);
      size = scale;
    }
    m.compose(p, q, s.setScalar(size));
    lead.setMatrixAt(0, m);
    lead.instanceMatrix.needsUpdate = true;
    leadMaterial.uniforms.uFlat.value = bound * 0.95;
  }

  function render(delta: number) {
    pose(delta);
    renderer.render(scene, camera);
  }

  function loop(now: number) {
    handle = 0;
    if (disposed || !state.active) return;
    const delta = Math.min(0.05, (now - before) / 1000);
    before = now;
    render(still ? 0 : delta);
    if (!still) handle = requestAnimationFrame(loop);
  }

  function wake() {
    if (handle || disposed || !state.active) return;
    before = performance.now();
    handle = requestAnimationFrame(loop);
  }

  function light() {
    const { night } = state;
    shared.uSunColor.value.set(night ? "#5d76c8" : "#5c574a");
    shared.uAmbient.value.set(night ? "#4a5596" : "#c3c6c9");
    shared.uFog.value.set(night ? "#2a459f" : "#c4e6ff");
    leadMaterial.uniforms.uLamp.value = night ? 0.36 : 0.06;
    flockMaterial.uniforms.uLamp.value = night ? 0.1 : 0;
  }

  function resize() {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    portrait = camera.aspect < 0.95;
    roomy = portrait && width > 640;
    camera.updateProjectionMatrix();
    halfH = 10 * Math.tan((35 * Math.PI) / 360);
    halfW = halfH * camera.aspect;
    path = new THREE.CatmullRomCurve3((portrait ? tall : wide).map((v) => new THREE.Vector3(...v)));
    samples = path.getSpacedPoints(240);
    wake();
  }

  function paint() {
    if (!state.page) return;
    drawLead(leadCanvas, state.page);
    leadTexture.needsUpdate = true;
    wake();
  }

  drawAtlas(atlasCanvas);
  light();
  resize();

  // Redraw once the real faces have arrived.
  Promise.all([
    document.fonts.load('400 30px "Courier Prime"'),
    document.fonts.load('700 30px "Courier Prime"'),
    document.fonts.load('700 30px "Readex Pro Variable"', "سكربت"),
  ]).then(() => {
    if (disposed) return;
    drawAtlas(atlasCanvas);
    atlas.needsUpdate = true;
    paint();
  }, () => undefined);

  return {
    setLead(page) {
      state.page = page;
      paint();
    },
    setPaper(color) {
      if (color === nextColor) return;
      nextColor = color;
      flip = 0;
      state.wind = Math.min(1.6, state.wind + 0.5);
      wake();
    },
    setNight(night) {
      state.night = night;
      light();
      wake();
    },
    setRtl(rtl) {
      state.rtl = rtl;
      wake();
    },
    setLeave(value) {
      state.leave = value;
      if (still) wake();
    },
    setBind(value) {
      state.bind = value;
      if (still) wake();
    },
    gust(strength) {
      state.wind = Math.min(1.6, state.wind + strength);
    },
    point(x, y) {
      state.tx = x;
      state.ty = y;
    },
    setActive(active) {
      state.active = active;
      if (active) wake();
    },
    resize,
    dispose() {
      disposed = true;
      cancelAnimationFrame(handle);
      flock.geometry.dispose();
      lead.geometry.dispose();
      flockMaterial.dispose();
      leadMaterial.dispose();
      atlas.dispose();
      leadTexture.dispose();
      renderer.dispose();
    },
  };
}
