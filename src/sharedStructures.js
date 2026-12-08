// 公共楼梯、共用过厅、转角阳台与地面房间标注模块
export const SHARED_LAYOUT = Object.freeze({
  xMin: -6.3,
  zMax: 7.64,
  westWidth: 1.16,
  eastWidth: 1.16,
  stairWidth: 2.925,
  stairDepth: 1.6,
  landingWidth: 1.425,
});
function f0(s, e) {
  let t = new s.Group();
  t.name = e;
  let n = new s.BoxGeometry(),
    i = new Map();
  function r(l, u = !1) {
    let d = l + "/" + u;
    return (
      i.has(d) ||
        i.set(
          d,
          new s.MeshStandardMaterial({
            color: l,
            roughness: u ? 0.38 : 0.82,
            metalness: u ? 0.55 : 0,
          }),
        ),
      i.get(d)
    );
  }
  function o(l, u, d, p, h = !1) {
    let m = new s.Mesh(d, r(p, h));
    return ((m.name = u), l.add(m), m);
  }
  function a(l, u, d, p, h, m, _, g, f, b = !1) {
    let v = o(l, u, n, f, b);
    return (v.position.set(d, p, h), v.scale.set(m, _, g), v);
  }
  function c(l, u, d, p, h, m) {
    let _ = new s.Vector3().fromArray(p).sub(new s.Vector3().fromArray(d)),
      g = o(l, u, new s.CylinderGeometry(h, h, _.length(), 10), m, !0);
    return (
      g.position.fromArray(d).addScaledVector(_, 0.5),
      g.quaternion.setFromUnitVectors(new s.Vector3(0, 1, 0), _.normalize()),
      g
    );
  }
  return { root: t, block: a, beam: c, mesh: o };
}

function createGroupBuilder(s, e) {
  let t = new s.Group();
  t.name = e;
  let n = new s.BoxGeometry(),
    i = new Map();
  function r(l, u = !1) {
    let d = l + "/" + u;
    return (
      i.has(d) ||
        i.set(
          d,
          new s.MeshStandardMaterial({
            color: l,
            roughness: u ? 0.38 : 0.82,
            metalness: u ? 0.55 : 0,
          }),
        ),
      i.get(d)
    );
  }
  function o(l, u, d, p, h = !1) {
    let m = new s.Mesh(d, r(p, h));
    return ((m.name = u), l.add(m), m);
  }
  function a(l, u, d, p, h, m, _, g, f, b = !1) {
    let v = o(l, u, n, f, b);
    return (v.position.set(d, p, h), v.scale.set(m, _, g), v);
  }
  function c(l, u, d, p, h, m) {
    let _ = new s.Vector3().fromArray(p).sub(new s.Vector3().fromArray(d)),
      g = o(l, u, new s.CylinderGeometry(h, h, _.length(), 10), m, !0);
    return (
      g.position.fromArray(d).addScaledVector(_, 0.5),
      g.quaternion.setFromUnitVectors(new s.Vector3(0, 1, 0), _.normalize()),
      g
    );
  }
  return { root: t, block: a, beam: c, mesh: o };
}

export function buildSharedStairs(s) {
  let {
      root: e,
      block: t,
      beam: n,
    } = createGroupBuilder(s, "公共楼梯与共用平台"),
    { stairWidth: i, stairDepth: r, landingWidth: o } = SHARED_LAYOUT,
    a = "#899698",
    c = "#838580",
    l = (...b) => t(e, ...b);
  l("平台基层", o / 2, -0.09, -r / 2, o, 0.18, r, "#696f6d");
  for (let b = 0; b < 4; b++)
    for (let v = 0; v < 4; v++) {
      let y = o / 4,
        A = r / 4;
      l(
        "平台灰蓝方砖",
        (v + 0.5) * y,
        0.003,
        -(b + 0.5) * A,
        y - 0.005,
        0.006,
        A - 0.005,
        (v + b) % 3 ? a : "#939d9b",
      );
    }
  let u = 5,
    d = 0.16,
    p = (i - o) / u,
    h = -u * d - 0.16;
  for (let b = 0; b < u; b++) {
    let v = o + (b + 0.5) * p,
      y = -(b + 1) * d;
    (l("向下一级", v, (y + h) / 2, -r / 2, p, y - h, r, c),
      l("磨石踏面", v, y + 0.006, -r / 2, p - 0.003, 0.012, r, "#aaa99c"));
    for (let A = 0; A < 2; A++)
      l(
        "踏面防滑细槽",
        v + p / 2 - 0.04 - A * 0.024,
        y + 0.014,
        -r / 2,
        0.008,
        0.004,
        r - 0.045,
        "#646d68",
      );
  }
  let m = -r + 0.067,
    _ = 0.88,
    g = [o + 0.06, o + p * 2.6, i - 0.055];
  function f(b) {
    return _ - d / 2 - ((b - o) * d) / p;
  }
  for (let b of g) {
    let v = Math.min(u - 1, Math.floor((b - o) / p)),
      y = -(v + 1) * d;
    n(e, "楼梯扶手支柱", [b, y, m], [b, f(b), m], 0.018, "#565f59");
  }
  return (
    n(
      e,
      "楼梯圆扶手",
      [g[0] - 0.045, f(g[0] - 0.045), m],
      [g[2] + 0.045, f(g[2] + 0.045), m],
      0.028,
      "#53635c",
    ),
    (e.userData = {
      datum: "入户平面 y=0",
      source: "IP246",
      estimated: !0,
      landingWidth: o,
      stairWidth: i,
      stairDepth: r,
      visibleSteps: u,
      rise: d,
      run: p,
    }),
    e
  );
}

