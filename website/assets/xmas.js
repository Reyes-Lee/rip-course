// 12 月首頁的聖誕裝飾（<html> 有 rip-xmas 才畫，見 overrides/main.html），都用 three.js 即時渲染：
// - 卡片頂端的燈串：兩股絞在一起的電線、C9 燈座與燈泡（玻璃反光＋中心較亮的自發光）、背後的光暈。
//   每顆燈泡是一個阻尼單擺，會被微風吹動；滑鼠劃過燈串時會把燈泡撥得晃起來。
// - 大標題 L 上的聖誕帽：絨布帽身（sheen）、殼層毛皮的帽緣與毛球；帽尾也是單擺，滑鼠經過標題會撥動它。
//   頁首 logo 也戴同一頂（只畫一格）。
import * as THREE from "./vendor/three/build/three.module.min.js";
import { RoomEnvironment } from "./vendor/three/examples/jsm/environments/RoomEnvironment.js";

const COLORS = [0xff2e88, 0xffa81a, 0x14b4ff, 0x22d466];   // 接近站上的粉紅、黃、青、萊姆，但飽和一點，亮起來才不會發白
const H = 120;              // 畫布高度（px）；燈串只占上面一段，下面留給光暈
const Y0 = 6;               // 電線兩端掛點的高度
const SAG = 30;             // 每段電線最低點下垂多少
const SCALE = 1.3;          // 燈座＋燈泡整體放大
const SPACING = 74;         // 燈泡間距
const OMEGA = 2 * Math.PI * 0.95, ZETA = 0.06;   // 單擺的自然頻率與阻尼比

// C9 燈泡與燈座的外形（半徑, 高度），往下為負
const BULB = [[3.9, 0], [5.6, -2.2], [7.5, -5.6], [8.3, -9.6], [8.0, -13.6], [6.9, -17.6], [5.0, -21.4], [2.7, -24.4], [0.9, -26.4], [0.01, -27]];
const CAP = [[0.01, 1], [3.3, 1], [4.1, 0.4], [4.4, -0.8], [4.4, -2], [4.8, -2.4], [4.8, -3.6], [4.4, -4], [4.4, -5.2], [4.8, -5.6], [4.8, -6.8], [4.4, -7.2], [4.6, -9], [4.2, -10.4]];

function lathe(profile, smooth) {
  let pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
  if (smooth) pts = new THREE.SplineCurve(pts).getPoints(40);
  return new THREE.LatheGeometry(pts, 40);
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.18, "rgba(255,255,255,.55)");
  grd.addColorStop(0.5, "rgba(255,255,255,.12)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// 自發光乘上「法線朝向鏡頭的程度」：燈泡中央最亮、邊緣顏色較深，像裡面有燈絲
function bulbMaterial(color) {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0x000000, emissive: color, emissiveIntensity: 1.0,
    roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.9,
  });
  m.onBeforeCompile = (s) => {
    s.uniforms.uGlow = { value: 1 };
    m.userData.shader = s;
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uGlow;")
      .replace("#include <emissivemap_fragment>",
        "#include <emissivemap_fragment>\n  float facing = clamp(dot(normal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);\n  totalEmissiveRadiance *= uGlow * mix(0.18, 0.95, pow(facing, 1.8));");
  };
  return m;
}

