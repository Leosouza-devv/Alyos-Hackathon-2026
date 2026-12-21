/*! The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Os botões são os mesmos dos módulos qr.js e simulador.js.
// A cena só controla a apresentação, sem interceptar cliques ou consultar a rede.
const area = document.getElementById("cenarios");
const reduce = matchMedia("(prefers-reduced-motion:reduce)");
const layer = area.querySelector(".layer");
const cards = [...layer.querySelectorAll(".cartao-cena")];
const cores = cards.map((card) =>
  new T.Color(getComputedStyle(card).getPropertyValue("--c").trim()),
);
const laterais = cards.map(card => card.matches("#comprovante"));
let active = -1,
  aimX = 0,
  aimY = 0,
  dirty = true;
function focus(i) {
  active = i;
  dirty = true;
  cards.forEach((b, j) => b.classList.toggle("active", j === i));
  if (i >= 0) {
    const r = cards[i].getBoundingClientRect();
    mirar(r.left + r.width / 2, r.top + r.height / 2);
  }
}

cards.forEach((b, i) => {
  b.onpointerenter = () => {
    focus(i);
    track();
  };
  b.onfocus = () => {
    focus(i);
    if (!b.matches(":focus-visible")) track();
  };
  b.onpointerleave = b.onblur = () => {
    if (active === i) focus(-1);
  };
});
let cursor, atualizarMira = false;
function track() {
  atualizarMira = Boolean(cursor);
  dirty = true;
}
function mirar(x, y) {
  const r = layer.getBoundingClientRect(),
    mobile = r.width <= 850;
  const dx = x - r.left - r.width * (mobile ? 0.5 : 0.65),
    dy = y - r.top - r.height * (mobile ? 0.46 : 0.238);
  aimX = Math.atan2(dx, Math.max(r.height * 0.42, r.width * 0.18)) * 0.71;
  aimY = Math.atan2(dy, r.height * 0.47) * 0.82;
  dirty = true;
}
function follow(e) {
  cursor = { x: e.clientX, y: e.clientY };
  track();
}
window.addEventListener("pointermove", follow, {
  passive: true,
  capture: true,
});
window.addEventListener("pointerdown", follow, {
  passive: true,
  capture: true,
});
window.addEventListener("scroll", track, { passive: true });
window.addEventListener("resize", track);
function rest() {
  cursor = null;
  atualizarMira = false;
  focus(-1);
  aimX = aimY = 0;
  dirty = true;
}
document.documentElement.addEventListener("pointerleave", rest);
window.addEventListener("blur", rest);
function scene3D() {
  let seed = 31273;
  const rand = () =>
      (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296,
    pick = (a) => a[Math.floor(rand() * a.length)];
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: false,
    powerPreference: "high-performance",
  });
  renderer.domElement.setAttribute("aria-hidden", "true");
  const canvas = renderer.domElement;
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    fundo.hidden = canvas.hidden = true;
    area.classList.remove("com-webgl");
  });

  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(39, 1, 0.1, 180);
  scene.fog = new T.FogExp2(0x55617d, 0.015);
  const vec = (...p) => new T.Vector3(...p);
  function group(parent, x = 0, y = 0, z = 0) {
    let o = new T.Group();
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  const mats = new Map();
  function mat(c) {
    if (c.isMaterial) return c;
    if (!mats.has(c))
      mats.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.76 }));
    return mats.get(c);
  }
  function mesh(g, c, p, x, y, z) {
    let o = new T.Mesh(g, mat(c));
    p.add(o);
    o.position.set(x, y, z);
    return o;
  }
  const sphere = new T.SphereGeometry(1, 12, 9),
    cube = new T.BoxGeometry();
  function ball(p, c, x, y, z, w, h, d) {
    let o = mesh(sphere, c, p, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  function box(p, c, x, y, z, w, h, d, r = 0) {
    if (r) return mesh(new RoundedBoxGeometry(w, h, d, 1, r), c, p, x, y, z);
    let o = mesh(cube, c, p, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  function pipe(p, c, r, ...pts) {
    return mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((a) => vec(...a))),
        pts.length * 3,
        r,
        6,
        false,
      ),
      c,
      p,
      0,
      0,
      0,
    );
  }
  function lamp(c, int, x, y, z) {
    let l = new T.DirectionalLight(c, int);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }
  scene.add(new T.HemisphereLight(0xd5e7ff, 0x99819a, 1.45));
  lamp(0xffbb78, 3.6, -6, 4, -6);
  lamp(0x8dcbff, 2.4, 4, 5, -2);
  const glow = new T.PointLight(0xffbb74, 0, 6);
  scene.add(glow);
  function tex(fn, w = 128, h = w) {
    let c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    fn(c.getContext("2d"), w, h);
    let t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  }
  const city = new T.Scene();
  city.fog = scene.fog;
  for (const l of scene.children.filter((o) => o.isLight && !o.isPointLight))
    city.add(l.clone());
  const sky = tex(
    (g, w, h) => {
      let grad = g.createLinearGradient(0, 0, 0, h);
      [
        "#09162e",
        "#223c60",
        "#587097",
        "#df9d81",
        "#f6b985",
        "#61647e",
      ].forEach((c, i) =>
        grad.addColorStop([0, 0.26, 0.44, 0.56, 0.61, 1][i], c),
      );
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1200; i++) {
        g.fillStyle = "rgba(255,255,235," + rand() * 0.8 + ")";
        g.fillRect(rand() * w, rand() * h * 0.5, rand() * 2, 1.5);
      }
      for (let j = 0; j < 75; j++) {
        let x = rand() * w,
          y = h * (0.28 + rand() * 0.27);
        g.fillStyle = "rgba(37,47,78,.09)";
        for (let k = 0; k < 8; k++) {
          g.beginPath();
          g.ellipse(
            x + rand() * 120,
            y + rand() * 13,
            rand() * 110,
            rand() * 14,
            0,
            0,
            7,
          );
          g.fill();
        }
      }
    },
    2048,
    1024,
  );
  mesh(
    new T.PlaneGeometry(310, 130),
    new T.MeshBasicMaterial({ map: sky, fog: false }),
    city,
    0,
    12,
    -112,
  );
  const blocks = [],
    lights = [],
    dots = [];
  const rect = (a, c, x, y, z, w, h, d) => a.push([c, x, y, z, w, h, d]);
  const B = (...v) => rect(blocks, ...v),
    L = (...v) => rect(lights, ...v);
  const glowTex = tex((g, w) => {
    let a = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    a.addColorStop(0, "#fff");
    a.addColorStop(0.13, "#ffffff77");
    a.addColorStop(0.4, "#ffffff18");
    a.addColorStop(1, "#ffffff00");
    g.fillStyle = a;
    g.fillRect(0, 0, w, w);
  });
  const warm = [0xffd18a, 0xffa650, 0xffe6b8, 0xff923e, 0x95c9f9];
  function beacon(x, y, z, c, size) {
    rect(dots, c, x, y, z, size, size, 1);
  }
  for (let row = 0; row < 8; row++)
    for (let j = -11; j <= 8; j++) {
      let x = (j + 0.5) * 6.5 + (rand() - 0.5) * 1.5,
        z = -9 - row * 7.8 - rand() * 1.7,
        w = 4.1 + rand() * 1.6,
        d = 4.6 + rand(),
        top = -4 + rand() * 7 + row * 0.6 + Math.abs(x) * 0.13;
      if (row < 3 && Math.abs(x) < 6) top = -4 - row * 0.8;
      if (row > 3 && rand() > 0.8) top += rand() * 10;
      top = top * 0.74 - 1.35;
      let c = pick([0x171e2b, 0x292e39, 0x32374b, 0x1e2a3a, 0x252234]),
        face = z + d / 2;
      B(c, x, top / 2 - 6, z, w, top + 12, d);
      B(0x151a28, x, top + 0.2, z, 1.6, 0.48, 2);
      if (rand() > 0.64) {
        B(c, x, top + 1, z, 0.06, 2, 0.06);
        L(0xff6344, x, top + 2, z, 0.12, 0.12, 0.12);
        beacon(x, top + 2, z, 0xff4634, 0.95);
      }
      for (let f = top - 0.55; f > -9; f -= 1.13) {
        if (row < 3) {
          B(0x252938, x, f - 0.45, z, w + 0.26, 0.12, d + 0.32);
          B(0x121721, x, f - 0.12, face + 0.12, w, 0.055, 0.055);
        }
        for (let i = 0; i < 5; i++) {
          let xx = x + ((i - 2) * w) / 5.3,
            lit = rand() < 0.36;
          if (lit || row < 2) {
            let col = lit ? pick(warm) : 0x101b29;
            (lit ? L : B)(col, xx, f, face, 0.55, 0.57, 0.045);
            if (lit && rand() < 0.43) beacon(xx, f, face + 0.14, col, 1.85);
          }
          if (rand() < 0.23)
            L(
              pick(warm),
              x - (Math.sign(x) * w) / 2,
              f,
              z + (i - 2) * 0.84,
              0.04,
              0.55,
              0.52,
            );
        }
      }
    }
  B(0x141a26, 0, -8.15, -16, 130, 0.1, 65);
  for (let j = -6; j < 7; j++) {
    let x = j * 6.5;
    B(0x394456, x, -8, -30, 2, 0.06, 65);
    for (let k = 0; k < 36; k++) {
      let z = -k * 1.6;
      let c = pick(warm);
      L(c, x + 0.84, -7.19, z, 0.13, 0.09, 0.12);
      beacon(x + 0.84, -7.19, z, c, 2);
      if (rand() < 0.6)
        L(pick([0xff5533, 0xffeeaa]), x + 0.32, -7.9, z, 0.13, 0.08, 0.31);
    }
  }
  function batch(g, m, arr) {
    let o = new T.InstancedMesh(g, m, arr.length),
      tmp = new T.Object3D();
    arr.forEach(([c, x, y, z, w, h, d], i) => {
      tmp.position.set(x, y, z);
      tmp.scale.set(w, h, d);
      tmp.updateMatrix();
      o.setMatrixAt(i, tmp.matrix);
      o.setColorAt(i, new T.Color(c));
    });
    city.add(o);
  }
  batch(cube, new T.MeshLambertMaterial(), blocks);
  batch(cube, new T.MeshBasicMaterial(), lights);
  batch(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      transparent: true,
      map: glowTex,
      blending: T.AdditiveBlending,
      depthWrite: false,
      opacity: 0.72,
    }),
    dots,
  );
  for (let i = -9; i <= 9; i++)
    for (let k = 0; k < 4; k++)
      box(
        city,
        pick([0x303749, 0x373949, 0x343c50]),
        i * 1.7,
        -0.15,
        k * 1.6 - 0.22,
        1.692,
        0.28,
        1.592,
      );
  for (let s of [-1, 1]) {
    box(city, 0x222b3a, s * 6.25, 0.19, -1, 8.6, 0.39, 0.37);
    box(city, 0x576073, s * 6.25, 0.4, -1, 8.6, 0.06, 0.44);
    box(city, 0x232a38, s * 6.25, 0.93, -1, 8.6, 0.055, 0.06);
    for (let i = 0; i < 9; i++)
      box(city, 0x232a38, s * (2 + i * 1.1), 0.65, -1, 0.055, 0.56, 0.06);
  }
  const shadow = mesh(
    new T.PlaneGeometry(4, 3),
    new T.MeshBasicMaterial({
      map: glowTex,
      color: 0x000000,
      transparent: true,
      opacity: 0.98,
      depthWrite: false,
    }),
    city,
    0,
    0.008,
    0.15,
  );
  shadow.rotation.x = -Math.PI / 2;
  const body = group(scene),
    upper = group(body, 0, 1.63, 0),
    head = group(upper, 0, 1.585, -0.035);
  const cloth = (color, roughness = 0.78, metalness = 0.03) =>
    new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      side: T.DoubleSide,
    });
  const coat = cloth(0x101116),
    rib = cloth(0x08090e, 0.48),
    trim = cloth(0xd49a51, 0.32, 0.48),
    pants = cloth(0x191b25),
    skin = 0xbd7750,
    leather = cloth(0x171820, 0.37, 0.16),
    satin = cloth(0x22242c, 0.49),
    thread = cloth(0x484954),
    felt = cloth(0x090a0e, 0.94),
    welt = cloth(0x383439);
  const segmentos = 48;
  function lathe(p, m, steps, fn) {
    const vs = [],
      idx = [];
    for (let j = 0; j <= steps; j++)
      for (let i = 0; i < segmentos; i++) {
        const t = (i * Math.PI * 2) / segmentos;
        vs.push(...fn(t, j / steps, j));
        if (j) {
          const a = (j - 1) * segmentos + i,
            b = (j - 1) * segmentos + ((i + 1) % segmentos);
          idx.push(a, b, a + segmentos, b, b + segmentos, a + segmentos);
        }
      }
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(vs, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return mesh(g, m, p, 0, 0, 0);
  }
  function panel(p, m, points, thick = 0.017) {
    const outline = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
    const g = new T.ExtrudeGeometry(outline, {
      depth: thick,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 2,
    });
    return mesh(g, m, p, 0, 0, 0);
  }
  const fleece = cloth(0x1b1b1b, 0.96, 0),
    knit = cloth(0x0c0c0c, 0.97, 0),
    seam = cloth(0x202020, 0.73, 0),
    twill = cloth(0x23252c, 0.87, 0),
    zip = cloth(0x111111, 0.33, 0.22);
  const grain = tex((g, n) => {
    g.fillStyle = "#ddd";
    g.fillRect(0, 0, n, n);
    for (let y = 0; y < n; y += 5)
      for (let x = 0; x < n; x += 4) {
        const v = 110 + rand() * 95;
        g.strokeStyle = "rgb(" + v + "," + v + "," + v + ")";
        g.lineWidth = 1.3;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + 2, y + 4);
        g.lineTo(x + 4, y);
        g.stroke();
      }
  }, 256);
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.repeat.set(3, 1.5);
  fleece.map = grain;
  for (const fabric of [fleece, knit, felt, pants]) {
    fabric.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
   float facing=clamp(dot(normalize(vViewPosition),normal),0.0,1.0);
   vec3 edge=mix(vec3(.265,.125,.049),vec3(.072,.155,.253),smoothstep(-.75,.75,normal.x));
   outgoingLight+=edge*(.57*pow(1.-facing,5.)+.16*pow(1.-facing,1.95))*(.76+.38*normal.y);
   #include <opaque_fragment>`,
      );
    };
  }
  function garment(
    parent,
    material,
    keys,
    depth,
    fold = (a, t, y) => 0,
    ribs = 0,
  ) {
    const curve = new T.CatmullRomCurve3(keys.map(([y, r]) => vec(r, y, 0)));
    const part = lathe(parent, material, keys.length * 3, (a, t) => {
      const v = curve.getPoint(t),
        rr = v.x + fold(a, t, v.y) + (ribs ? 0.004 * Math.sin(ribs * a) : 0);
      return [rr * Math.sin(a), v.y, depth * rr * Math.cos(a)];
    });
    const g = part.geometry,
      uv = [];
    for (let k = 0; k < g.attributes.position.count; k++)
      uv.push((k % segmentos) / segmentos, Math.floor(k / segmentos) / (keys.length * 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    return part;
  }
  for (let s of [-1, 1]) {
    const foot = group(body, s * 0.318, 0, s * 0.114);
    foot.rotation.y = -s * 0.283;
    const contact = mesh(
      new T.PlaneGeometry(1.27, 1.64),
      new T.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.94,
        map: glowTex,
        depthWrite: false,
      }),
      foot,
      0,
      0.002,
      -0.084,
    );
    contact.rotation.x = -Math.PI / 2;
    box(foot, rib, 0, 0.072, -0.09, 0.415, 0.132, 0.731, 0.054);
    box(foot, welt, 0, 0.126, -0.09, 0.408, 0.044, 0.715, 0.021);
    box(foot, leather, 0, 0.213, -0.101, 0.391, 0.193, 0.673, 0.092);
    box(foot, coat, 0, 0.31, 0.014, 0.367, 0.35, 0.41, 0.09);
    for (let k = 0; k < 3; k++) {
      box(
        foot,
        thread,
        0,
        0.296 + 0.041 * k,
        -0.238 + k * 0.016,
        0.212,
        0.015,
        0.025,
        0.006,
      );
      for (let sign of [-1, 1])
        ball(
          foot,
          thread,
          sign * 0.105,
          0.296 + 0.041 * k,
          -0.238 + k * 0.016,
          0.015,
          0.014,
          0.013,
        );
    }
    let leg = group(body, s * 0.251, 0.96, s * 0.075);
    leg.rotation.z = s * 0.091;
    garment(
      leg,
      pants,
      [
        [-0.59, 0.16],
        [-0.5, 0.189],
        [-0.43, 0.201],
        [-0.385, 0.182],
        [-0.335, 0.207],
        [-0.25, 0.19],
        [-0.12, 0.216],
        [-0.03, 0.203],
        [0.035, 0.227],
        [0.19, 0.233],
        [0.49, 0.247],
        [0.69, 0.224],
      ],
      1.08,
      (a, t, y) => 0.009 * Math.sin(4 * a + 16 * y) * Math.cos(20 * y),
    );
    garment(
      leg,
      knit,
      [
        [-0.625, 0.17],
        [-0.599, 0.185],
        [-0.49, 0.181],
        [-0.47, 0.155],
      ],
      1,
      undefined,
      30,
    );
    const cargo = group(leg, s * 0.169, 0.255, -0.146);
    cargo.rotation.y = -s * 0.769;
    box(cargo, twill, 0, 0, 0, 0.294, 0.323, 0.098, 0.035);
    box(cargo, pants, 0, 0.099, -0.047, 0.301, 0.106, 0.065, 0.02);
    box(cargo, leather, 0, 0.048, -0.084, 0.065, 0.134, 0.022, 0.01);
    box(cargo, leather, 0, 0.021, -0.097, 0.043, 0.035, 0.01, 0.003);
    for (let j = 0; j < 3; j++)
      box(
        foot,
        0x191a1d,
        0,
        0.058,
        -0.34 + j * 0.14,
        0.42,
        0.052,
        0.081,
        0.012,
      );
    box(foot, 0x484442, 0, 0.114, -0.086, 0.414, 0.042, 0.721, 0.019);
  }
  box(body, pants, 0, 1.57, 0, 0.87, 0.49, 0.5, 0.18);
  const front = group(upper);
  front.rotation.y = Math.PI;
  const chest = group(front);
  const cuts = [
    [-0.105, 0.486],
    [-0.07, 0.548],
    [0.016, 0.603],
    [0.102, 0.606],
    [0.206, 0.592],
    [0.44, 0.574],
    [0.654, 0.603],
    [0.815, 0.624],
    [0.94, 0.581],
    [1.03, 0.478],
    [1.104, 0.284],
    [1.117, 0.14],
  ];
  function crease(y, mid, r) {
    return Math.exp(-(((y - mid) / r) ** 2));
  }
  function folds(a, t, y) {
    const x = Math.sin(a),
      side = Math.abs(x);
    const hem =
      (0.014 * Math.cos(17 * a + 2 * y) + 0.009 * Math.sin(31 * a - 6 * y)) *
      crease(y, 0.015, 0.17);
    const roll =
      0.024 * crease(y, 0.074 + x * 0.061, 0.047) -
      0.02 * crease(y, 0.125 + x * 0.061, 0.032);
    const pull =
      side *
      (0.023 * crease(y, 0.92 - side * 0.54, 0.063) -
        0.019 * crease(y, 0.875 - side * 0.54, 0.046) +
        0.011 * Math.sin(18 * a + 4 * y));
    return (
      hem +
      roll +
      pull * crease(y, 0.5, 0.36) +
      0.01 * Math.cos(9 * a + 2 * y) * crease(y, 0.31, 0.3)
    );
  }
  garment(chest, fleece, cuts, 0.72, folds);
  garment(
    chest,
    knit,
    [
      [-0.189, 0.478],
      [-0.157, 0.523],
      [-0.091, 0.529],
      [-0.046, 0.516],
    ],
    0.751,
    undefined,
    32,
  );
  garment(
    chest,
    knit,
    [
      [1, 0.318],
      [1.076, 0.365],
      [1.164, 0.324],
      [1.2, 0.31],
      [1.22, 0.193],
    ],
    0.984,
    undefined,
    32,
  );
  const ziptrack = [
    [0, 0.537, 0.442],
    [0, 0.764, 0.451],
    [0, 0.91, 0.438],
    [0, 0.987, 0.398],
    [0, 1.06, 0.366],
    [0, 1.138, 0.352],
  ];
  pipe(chest, knit, 0.034, ...ziptrack);
  pipe(chest, zip, 0.012, ...ziptrack.map(([x, y, z]) => [x, y, z + 0.032]));
  for (let i = 0; i < 2; i++) {
    let side = i ? 1 : -1;
    pipe(
      chest,
      seam,
      0.006,
      ...ziptrack.map(([x, y, z]) => [side * 0.033, y, z + 0.014]),
    );
    const path = [
      [0.223, 1.096, 0.273],
      [0.342, 0.984, 0.304],
      [0.399, 0.87, 0.334],
      [0.448, 0.694, 0.306],
      [0.501, 0.55, 0.228],
    ];
    pipe(chest, knit, 0.012, ...path.map(([x, y, z]) => [x * side, y, z]));
    pipe(
      chest,
      seam,
      0.006,
      ...path.map(([x, y, z]) => [(x - 0.018) * side, y, z + 0.01]),
    );
  }
  box(chest, zip, 0, 0.956, 0.464, 0.058, 0.066, 0.035, 0.009);
  box(chest, zip, 0.009, 0.883, 0.483, 0.043, 0.116, 0.019, 0.009).rotation.z =
    0.14;

  function pocketSurface(x, t) {
    const w = 0.408 - 0.172 * t;
    return [
      x * w,
      0.113 + t * 0.307 - 0.022 * (1 - x * x),
      0.459 + 0.022 * Math.sin(t * Math.PI) - (0.109 - 0.079 * t) * x * x,
    ];
  }
  const pts = [],
    ix = [],
    uvp = [];
  for (let j = 0; j <= 20; j++)
    for (let i = 0; i <= 40; i++) {
      const u = i / 40,
        v = j / 20;
      pts.push(...pocketSurface(2 * u - 1, v));
      uvp.push(u, v);
      const p = j * 41 + i;
      if (i && j) ix.push(p - 42, p - 41, p, p - 42, p, p - 1);
    }
  const pg = new T.BufferGeometry();
  pg.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  pg.setAttribute("uv", new T.Float32BufferAttribute(uvp, 2));
  pg.setIndex(ix);
  pg.computeVertexNormals();
  mesh(pg, fleece, chest, 0, 0, 0);
  for (let s of [-1, 1]) {
    const edge = Array.from({ length: 10 }, (_, k) => pocketSurface(s, k / 9));
    pipe(chest, knit, 0.023, ...edge);
    pipe(
      chest,
      seam,
      0.005,
      ...edge.map(([x, y, z]) => [x - s * 0.014, y, z + 0.023]),
    );
  }
  for (const y of [0, 1])
    pipe(
      chest,
      knit,
      0.007,
      ...Array.from({ length: 25 }, (_, k) => pocketSurface(k / 12 - 1, y)),
    );
  const arms = [];
  for (let s of [-1, 1]) {
    const arm = group(upper, s * 0.548, 0.912, 0);
    const elbow = group(arm, 0, -0.52, 0),
      hand = group(elbow, 0, -0.5, 0);
    const sleeve = garment(
      arm,
      fleece,
      [
        [-0.916, 0.13],
        [-0.861, 0.181],
        [-0.807, 0.209],
        [-0.743, 0.192],
        [-0.68, 0.206],
        [-0.587, 0.184],
        [-0.511, 0.193],
        [-0.44, 0.213],
        [-0.375, 0.216],
        [-0.221, 0.237],
        [-0.057, 0.24],
        [0.046, 0.202],
        [0.104, 0.134],
        [0.129, 0.002],
      ],
      1.06,
      (a, t, y) =>
        0.012 * Math.sin(6 * a + 7 * y) * Math.sin(t * 3) +
        0.014 * Math.cos(35 * y + 2.4 * Math.cos(a)) * crease(y, -0.695, 0.247),
    );
    const basePos = sleeve.geometry.attributes.position.array.slice();
    const temp = vec(0, 0, 0);
    function drape() {
      const pos = sleeve.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = basePos[i * 3 + 1];
        if (y > -0.31) continue;
        const weight = T.MathUtils.smoothstep(-y, 0.31, 0.732);
        temp.fromArray(basePos, i * 3);
        temp.y += 0.52;
        temp.applyQuaternion(elbow.quaternion);
        temp.y -= 0.52;
        pos.setXYZ(
          i,
          T.MathUtils.lerp(basePos[i * 3], temp.x, weight),
          T.MathUtils.lerp(y, temp.y, weight),
          T.MathUtils.lerp(basePos[i * 3 + 2], temp.z, weight),
        );
      }
      pos.needsUpdate = true;
      sleeve.geometry.computeVertexNormals();
    }
    garment(
      elbow,
      knit,
      [
        [-0.505, 0.124],
        [-0.491, 0.146],
        [-0.386, 0.159],
        [-0.336, 0.148],
      ],
      1,
      undefined,
      32,
    );
    box(hand, skin, 0, -0.105, 0, 0.238, 0.26, 0.183, 0.085);
    const finger = group(hand, s * 0.085, -0.178, -0.012);
    const joint = group(finger, 0, -0.147, 0);
    function digit(parent, r, len) {
      mesh(
        new T.CapsuleGeometry(r, len - 2 * r, 3, 8),
        skin,
        parent,
        0,
        -len / 2,
        0,
      );
    }
    digit(finger, 0.043, 0.19);
    digit(joint, 0.038, 0.169);
    for (let j = 0; j < 3; j++) {
      const f = group(hand, s * (0.017 - 0.068 * j), -0.173, -0.015);
      f.rotation.x = 0.42;
      digit(f, 0.039, 0.152 - 0.012 * j);
      const tip = group(f, 0, -0.115 + 0.013 * j, 0);
      tip.rotation.x = 1.51;
      digit(tip, 0.036, 0.125);
    }
    const thumb = group(hand, s * 0.102, -0.073, -0.035);
    thumb.rotation.x = 0.68;
    thumb.rotation.z = s * 0.43;
    digit(thumb, 0.053, 0.156);
    const end = group(thumb, 0, -0.1, 0);
    digit(end, 0.048, 0.122);
    arms.push({
      sleeve,
      drape,
      arm,
      elbow,
      hand,
      finger,
      joint,
      thumb,
      end,
      s,
      lift: 0,
      shoulder: 0.157,
      flex: 0,
    });
    box(hand, leather, 0, -0.102, 0, 0.247, 0.187, 0.192, 0.076);
    box(hand, rib, 0, -0.039, -0.003, 0.263, 0.058, 0.201, 0.027);
    for (let j = -1; j <= 1; j++)
      ball(hand, satin, j * 0.063, -0.143, 0.076, 0.032, 0.044, 0.021);
  }
  ball(upper, rib, 0, 1.22, 0, 0.22, 0.26, 0.23);
  body.rotation.y = Math.PI;
  const face = group(head, 0, 0.116, 0);
  face.scale.setScalar(0.967);
  face.rotation.y = Math.PI;
  ball(face, 0x171318, 0, 0.055, -0.005, 0.526, 0.558, 0.501);
  ball(face, 0x0c0d12, 0, 0.008, 0.222, 0.507, 0.543, 0.384);
  for (const s of [-1, 1]) {
    const ear = group(face, s * 0.476, 0.015, 0.036);
    ball(ear, 0x211e21, 0, 0.115, -0.1, 0.077, 0.235, 0.226);
    pipe(
      face,
      rib,
      0.036,
      [s * 0.44, 0.04, 0.423],
      [s * 0.52, 0.05, 0.254],
      [s * 0.516, 0.076, 0.01],
    );
  }
  for (let side of [-1, 1])
    for (let j = 0; j < 7; j++) {
      const a = 0.06 + j * 0.12,
        xx = side * (0.51 - 0.028 * j),
        z = 0.22 - j * 0.096;
      const hair = ball(
        face,
        j % 2 ? 0x1c1718 : 0x221c1d,
        xx,
        0.019 + 0.056 * Math.cos(j),
        z,
        0.063,
        0.21 + 0.037 * Math.sin(1.7 * j),
        0.102,
      );
      hair.rotation.x = 0.28 + a * 0.52;
      hair.rotation.z = -side * 0.14;
    }
  const hat = group(face, 0, 0.453, -0.025);
  hat.rotation.z = -0.071;
  hat.rotation.x = 0.026;
  function brim(t, u) {
    const r = 0.47 + 0.374 * u,
      curve = 0.108 * Math.sin(t) ** 2 - 0.048 * Math.cos(t);
    return [r * Math.sin(t), curve * u ** 1.65, r * Math.cos(t) * 1.038];
  }
  lathe(hat, felt, 14, (a, t) => brim(a, t));
  lathe(hat, felt, 14, (a, t) => {
    let [x, y, z] = brim(a, 1 - t);
    return [x, y - 0.031, z];
  });
  lathe(hat, leather, 3, (a, t) => {
    let [x, y, z] = brim(a, 1);
    return [x, y - 0.031 + t * 0.031, z];
  });
  const crown = [
    [0.561, -0.024],
    [0.569, 0.02],
    [0.549, 0.15],
    [0.508, 0.334],
    [0.487, 0.406],
    [0.458, 0.44],
    [0.4, 0.449],
    [0.34, 0.432],
    [0.289, 0.389],
    [0.198, 0.348],
    [0.01, 0.336],
  ];
  lathe(hat, felt, crown.length - 1, (a, t, j) => {
    const [r, h] = crown[j],
      dent =
        Math.exp(-((Math.abs(Math.sin(a)) - 0.6) ** 2) / 0.05) *
        Math.max(0, Math.cos(a)) ** 2;
    const radius = r - 0.097 * dent * Math.min(1, Math.max(0, h - 0.1) * 4);
    return [
      radius * Math.sin(a),
      h + Math.min(1, h * 3) * (0.044 * Math.cos(2 * a) - 0.025 * dent),
      radius * 1.07 * Math.cos(a),
    ];
  });
  lathe(hat, satin, 6, (a, t) => [
    (0.577 - 0.021 * t) * Math.sin(a),
    0.013 + 0.13 * t + 0.009 * Math.cos(2 * a),
    (0.577 - 0.021 * t) * Math.cos(a) * 1.07,
  ]);
  for (let y of [0.027, 0.135])
    lathe(hat, rib, 2, (a, t) => [
      (0.584 - 0.153 * y) * Math.sin(a),
      y + 0.008 * t + 0.009 * Math.cos(2 * a),
      (0.584 - 0.153 * y) * Math.cos(a) * 1.07,
    ]);
  const clasp = group(hat, 0.395, 0.084, 0.449);
  clasp.rotation.y = 0.762;
  box(clasp, rib, 0, 0, 0, 0.166, 0.147, 0.034, 0.012);
  for (let i = -1; i <= 1; i++)
    box(
      clasp,
      trim,
      i * 0.035,
      0,
      0.023,
      0.014,
      0.088,
      0.011,
      0.004,
    ).rotation.z = -0.3;
  const porcelain = tex((g, w) => {
    g.fillStyle = "#fffcf8";
    g.fillRect(0, 0, w, w);
    const shade = g.createLinearGradient(0, 0, 0, w);
    shade.addColorStop(0, "#403544");
    shade.addColorStop(0.17, "#665666");
    shade.addColorStop(0.375, "#fffaf2");
    shade.addColorStop(0.62, "#faf6f1");
    shade.addColorStop(0.91, "#c2babc");
    g.fillStyle = shade;
    g.fillRect(0, 0, w, w);
    g.translate(w / 2, w / 2);
    g.scale(w / 1.2, -w / 1.2);
    function shape(d, c = "#090912") {
      g.fillStyle = c;
      g.fill(new Path2D(d));
    }
    for (const side of [-1, 1]) {
      g.save();
      g.scale(side, 1);
      const blush = g.createRadialGradient(
        0.311,
        -0.097,
        0,
        0.311,
        -0.097,
        0.089,
      );
      blush.addColorStop(0, "#d5537a");
      blush.addColorStop(0.48, "#f392ab");
      blush.addColorStop(1, "#fffdf900");
      g.fillStyle = blush;
      g.fillRect(0.18, -0.21, 0.26, 0.26);
      shape(
        "M .045 .192 C .165 .33 .347 .308 .425 .166 Q .259 .294 .054 .126 Q .037 .15 .045 .192",
      );
      shape(
        "M .068 .04 C .107 .105 .271 .147 .353 .063 C .357 .017 .17 -.021 .068 .04",
      );
      shape(
        "M 0 -.191 Q .033 -.171 .052 -.16 C .115 -.257 .214 -.29 .348 -.16 Q .237 -.393 .059 -.245 L 0 -.257 Z",
      );
      shape("M 0 -.341 Q .2 -.346 .33 -.19 Q .2 -.362 0 -.35 Z", "#663b42");
      shape(
        "M .031 -.123 Q .069 -.151 .122 -.118 Q .082 -.166 .031 -.123",
        "#78545a",
      );
      shape("M 0 -.375 L .058 -.366 Q .027 -.446 .009 -.555 H 0 Z");
      g.restore();
    }
  }, 1024);
  const maskMat = new T.MeshStandardMaterial({
    map: porcelain,
    roughness: 0.352,
    metalness: 0.025,
    side: T.DoubleSide,
  });
  const dark = new T.MeshBasicMaterial({ color: 0x090d15, side: T.DoubleSide });
  function depth(x, y) {
    const a = Math.abs(x),
      lobe = (u, v, w, h) =>
        Math.exp(-(((a - u) / w) ** 2 + ((y - v) / h) ** 2));
    return (
      0.658 -
      0.83 * x * x -
      0.415 * y * y +
      0.13 * lobe(0, 0.015, 0.068, 0.204) +
      0.14 * lobe(0, -0.088, 0.1, 0.074) +
      0.071 * lobe(0.108, -0.102, 0.052, 0.038) +
      0.085 * lobe(0.288, -0.091, 0.173, 0.099) -
      0.055 * lobe(0.218, 0.061, 0.143, 0.059) +
      0.032 * lobe(0.21, 0.205, 0.2, 0.055) +
      0.044 * lobe(0.09, -0.288, 0.222, 0.045) +
      0.053 * lobe(0, -0.461, 0.151, 0.092)
    );
  }
  const profile = [
    [0.517, 0.23],
    [0.502, 0.337],
    [0.449, 0.409],
    [0.336, 0.474],
    [0.19, 0.505],
    [0.064, 0.49],
    [-0.06, 0.477],
    [-0.14, 0.453],
    [-0.215, 0.389],
    [-0.34, 0.338],
    [-0.417, 0.257],
    [-0.509, 0.116],
    [-0.548, 0.045],
    [-0.55, 0],
  ];
  const verts = [],
    uv = [],
    tri = [],
    cols = 60;
  for (let j = 0; j < (profile.length - 1) * 4 + 1; j++) {
    const n = Math.min(Math.floor(j / 4), profile.length - 2),
      q = j / 4 - n;
    const [y0, x0] = profile[n],
      [y1, x1] = profile[n + 1];
    let y = y0 + (y1 - y0) * q;
    for (let i = 0; i <= cols; i++) {
      const x = (x0 + (x1 - x0) * q) * ((2 * i) / cols - 1);
      verts.push(x, y, depth(x, y));
      uv.push(0.5 + x / 1.2, 0.5 + y / 1.2);
      if (j && i) {
        let b = j * (cols + 1) + i;
        tri.push(b - cols - 2, b - 1, b, b - cols - 2, b, b - cols - 1);
      }
    }
  }
  let geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(tri);
  geo.computeVertexNormals();
  mesh(geo, maskMat, face, 0, 0, 0);
  const eyes = [];
  for (const s of [-1, 1]) {
    const eye = group(face, s * 0.215, 0.063, depth(s * 0.215, 0.063) + 0.015);
    eyes.push(eye);
    ball(
      eye,
      new T.MeshBasicMaterial({ color: 0xff1515 }),
      0,
      0,
      0,
      0.022,
      0.026,
      0.012,
    );
    ball(eye, dark, 0, 0, 0.01, 0.012, 0.019, 0.008);
    ball(
      eye,
      new T.MeshBasicMaterial({ color: 0xfff6e1 }),
      -0.008,
      0.009,
      0.018,
      0.006,
      0.006,
      0.004,
    );
  }
  lamp(0xdee8ff, 0.83, 2, 3, 6);
  lamp(0xa9ceed, 2.3, -1, 2, -4);
  // Agrupa peças rígidas que compartilham material e movimento. Cada
  // articulação mantém seu próprio espaço local e a manga continua deformável.
  const moveis = new Set([body, upper, head, chest, ...eyes]);
  for (const a of arms) {
    for (const part of [a.sleeve, a.arm, a.elbow, a.hand, a.finger, a.joint, a.thumb, a.end])
      moveis.add(part);
  }
  body.updateMatrixWorld(true);
  for (const root of moveis) {
    const lotes = new Map();
    function visitar(node) {
      if (moveis.has(node)) return;
      if (node.isMesh && !node.material.transparent) {
        if (!lotes.has(node.material)) lotes.set(node.material, []);
        lotes.get(node.material).push(node);
      }
      node.children.forEach(visitar);
    }
    root.children.forEach(visitar);
    const inverse = root.matrixWorld.clone().invert();
    for (const [material, parts] of lotes) {
      if (parts.length < 2) continue;
      const geometries = parts.map(part => {
        const g = part.geometry.clone();
        if (!g.index) g.setIndex(Array.from({length: g.attributes.position.count}, (_, i) => i));
        if (!material.map && !material.bumpMap) g.deleteAttribute("uv");
        return g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, part.matrixWorld));
      });
      const merged = mergeGeometries(geometries);
      if (!merged) continue;
      parts.forEach(part => part.removeFromParent());
      root.add(new T.Mesh(merged, material));
    }
  }
  // Guarda a cidade, o piso e o guarda-corpo em uma camada estática.
  const fundo = document.createElement("canvas");
  fundo.setAttribute("aria-hidden", "true");
  const ctx = fundo.getContext("2d", { alpha: false });
  let narrow = false,
    w,
    h,
    vis = true;
  let pixelRatio, slowFrames = 0;
  function resize() {
    w = area.clientWidth;
    h = layer.clientHeight;
    narrow = w <= 850;
    cam.aspect = w / h;
    cam.fov = narrow ? 59 : 41;
    cam.setViewOffset(
      w,
      h,
      narrow ? 0 : -w * 0.15,
      narrow ? -h * 0.105 : 0,
      w,
      h,
    );
    if (canvas.hidden || !w || !h) return;
    renderer.setPixelRatio(1);
    renderer.setSize(Math.min(w, 1500), Math.min(h, 940), false);
    cam.position.set(0, 3.13, 7.65);
    cam.lookAt(0, 1.96, 0);
    renderer.render(city, cam);
    fundo.width = canvas.width;
    fundo.height = canvas.height;
    ctx.drawImage(canvas, 0, 0);

    // Restrinja o buffer animado à área alcançada pelos braços.
    const center = Math.round(w * (narrow ? 0.5 : 0.65));
    const half = Math.ceil(h * (narrow ? 0.29 : 0.42));
    const left = Math.max(0, center - half);
    const width = Math.min(w, center + half) - left;
    canvas.style.left = left + "px";
    canvas.style.width = width + "px";
    cam.setViewOffset(w, h, left + (narrow ? 0 : -w * 0.15),
      narrow ? -h * 0.105 : 0, width, h);
    pixelRatio = Math.min(devicePixelRatio, 1.5, Math.sqrt(850000 / (width * h)));
    slowFrames = 0;
    renderer.setSize(width, h, false);
    renderer.setPixelRatio(pixelRatio);
    dirty = true;
  }
  new ResizeObserver(() => {
    if (area.clientWidth !== w || layer.clientHeight !== h) resize();
  }).observe(area);
  canvas.addEventListener("webglcontextrestored", () => {
    fundo.hidden = canvas.hidden = false;
    last = 0;
    resize();
    track();
    if (!pending) pending = requestAnimationFrame(draw);
  });
  resize();
  new IntersectionObserver(([e]) => {
    vis = e.isIntersecting;
    dirty = true;
  }).observe(area);
  let px = 0,
    py = 0,
    last = 0,
    t = 0;
  let pending = 0;
  function draw(now) {
    pending = 0;
    if (canvas.hidden) return;
    pending = requestAnimationFrame(draw);
    if (!vis || document.hidden || document.querySelector("dialog[open]")) {
      last = 0;
      return;
    }
    const dt = last ? Math.min((now - last) / 1000, 0.06) : 1 / 60;
    last = now;
    if (reduce.matches && !dirty) return;
    // Em GPUs lentas, reduza apenas o buffer do 3D, mantendo o layout e os textos.
    if (!reduce.matches && pixelRatio > 0.65) {
      slowFrames = dt > 0.026 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames >= 6) {
        pixelRatio = Math.max(0.65, pixelRatio * 0.8);
        renderer.setPixelRatio(pixelRatio);
        slowFrames = 0;
      }
    }
    if (atualizarMira && cursor) {
      mirar(cursor.x, cursor.y);
      atualizarMira = false;
    }
    dirty = false;
    const k = reduce.matches ? 1 : 1 - Math.exp(-dt * 9);
    if (!reduce.matches) t += dt;
    px += (aimX - px) * k;
    py += (aimY - py) * k;
    head.rotation.y = px * 0.63;
    head.rotation.x = -py * 0.34 - 0.012;
    for (let i = 0; i < eyes.length; i++) {
      const x = (i ? 1 : -1) * 0.215 + px * 0.038,
        y = 0.063 - py * 0.014;
      eyes[i].position.set(x, y, depth(x, y) + 0.013);
    }
    chest.scale.z = 1 + 0.021 * Math.sin(t * 1.85);
    upper.position.x = 0.023 * Math.sin(t * 0.86);
    head.rotation.z = 0.018 * Math.sin(t * 0.85) - px * 0.038;
    upper.rotation.y = px * 0.24;
    upper.position.y = 1.63 + 0.012 * Math.sin(t * 2);
    upper.rotation.z = 0.008 * Math.sin(t) + px * 0.021;
    cam.position.set(px * 0.12, 3.13 - py * 0.1, 7.65);
    cam.lookAt(0, 1.96, 0);
    const lateral = laterais[active];
    const direita = active % 2 === 1;
    const top = active < 2;
    if (active >= 0) {
      glow.position.x += ((direita ? 1.3 : -1.3) - glow.position.x) * k;
      glow.position.y += ((lateral ? 2.55 : top ? 3.4 : 1.56) - glow.position.y) * k;
      glow.position.z = 1.34;
      glow.color.lerp(cores[active], k);
    }
    glow.intensity += ((active >= 0 ? 3.1 : 0) - glow.intensity) * k;
    const blend = reduce.matches ? 1 : 1 - Math.exp(-dt * 12);
    const wide = T.MathUtils.clamp((w - 390) / 460, 0, 1);
    const angle = lateral
      ? (narrow ? 1.89 - 0.18 * wide : 1.45)
      : narrow
        ? (top ? 2.34 - 0.31 * wide : 0.48 + 0.3 * wide)
        : (top ? 2.2 : 0.91);
    const high = T.MathUtils.smoothstep(angle, 0.8, 1.95);
    const bend = narrow ? 0.18 + high * (0.76 - 0.32 * wide) : 0.52;
    // Em telas estreitas o alvo fica perto do rosto. Dobre o cotovelo
    // para que a mão suba até a borda sem desaparecer atrás do cartão.
    const perto = lateral && narrow ? 1 - T.MathUtils.smoothstep(w, 510, 720) : 0;
    const shoulder = T.MathUtils.lerp(Math.max(0.157, angle - bend), 0.36, perto);
    const flex = T.MathUtils.lerp(
      bend + (narrow ? -0.25 + high * (0.7 - 0.35 * wide) : 0.12),
      1.54,
      perto,
    );
    for (const a of arms) {
      const { arm, elbow, hand, finger, joint, thumb, end, s } = a;
      const on = active >= 0 && s === (direita ? -1 : 1);
      // Interpola a pose atual de cada articulação, mesmo se o alvo mudar no meio do gesto.
      a.lift += ((on ? 1 : 0) - a.lift) * blend;
      a.shoulder += ((on ? shoulder : 0.157) - a.shoulder) * blend;
      a.flex += ((on ? flex : 0) - a.flex) * blend;
      const lift = a.lift;
      arm.rotation.order = "ZXY";
      arm.rotation.z = s * a.shoulder;
      arm.rotation.x = 0.07 + (narrow ? 0.045 : 0.19) * lift;
      elbow.rotation.z = s * a.flex;
      elbow.rotation.x = 0.22 * (1 - lift);
      // Evita recalcular as normais da manga para mudanças imperceptíveis.
      if (a.bend === undefined || Math.abs(a.bend - elbow.rotation.z) > 0.001 ||
          Math.abs(a.liftPrev - lift) > 0.001) {
        a.drape();
        a.bend = elbow.rotation.z;
        a.liftPrev = lift;
      }
      hand.rotation.z = s * (0.018 * lift - 0.04 * (1 - lift));
      hand.rotation.y = s * 0.78 * (1 - lift);
      finger.rotation.x = 0.55 * (1 - lift);
      joint.rotation.x = 1.7 * (1 - lift);
      thumb.rotation.z = s * (0.31 + 0.37 * lift);
      end.rotation.z = -s * (1.76 - 0.59 * lift);
    }
    renderer.render(scene, cam);
    if (!canvas.isConnected) {
      area.prepend(fundo, canvas);
    }
    if (!area.classList.contains("com-webgl")) area.classList.add("com-webgl");
  }
  pending = requestAnimationFrame(draw);
}

// Só cria o contexto gráfico ao se aproximar da cena. Sem WebGL, o CSS
// preserva o personagem e os mesmos controles, inclusive em telas pequenas.
const iniciar = () => {
  try {
    scene3D();
  } catch (err) {
    console.warn("Cena 3D indisponível. Exibindo a versão estática.", err);
  }
};
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      iniciar();
    },
    { rootMargin: "300px" },
  );
  observer.observe(area);
} else iniciar();