export function buildSharedBalcony(s) {
  let {
      root: e,
      block: t,
      beam: n,
      mesh: i,
    } = createGroupBuilder(s, "两套间转角阳台"),
    { xMin: r, zMax: o, westWidth: a, eastWidth: c } = SHARED_LAYOUT,
    l = "#a2aca7",
    u = "#959e98",
    d = "#687777",
    p = (...w) => t(e, ...w);
  function h(w, U, F, V, Q, $) {
    let ee = F - w,
      fe = V - U,
      Z = ee / Q,
      me = fe / $;
    (p("悬挑板", w + ee / 2, -0.092, U + fe / 2, ee, 0.184, fe, l),
      p("铺装底层", w + ee / 2, 0.002, U + fe / 2, ee, 0.004, fe, u));
    for (let we = 0; we < Q; we++)
      for (let Re = 0; Re < $; Re++)
        p(
          "阳台石质方砖",
          w + (we + 0.5) * Z,
          0.006,
          U + (Re + 0.5) * me,
          Z - 0.006,
          0.008,
          me - 0.006,
          ["#c5c7b9", "#bdc3b8", "#c4c6bb"][(we * 7 + Re * 5) % 3],
        );
  }
  (h(r, 0, 0, a, 15, 2), h(-c, a, 0, o, 2, 16));
  function m(w, U, F, V) {
    let Q = Math.hypot(F - w, V - U),
      $ = Math.ceil(Q / 1);
    for (let ee of [0.19, 0.57, 0.99])
      n(e, "阳台金属横栏", [w, ee, U], [F, ee, V], ee > 0.8 ? 0.028 : 0.015, d);
    for (let ee = 0; ee <= $; ee++) {
      let fe = w + ((F - w) * ee) / $,
        Z = U + ((V - U) * ee) / $;
      (p("栏杆底座", fe, 0.022, Z, 0.075, 0.024, 0.075, "#6c7772", !0),
        n(e, "阳台金属立柱", [fe, 0.02, Z], [fe, 0.99, Z], 0.022, "#5d6e6c"));
    }
  }
  (m(r + 0.04, 0.024, r + 0.04, a - 0.04),
    m(r + 0.04, a - 0.04, -c + 0.04, a - 0.04),
    m(-c + 0.04, a - 0.04, -c + 0.04, o - 0.04),
    m(-c + 0.04, o - 0.04, -0.025, o - 0.04));
  let _ = new s.Group();
  ((_.name = "两户间砖砌矮墙"),
    (_.rotation.y = Math.atan2(a, c)),
    _.position.set(-c / 2, 0, a / 2),
    e.add(_));
  let g = Math.hypot(c, a);
  function f(w, U, F, V, Q, $, ee, fe) {
    return t(_, w, U, F, V, Q, $, ee, fe);
  }
  f("隔墙灰缝", 0, 0.392, 0, g, 0.784, 0.18, "#8b8271");
  let b = ["#a87359", "#b07a61", "#916851", "#a26d52", "#9e715b"],
    v = 0.086,
    y = 0.235;
  for (let w = 0; w < 9; w++)
    for (let U = -1; U <= Math.ceil(g / y); U++) {
      let F = Math.max(0, (U + (w % 2) * 0.5) * y),
        V = Math.min(g, (U + 1 + (w % 2) * 0.5) * y);
      V - F > 0.015 &&
        f(
          "错缝陶砖",
          (F + V - g) / 2,
          0.015 + (w + 0.5) * v,
          0,
          V - F - 0.009,
          v - 0.009,
          0.195,
          b[(U + 2 * w + 5) % 5],
        );
    }
  f("浅色石材压顶", 0, 0.817, 0, g + 0.018, 0.064, 0.26, "#e1dccc");
  let A = new s.SphereGeometry(1, 7, 5),
    C = new s.SphereGeometry(1, 5, 4),
    D = new s.CylinderGeometry(0.105, 0.072, 0.175, 14),
    N = new s.CylinderGeometry(0.111, 0.107, 0.028, 14);
  function E(w, U, F, V, Q, $) {
    (i(w, "陶质花盆", D, "#a57456").position.set(U, F + 0.0875, V),
      i(w, "卷边盆沿", N, "#bb896a").position.set(U, F + 0.165, V));
    for (let Z = 0; Z < 9; Z++) {
      let me = Z * 2.4 + Q,
        we = 0.043 + (Z % 3) * 0.032,
        Re = U + Math.sin(me) * we,
        Ne = V + Math.cos(me) * we,
        te = 0.24 + (Z % 4) * 0.026,
        Le = i(w, "花叶", A, ["#467453", "#628656", "#587e48"][Z % 3]);
      if (
        (Le.position.set(Re, F + te, Ne),
        Le.scale.set(0.038, 0.077, 0.022),
        (Le.rotation.z = Math.sin(me) * 0.9),
        (Le.rotation.x = Math.cos(me) * 0.9),
        Z % 2 === 0)
      )
        for (let Fe = 0; Fe < 5; Fe++) {
          let ie = Fe * 1.256 + Q,
            le = i(w, "小花瓣", C, $[Z % $.length]);
          (le.position.set(
            Re + 0.033 * Math.sin(ie),
            F + te + 0.062,
            Ne + 0.033 * Math.cos(ie),
          ),
            le.scale.set(0.027, 0.018, 0.025));
        }
    }
  }
  for (let [w, U] of [
    [-0.35, 0],
    [0.1, 2],
    [0.43, 1],
  ])
    E(_, w, 0.85, 0, U, ["#f1ddcc", "#e6c8c2"]);
  for (let [w, U, F] of [
    [r + 0.22, a - 0.19, 2],
    [r + 0.55, a - 0.19, 0],
    [-c + 0.18, o - 0.22, 1],
    [-c + 0.18, o - 0.56, 3],
  ])
    E(e, w, 0.011, U, F, ["#e8c969", "#dba9ae", "#dccaa3"]);
  return (
    (e.userData = {
      source: "IP173/IP174/IP175/IP187; IP246 plan",
      estimated: !0,
      xMin: r,
      zMax: o,
      suite1Depth: a,
      suite2Depth: c,
      guardHeight: 0.99,
      parapetCapTop: 0.849,
    }),
    e
  );
}