function mountLights(host) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = host.closest(".rip-hero") || host.parentElement;
  const canvas = document.createElement("canvas");
  host.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;     // 不做色調映射：燈泡中心保持飽和的顏色，不會被洗成白色

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.03).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(-0.4, 0.8, 1);
  scene.add(key, new THREE.AmbientLight(0xffffff, 0.25));
  const camera = new THREE.OrthographicCamera(0, 1, 0, -H, -200, 200);

  const bulbGeo = lathe(BULB, true), capGeo = lathe(CAP, false);
  const capMat = new THREE.MeshStandardMaterial({ color: 0x1d4a2e, roughness: 0.42, metalness: 0.05 });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x173a24, roughness: 0.5, metalness: 0.05 });
  const bulbMats = COLORS.map(bulbMaterial);
  const glowTex = glowTexture();
  const glowMats = COLORS.map((c) => new THREE.SpriteMaterial({
    map: glowTex, color: c, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.85,
  }));

  let root = null, bulbs = [], W = 0;

  function build() {
    W = Math.round(host.clientWidth);
    if (!W) return;
    renderer.setSize(W, H, false);
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    camera.right = W; camera.updateProjectionMatrix();
    if (root) { scene.remove(root); root.traverse((o) => { if (o.geometry && o.geometry !== bulbGeo && o.geometry !== capGeo) o.geometry.dispose(); }); }
    root = new THREE.Group();
    bulbs = [];
    const n = Math.max(2, Math.round(W / 380)), seg = W / n;
    let k = 0;
    for (let s = 0; s < n; s++) {
      const x0 = s * seg - (s === 0 ? 30 : 0), x1 = (s + 1) * seg + (s === n - 1 ? 30 : 0);
      const at = (u) => new THREE.Vector3(x0 + (x1 - x0) * u, -(Y0 + 4 * SAG * u * (1 - u)), 0);
      // 兩股電線繞著中心線絞在一起
      const N = 160;
      for (const phase of [0, Math.PI]) {
        const pts = [];
        for (let i = 0; i <= N; i++) {
          const u = i / N, p = at(u);
          const dx = x1 - x0, dy = -4 * SAG * (1 - 2 * u);
          const len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
          const th = (u * dx) / 4.2 + phase;
          p.x += nx * 1.25 * Math.cos(th); p.y += ny * 1.25 * Math.cos(th); p.z += 1.25 * Math.sin(th);
          pts.push(p);
        }
        root.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N * 2, 1.05, 6), wireMat));
      }
      const m = Math.max(3, Math.round((x1 - x0) / SPACING));
      for (let j = 0; j < m; j++) {
        const u = (j + 0.5) / m, p = at(u);
        const pivot = new THREE.Group();
        pivot.position.copy(p);
        const swing = new THREE.Group();
        pivot.add(swing);
        const cap = new THREE.Mesh(capGeo, capMat);
        const bulb = new THREE.Mesh(bulbGeo, bulbMats[k % 4]);
        bulb.position.y = -9.6;
        swing.scale.setScalar(SCALE);
        const glow = new THREE.Sprite(glowMats[k % 4].clone());
        glow.position.set(0, -22, -5);
        glow.scale.set(72, 72, 1);
        swing.add(glow, cap, bulb);
        swing.rotation.y = (k * 1.7) % (2 * Math.PI);   // 每顆轉一點，反光位置才不會一模一樣
        root.add(pivot);
        const slope = -4 * SAG * (1 - 2 * u) / (x1 - x0);
        bulbs.push({ pivot, swing, glow, k, mat: bulbMats[k % 4], color: COLORS[k % 4], rest: Math.atan(slope) * 0.35, phi: 0, dphi: 0, psi: 0, dpsi: 0,
          seed: k * 12.9898, flick: 1 });
        k++;
      }
    }
    scene.add(root);
  }

  // 滑鼠撥動：指標在燈串附近水平移動時，把附近的燈泡往移動方向推
  let px = null, py = null;
  function onMove(e) {
    const r = host.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (px !== null && y > -10 && y < 90) {
      const vx = x - px;
      for (const b of bulbs) {
        const d = Math.abs(b.pivot.position.x - x);
        if (d < 34) { b.dphi += -vx * 0.09 * (1 - d / 34); b.dpsi += (Math.random() - 0.5) * Math.abs(vx) * 0.04; }
      }
    }
    px = x; py = y;
  }
  function onLeave() { px = null; }
  hero.addEventListener("pointermove", onMove);
  hero.addEventListener("pointerleave", onLeave);

  // 截止前的警報模式（<html class="rip-alert">）：燈泡全部變紅，奇偶兩組像平交道警示燈一樣交替閃
  const ALARM = 0xff1a30;
  // 截止後的終場模式（rip-final）：全部換成暖金色，像頒獎台的燈一樣慢慢輪流亮
  const GOLD = 0xffb52e;
  let alarmWas = null, finalWas = null;
  let visible = true, raf = 0, last = performance.now(), t = 0;
  function step(dt) {
    t += dt;
    const cls = document.documentElement.classList;
    const alarm = cls.contains("rip-alert");
    const hz = cls.contains("rip-alert-max") ? 3.2 : cls.contains("rip-alert-hot") ? 2.2 : 1.4;
    const fin = !alarm && cls.contains("rip-final");
    if (alarm !== alarmWas || fin !== finalWas) {
      alarmWas = alarm; finalWas = fin;
      for (const b of bulbs) {
        const c = alarm ? ALARM : fin ? GOLD : b.color;
        b.mat.emissive.setHex(c);
        b.glow.material.color.setHex(c);
      }
    }
    for (const b of bulbs) {
      // 微風：幾個不同頻率的正弦疊起來，當成很小的外力
      const wind = 0.9 * Math.sin(t * 0.7 + b.seed) + 0.5 * Math.sin(t * 1.9 + b.seed * 0.37) + 0.35 * Math.sin(t * 0.31);
      const a = -OMEGA * OMEGA * Math.sin(b.phi) - 2 * ZETA * OMEGA * b.dphi + wind * 0.9;
      b.dphi += a * dt; b.phi += b.dphi * dt;
      const a2 = -OMEGA * OMEGA * 1.3 * b.psi - 2 * ZETA * OMEGA * b.dpsi + wind * 0.4;
      b.dpsi += a2 * dt; b.psi += b.dpsi * dt;
      b.swing.rotation.z = b.rest + b.phi;
      b.swing.rotation.x = b.psi;
      // 亮度：偶爾的細微閃動
      let f = 1 + 0.05 * Math.sin(t * 9 + b.seed) * Math.sin(t * 2.3 + b.seed * 2);
      if (alarm) {
        const s = 0.5 + 0.5 * Math.sin(t * 2 * Math.PI * hz + (b.k % 2 ? 0 : Math.PI));
        f = 0.08 + 1.05 * s * s * s;
      } else if (fin) {
        const s = 0.5 + 0.5 * Math.sin(t * 1.3 - b.k * 0.55);
        f = 0.7 + 0.45 * s * s;
      }
      b.glow.material.opacity = Math.min(1, 0.95 * f);
      if (b.mat.userData.shader) b.mat.userData.shader.uniforms.uGlow.value = alarm ? 0.25 + 0.95 * (f - 0.08) : fin ? 0.75 + 0.7 * (f - 0.7) : 1;
    }
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const sub = 4;
    for (let i = 0; i < sub; i++) step(dt / sub);
    renderer.render(scene, camera);
  }

  build();
  const ro = new ResizeObserver(() => { if (Math.round(host.clientWidth) !== W) { build(); if (reduce) renderer.render(scene, camera); } });
  ro.observe(host);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(host);
  step(0); renderer.render(scene, camera);          // 先畫一格，分頁在背景時也看得到
  if (!reduce) raf = requestAnimationFrame(frame);
  host.classList.add("is-ready");

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
    pmrem.dispose(); renderer.dispose();
    canvas.remove();
  };
}