export function applyFloorLabels(s, e) {
  let t = document.createElement("canvas");
  ((t.width = 768), (t.height = 256));
  let n = t.getContext("2d"),
    i = n.createImageData(t.width, t.height),
    r = 9173;
  function o() {
    return ((r = (Math.imul(r, 1664525) + 1013904223) >>> 0), r / 4294967296);
  }
  let a = Math.PI * 2;
  for (let u = 0; u < t.height; u++) {
    let d = (u / t.height) * a,
      p = o() * 7;
    for (let h = 0; h < t.width; h++) {
      let m = (h / t.width) * a,
        _ =
          d * 34 + 1.75 * Math.sin(m + d * 2) + 0.47 * Math.sin(m * 2 - d * 7),
        g = Math.pow(0.5 + 0.5 * Math.cos(_), 7),
        f = Math.pow(
          0.5 + 0.5 * Math.sin(d * 105 + 1.2 * Math.cos(m * 3 + d)),
          8,
        ),
        b = 247 - 25 * g - 9 * f - p - o() * 5,
        v = (h + u * t.width) * 4;
      ((i.data[v] = b + 3),
        (i.data[v + 1] = b),
        (i.data[v + 2] = b - 3),
        (i.data[v + 3] = 255));
    }
  }
  n.putImageData(i, 0, 0);
  let c = new s.CanvasTexture(t);
  ((c.name = "室内木纹"),
    (c.colorSpace = s.SRGBColorSpace),
    (c.wrapS = c.wrapT = s.RepeatWrapping),
    (c.anisotropy = 8));
  let l = new Set([
    "ae815d",
    "b98a65",
    "b28460",
    "bd906c",
    "a97c58",
    "c09570",
    "b68b69",
    "b88c69",
    "c19670",
    "ae815c",
    "bd906b",
    "ae8463",
  ]);
  e.traverse((u) => {
    if (
      !u.isMesh ||
      !(
        u.name === "交错铺设的柚木地板" ||
        ((u.parent.name.includes("木地板与厨房棋盘地砖") ||
          u.parent.name.includes("内廊和卧室、工作室地板")) &&
          l.has(u.material.color.getHexString()))
      )
    )
      return;
    let d = u.geometry.attributes.position,
      p = [];
    for (let h = 0; h < d.count; h++) p.push(d.getX(h) / 1.9, d.getZ(h) / 0.91);
    (u.geometry.setAttribute("uv", new s.Float32BufferAttribute(p, 2)),
      (u.material = u.material.clone()),
      (u.material.map = c));
  });
}