// ---- 聖誕帽 ----
// 毛皮用「殼層」做：同一個形狀往外疊好幾層，每層用隨機雜訊貼圖 alphaTest 掉一部分，越外層剩越少，看起來就是一根根的毛
function furTexture() {
  const S = 256, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d"), img = g.createImageData(S, S);
  for (let i = 0; i < S * S; i++) {
    const v = Math.pow(Math.random(), 0.7) * 255;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = t.minFilter = THREE.NearestFilter;   // 不能用 mipmap：縮小時雜訊會被平均成一片灰，毛就不見了
  t.generateMipmaps = false;
  return t;
}
function furShells(makeGeo, layers, repeat, parent) {
  const tex = furTexture();
  tex.repeat.set(repeat[0], repeat[1]);
  const meshes = [];
  for (let k = 0; k < layers; k++) {
    const f = k / (layers - 1);
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x857b98).lerp(new THREE.Color(0xffffff), Math.pow(f, 0.45)),   // 毛根暗、毛尖亮
      roughness: 1, alphaMap: tex, alphaTest: k === 0 ? 0 : 0.05 + 0.9 * f,
    });
    const m = new THREE.Mesh(makeGeo(f), mat);
    parent.add(m); meshes.push(m);
  }
  return meshes;
}

function velvetGrain() {
  const S = 128, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d"), img = g.createImageData(S, S);
  for (let i = 0; i < S * S; i++) {
    const v = 110 + Math.random() * 60;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(6, 6);
  return t;
}

// 帽身：沿著一條平面曲線掃出來的管子，半徑從帽口往帽尖縮小。曲線在 xy 平面，所以法向量直接用 z 軸叉切線，不會扭
function makeSweep(nS, nR) {
  const geo = new THREE.BufferGeometry();
  const n = (nS + 1) * (nR + 1);
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const uv = new Float32Array(n * 2);
  for (let i = 0; i <= nS; i++) for (let j = 0; j <= nR; j++) { const k = i * (nR + 1) + j; uv[k * 2] = j / nR; uv[k * 2 + 1] = i / nS; }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const idx = [];
  for (let i = 0; i < nS; i++) for (let j = 0; j < nR; j++) {
    const a = i * (nR + 1) + j, b = a + nR + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  geo.setIndex(idx);
  return { geo, nS, nR };
}
const _T = new THREE.Vector3(), _N = new THREE.Vector3(), _Z = new THREE.Vector3(0, 0, 1);
function updateSweep(sw, curve, radius) {
  const pos = sw.geo.attributes.position.array, nor = sw.geo.attributes.normal.array;
  for (let i = 0; i <= sw.nS; i++) {
    const t = i / sw.nS, P = curve.getPointAt(t), r = radius(t);
    curve.getTangentAt(t, _T);
    _N.crossVectors(_Z, _T).normalize();
    for (let j = 0; j <= sw.nR; j++) {
      const v = (j / sw.nR) * Math.PI * 2, cv = Math.cos(v), sv = Math.sin(v);
      const nx = _N.x * cv, ny = _N.y * cv, nz = sv;
      const k = (i * (sw.nR + 1) + j) * 3;
      pos[k] = P.x + nx * r; pos[k + 1] = P.y + ny * r; pos[k + 2] = P.z + nz * r;
      nor[k] = nx; nor[k + 1] = ny; nor[k + 2] = nz;
    }
  }
  sw.geo.attributes.position.needsUpdate = true;
  sw.geo.attributes.normal.needsUpdate = true;
}

// still：只畫一格（頁首 logo 用），不跑動畫也不接滑鼠
function mountHat(on, still = false) {
  const reduce = still || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box = document.createElement("span");
  box.className = "rip-hat3d";
  box.setAttribute("aria-hidden", "true");
  const canvas = document.createElement("canvas");
  box.appendChild(canvas);
  on.appendChild(box);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); }
  catch { box.remove(); return () => {}; }            // 沒有 WebGL：保留 SVG 版的帽子
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 1.8);
  key.position.set(-1.5, 2.5, 3);
  const rim = new THREE.DirectionalLight(0xff4fa0, 1.3);        // 粉紅輪廓光，跟站上的配色呼應，也讓絨布的 sheen 亮起來
  rim.position.set(2.5, 1.2, -2);
  scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.35));
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
  camera.position.set(0.3, 1.5, 9.2);
  camera.lookAt(0.42, 0.68, 0);

  const hat = new THREE.Group();
  hat.rotation.z = -0.2;                                           // 往右歪一點戴
  scene.add(hat);

  const velvet = new THREE.MeshPhysicalMaterial({
    color: 0x7d0a1e, roughness: 0.9, sheen: 0.55, sheenRoughness: 0.3, sheenColor: new THREE.Color(0xff2d4a),
    envMapIntensity: 0.45, side: THREE.DoubleSide,
    bumpMap: velvetGrain(), bumpScale: 0.6,                       // 細細的絨毛顆粒，表面才不會像塑膠
  });
  const sw = makeSweep(90, 36);
  const body = new THREE.Mesh(sw.geo, velvet);
  body.frustumCulled = false;
  hat.add(body);

  // 帽緣：環面毛皮
  furShells((f) => new THREE.TorusGeometry(1.0, 0.2 + f * 0.17, 32, 160).rotateX(Math.PI / 2), 28, [220, 36], hat);
  // 毛球：球面毛皮，位置每一幀跟著帽尖走
  const pom = new THREE.Group();
  furShells((f) => new THREE.SphereGeometry(0.15 + f * 0.13, 40, 28), 28, [70, 36], pom);
  hat.add(pom);

  const BASE = [new THREE.Vector3(0, 0.02, 0), new THREE.Vector3(0.06, 0.62, 0), new THREE.Vector3(0.28, 1.18, 0)];
  const TIP = [new THREE.Vector3(0.62, 1.44, 0), new THREE.Vector3(1.0, 1.3, 0), new THREE.Vector3(1.2, 0.96, 0)];
  const radius = (t) => {
    const r = 0.96 * Math.pow(1 - t, 1.15) + 0.07;
    return r * (1 + 0.025 * Math.sin(t * 17) * (1 - t));      // 一點點不平整，像布料的皺
  };
  const tmp = new THREE.Vector3();
  let phi = 0, dphi = 0, t = 0;
  function pose() {
    const pivot = BASE[2], pts = BASE.slice();
    for (const p of TIP) {
      tmp.copy(p).sub(pivot).applyAxisAngle(_Z, phi).add(pivot);
      pts.push(tmp.clone());
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    updateSweep(sw, curve, radius);
    const end = curve.getPointAt(1), dir = curve.getTangentAt(1);
    pom.position.copy(end).addScaledVector(dir, 0.16);
  }

  let W = 0;
  function resize() {
    const w = Math.round(box.clientWidth);
    if (!w || w === W) return;
    W = w;
    renderer.setSize(w, w, false);
    pose(); renderer.render(scene, camera);
  }
  const ro = new ResizeObserver(resize);
  ro.observe(box);

  // 滑鼠劃過大標題時撥一下帽尾
  const title = still ? document.createElement("span") : on.closest("h1") || on;
  let lx = null;
  function onMove(e) { if (lx !== null) dphi += (e.clientX - lx) * -0.012; lx = e.clientX; }
  function onLeave() { lx = null; }
  title.addEventListener("pointermove", onMove);
  title.addEventListener("pointerleave", onLeave);

  const W0 = 2 * Math.PI * 0.8, Z0 = 0.08;
  let raf = 0, last = performance.now(), visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(box);
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000) / 4;
    last = now;
    for (let i = 0; i < 4; i++) {
      t += dt;
      const wind = 0.6 * Math.sin(t * 0.9) + 0.3 * Math.sin(t * 2.3 + 1);
      dphi += (-W0 * W0 * Math.sin(phi) - 2 * Z0 * W0 * dphi + wind) * dt;
      phi += dphi * dt;
    }
    pose();
    renderer.render(scene, camera);
  }
  resize();
  on.classList.add("is-3d");
  if (!reduce) raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    title.removeEventListener("pointermove", onMove);
    title.removeEventListener("pointerleave", onLeave);
    pmrem.dispose(); renderer.dispose();
    box.remove(); on.classList.remove("is-3d");
  };
}

// Material 的 instant navigation 換頁時不會重新載入腳本，所以每次換頁檢查一次。
let disposers = [];
function init() {
  disposers.forEach((d) => d());
  disposers = [];
  if (!document.documentElement.classList.contains("rip-xmas")) return;
  const lights = document.querySelector(".rip-lights");
  if (lights) disposers.push(mountLights(lights));
  const on = document.querySelector(".rip-hat-on");
  if (on) disposers.push(mountHat(on));
  const logo = document.querySelector(".md-header__button.md-logo");
  if (logo) disposers.push(mountHat(logo, true));
}
if (window.document$) window.document$.subscribe(init); else init();
