// 3601 套间基础几何体构建模块（由第四版单文件源码还原）
export function buildSuite3601Base(s) {
  let e = new s.Group();
  e.name = "3601";
  let t = new Map(),
    n = new Map(),
    i = new s.BoxGeometry(),
    r = new s.SphereGeometry(1, 18, 12);
  function o(L, k = !1) {
    let W = L + (k ? "-metal" : "");
    return (
      t.has(W) ||
        t.set(
          W,
          new s.MeshStandardMaterial({
            color: L,
            roughness: k ? 0.32 : 0.78,
            metalness: k ? 0.62 : 0,
          }),
        ),
      t.get(W)
    );
  }
  function a(L, k = 0, W = 0, K = 0, Ee = e) {
    let T = new s.Group();
    return ((T.name = L), T.position.set(k, W, K), Ee.add(T), T);
  }
  function c(L, k, W, K, Ee, T, M = !1) {
    let x = new s.Mesh(k, o(W, M));
    return (
      x.position.set(K, Ee, T),
      (x.castShadow = !0),
      (x.receiveShadow = !0),
      L.add(x),
      x
    );
  }
  function l(L, k, W, K, Ee, T, M, x, I = !1) {
    let O = c(L, i, x, k, W, K, I);
    return (O.scale.set(Ee, T, M), O);
  }
  function u(L, k, W, K, Ee, T, M, x) {
    let I = c(L, r, x, k, W, K);
    return (I.scale.set(Ee / 2, T / 2, M / 2), I);
  }
  function d(L, k, W, K, Ee, T, M, x, I = !1, O = 18) {
    let H = ["cylinder", Ee, T, M, O].join("/");
    return (
      n.has(H) || n.set(H, new s.CylinderGeometry(Ee, T, M, O)),
      c(L, n.get(H), x, k, W, K, I)
    );
  }
  function p(L, k, W, K, Ee, T = !1) {
    let M = new s.Vector3(...k),
      x = new s.Vector3(...W),
      I = M.clone().lerp(x, 0.5),
      O = x.sub(M),
      H = d(L, I.x, I.y, I.z, K, K, O.length(), Ee, T, 10);
    return (
      H.quaternion.setFromUnitVectors(new s.Vector3(0, 1, 0), O.normalize()),
      H
    );
  }
  function h(L, k, W, K, Ee, T, M, x, I) {
    let O = ["soft", Ee, T, M, x].join("/");
    if (!n.has(O)) {
      let H = new s.BoxGeometry(Ee, T, M, 5, 5, 5),
        G = H.attributes.position,
        ue = H.attributes.normal,
        se = new s.Vector3(),
        be = new s.Vector3(),
        ye = new s.Vector3(),
        oe = new s.Vector3(Ee, T, M).multiplyScalar(0.5),
        ve = oe.clone().addScalar(-x),
        Ge = ve.clone().negate();
      for (let Ue = 0; Ue < G.count; Ue++) {
        se.fromBufferAttribute(G, Ue);
        for (let Pe of ["x", "y", "z"]) {
          let He = se[Pe] / oe[Pe];
          se[Pe] = Math.sign(He) * (ve[Pe] + (x * (Math.abs(He) - 0.2)) / 0.8);
        }
        (be.copy(se).clamp(Ge, ve),
          ye.subVectors(se, be).normalize(),
          se.copy(be).addScaledVector(ye, x),
          G.setXYZ(Ue, se.x, se.y, se.z),
          ue.setXYZ(Ue, ye.x, ye.y, ye.z));
      }
      n.set(O, H);
    }
    return c(L, n.get(O), I, k, W, K);
  }
  function m(L, k, W, K, Ee, T) {
    let M = a("盆栽", k, W, K, L);
    (M.scale.setScalar(Ee),
      d(M, 0, 0.175, 0, 0.212, 0.155, 0.35, T),
      d(M, 0, 0.357, 0, 0.196, 0.196, 0.018, "#40332b"));
    for (let x = 0; x < 11; x++) {
      let I = x * 2.4,
        O = 0.13 + (x % 3) * 0.07,
        H = 0.63 + (x % 4) * 0.12,
        G = Math.cos(I) * O,
        ue = Math.sin(I) * O;
      p(M, [0, 0.32, 0], [G, H, ue], 0.009, "#596339");
      let se = u(
        M,
        G,
        H,
        ue,
        0.13,
        0.32,
        0.045,
        ["#4b6b3e", "#6b8546", "#839553"][x % 3],
      );
      ((se.rotation.order = "YXZ"),
        (se.rotation.y = -I),
        (se.rotation.z = -0.62));
    }
    return M;
  }
  function _(L, k, W, K, Ee) {
    let T = ["#9d4a35", "#50646a", "#dfc798", "#7a874f", "#454a4b", "#bd864d"];
    for (let M = 0; M < Ee; M++) {
      let x = 0.22 + (M % 3) * 0.04,
        I = k + M * 0.062;
      (l(L, I, W + x / 2, K, 0.052, x, 0.18, T[M % 6]),
        l(L, I, W + 0.047, K + 0.091, 0.039, 0.012, 0.003, "#e3d4ab"));
    }
  }
  function g(L, k, W, K, Ee) {
    (d(L, k, W + 0.058, K, 0.055, 0.045, 0.116, Ee),
      d(L, k, W + 0.117, K, 0.043, 0.043, 0.003, "#49352b"));
    let T = new s.TorusGeometry(0.033, 0.009, 7, 15);
    c(L, T, Ee, k + 0.057, W + 0.069, K);
  }
  function f(L, k, W, K, Ee, T, M, x) {
    (l(L, k, W, K, Ee, T, 0.036, x),
      l(L, k, W, K + 0.022, Ee - 0.07, T - 0.07, 0.013, M));
  }
  let b = "#28635f",
    v = "#e6decb",
    y = "#f4efe2",
    A = a("建筑与木地板");
  l(A, 0, -0.11, 0, 10, 0.2, 8, "#79503c");
  function C(L, k, W, K = !1) {
    let Ee = [],
      T = [],
      M = [],
      x = new s.Color();
    for (let [H, G, ue, se, be] of W) {
      let ye = Ee.length / 3;
      for (let [oe, ve] of [
        [H, G],
        [H + ue, G],
        [H + ue, G + se],
        [H, G + se],
      ])
        (Ee.push(oe, K ? ve : 0, K ? 0 : ve), x.set(be), T.push(x.r, x.g, x.b));
      M.push(
        ...(K
          ? [ye, ye + 1, ye + 2, ye, ye + 2, ye + 3]
          : [ye, ye + 2, ye + 1, ye, ye + 3, ye + 2]),
      );
    }
    let I = new s.BufferGeometry();
    (I.setAttribute("position", new s.Float32BufferAttribute(Ee, 3)),
      I.setAttribute("color", new s.Float32BufferAttribute(T, 3)),
      I.setIndex(M),
      I.computeVertexNormals());
    let O = new s.Mesh(
      I,
      new s.MeshStandardMaterial({ vertexColors: !0, roughness: 0.7 }),
    );
    return ((O.name = k), (O.receiveShadow = !0), L.add(O), O);
  }
  let D = [],
    N = [
      "#ad7352",
      "#a96d4d",
      "#b67b57",
      "#af7552",
      "#a26a4d",
      "#b27a57",
      "#a56e4f",
    ];
  for (let L = 0; L < 40; L++) {
    let k = -5;
    for (let W = 0; k < 4.995; W++) {
      let K = Math.min(
        5 - k,
        W === 0
          ? 0.72 + ((L * 13) % 17) * 0.07
          : 1.42 + ((L * 11 + W * 7) % 8) * 0.1,
      );
      (D.push([
        k + 0.003,
        -4 + L * 0.2 + 0.003,
        K - 0.006,
        0.194,
        N[(L * 5 + W * 9) % N.length],
      ]),
        (k += K));
    }
  }
  (C(A, "交错铺设的柚木地板", D), l(A, 0, 2.91, -3.94, 10, 0.32, 0.12, b));
  for (let [L, k] of [
    [-4.22, 1.56],
    [-0.85, 0.24],
    [3.52, 2.96],
  ])
    (l(A, L, 1.4, -3.94, k, 2.8, 0.12, b),
      l(A, L, 0.07, -3.855, k, 0.14, 0.05, y));
  l(A, 0, 3.075, -3.92, 10, 0.07, 0.18, v);
  function E(L, k, W, K, Ee, T, M, x, I = !1) {
    let O = [],
      H = [],
      ue = x * 8;
    for (let oe = 0; oe <= 7; oe++)
      for (let ve = 0; ve <= ue; ve++) {
        let Ge = ve / ue,
          Ue = oe / 7,
          Pe = Math.cos(Ge * x * Math.PI * 2);
        if (
          (O.push(
            k + (Ge - 0.5) * K * (1 + 0.09 * (1 - Ue)),
            0.09 + Ue * Ee + 0.014 * Pe * (1 - Ue),
            W + M * Pe + 0.018 * Math.sin(Ue * 4 + Ge * 7),
          ),
          ve < ue && oe < 7)
        ) {
          let He = oe * (ue + 1) + ve;
          H.push(He, He + 1, He + ue + 2, He, He + ue + 2, He + ue + 1);
        }
      }
    let se = new s.BufferGeometry();
    (se.setAttribute("position", new s.Float32BufferAttribute(O, 3)),
      se.setIndex(H),
      se.computeVertexNormals());
    let be = new s.MeshStandardMaterial({
        color: T,
        side: s.DoubleSide,
        roughness: 1,
        transparent: I,
        opacity: I ? 0.36 : 1,
        depthWrite: !I,
      }),
      ye = new s.Mesh(se, be);
    ((ye.name = "打褶落地窗帘"), L.add(ye));
  }
  for (let [L, k] of [
    [-3.45, -0.96],
    [-0.74, 2.04],
  ]) {
    let W = k - L,
      K = (k + L) / 2,
      Ee = l(A, K, 1.42, -3.967, W, 2.82, 0.018, "#cedfd7");
    ((Ee.material = new s.MeshStandardMaterial({
      color: "#d8e5de",
      roughness: 0.22,
      transparent: !0,
      opacity: 0.13,
      depthWrite: !1,
    })),
      (Ee.castShadow = !1));
    for (let T = 0; T < 4; T++)
      l(A, L + (W * T) / 3, 1.42, -3.86, 0.047, 2.82, 0.07, y);
    for (let T of [0.09, 1.87, 2.68]) l(A, K, T, -3.84, W, 0.05, 0.075, y);
    E(A, K, -3.81, W * 0.91, 2.66, "#ece3cd", 0.025, 16, !0);
    for (let T of [L + 0.17, k - 0.17])
      E(A, T, -3.69, 0.39, 2.75, "#c29a67", 0.074, 5);
    p(
      A,
      [L - 0.09, 2.89, -3.63],
      [k + 0.09, 2.89, -3.63],
      0.022,
      "#87724f",
      !0,
    );
  }
  (l(A, -4.94, 1.54, 0, 0.12, 3.08, 8, b),
    l(A, -4.84, 0.08, 0, 0.065, 0.16, 8, y),
    l(A, -4.87, 3.06, 0, 0.12, 0.08, 8, v));
  let w = a("白色书架楼梯与照片墙", -4.83, 0, 0);
  w.rotation.y = Math.PI / 2;
  let U = -1.72,
    F = 0.32,
    V = 0.248,
    Q = 0.72;
  for (let L = 0; L < 10; L++) {
    let k = U + L * F;
    if (
      (l(w, k, 0.5 * (L + 1) * V, 0.28, 0.055, (L + 1) * V, Q, y),
      l(w, k + 0.145, (L + 1) * V, 0.28, F + 0.055, 0.055, Q, y),
      L > 1)
    ) {
      let W = (L % 3) * 0.22 + 0.13;
      (l(w, k + 0.16, W - 0.028, 0.28, 0.27, 0.043, Q, y),
        L % 2 === 0
          ? _(w, k + 0.057, W, 0.52, 3)
          : d(w, k + 0.15, W + 0.082, 0.5, 0.06, 0.082, 0.16, "#b38d60"),
        L > 5 && l(w, k + 0.16, (L - 1) * V, 0.28, 0.27, 0.04, Q, y));
    }
  }
  l(w, U + 9.5 * F + 0.13, 2.48, 0.28, 0.42, 0.065, Q, y);
  let $ = U + 10 * F + 0.18;
  (l(w, ($ + 3.81) / 2, 2.45, 0.28, 3.81 - $, 0.115, 0.73, y),
    l(w, ($ + 3.81) / 2, 3.035, 0.625, 3.81 - $, 0.057, 0.063, y));
  for (let L = 0; L < 9; L++) {
    let k = $ + ((3.81 - $) * L) / 8;
    l(w, k, 2.735, 0.625, 0.036, 0.55, 0.036, y);
  }
  let ee = ["#9f8166", "#596e72", "#9d735d", "#a89771", "#73796e", "#937869"],
    fe = 0;
  for (let L = 0; L < 8; L++) {
    let k = -2.54 + L * 0.44;
    for (let W = 0; W < 4; W++) {
      let K = 0.91 + W * 0.47 + (L % 3) * 0.04;
      if (K < 0.51 + Math.max(0, (k - U) / F) * V || (L + W) % 9 === 0)
        continue;
      let Ee = (L + W) % 3 === 0 ? 0.34 : 0.28,
        T = (L + W) % 3 === 0 ? 0.255 : 0.34;
      (f(w, k, K, 0.02, Ee + 0.025, T + 0.025, y, "#d6c9b2"),
        l(w, k, K, 0.056, Ee - 0.045, T - 0.055, 0.009, ee[fe % 6]),
        fe % 3 === 0
          ? (u(
              w,
              k + 0.015,
              K + 0.035,
              0.064,
              Ee * 0.27,
              T * 0.29,
              0.008,
              "#d6b392",
            ),
            u(
              w,
              k + 0.015,
              K - 0.049,
              0.066,
              Ee * 0.56,
              T * 0.26,
              0.008,
              "#52575a",
            ))
          : (u(w, k + 0.04, K + 0.042, 0.064, 0.047, 0.047, 0.006, "#d9c795"),
            u(w, k, K - 0.053, 0.066, Ee * 0.66, 0.043, 0.008, "#546456")),
        fe++);
    }
  }
  for (let [L, k] of [
    [-4, 1.38],
    [2.62, 4],
  ])
    (l(A, 4.94, 1.53, (L + k) / 2, 0.12, 3.06, k - L, b),
      l(A, 4.855, 0.08, (L + k) / 2, 0.055, 0.16, k - L, y));
  l(A, 4.94, 2.7, 2, 0.12, 0.72, 1.24, b);
  for (let L of [1.38, 2.62]) l(A, 4.9, 1.16, L, 0.19, 2.32, 0.09, y);
  (l(A, 4.9, 2.32, 2, 0.19, 0.1, 1.33, y),
    l(A, 4.88, 3.055, 0, 0.14, 0.075, 8, v));
  let Z = a("客厅·双沙发与白茶几");
  function me(L, k, W, K, Ee) {
    let T = a("奶油色布艺沙发", L, 0, k, Z);
    T.rotation.y = K;
    for (let x of [-W * 0.42, W * 0.42])
      for (let I of [-0.32, 0.32])
        d(T, x, 0.075, I, 0.048, 0.037, 0.15, "#604831");
    (h(T, 0, 0.24, 0, W, 0.27, 0.89, 0.07, "#c7af90"),
      (h(
        T,
        0,
        0.65,
        -0.346,
        W - 0.14,
        0.68,
        0.233,
        0.09,
        "#d5c1a5",
      ).rotation.x = -0.085));
    for (let x = 0; x < Ee; x++) {
      let I = (W - 0.36) / Ee,
        O = -(W - 0.36) / 2 + (x + 0.5) * I;
      (h(T, O, 0.444, 0.056, I - 0.009, 0.19, 0.69, 0.07, "#e4d2b3"),
        (h(
          T,
          O,
          0.731,
          -0.246,
          I - 0.011,
          0.505,
          0.205,
          0.08,
          "#dfceb1",
        ).rotation.x = -0.12));
    }
    for (let x of [-1, 1])
      h(
        T,
        x * (W / 2 - 0.106),
        0.483,
        0.014,
        0.212,
        0.53,
        0.92,
        0.09,
        "#dfcaa8",
      );
    let M = ["#a68cad", "#a0a957", "#dccfbd", "#7d586e", "#b4839d"];
    for (let x = 0; x < Ee; x++) {
      let I = (x - (Ee - 1) * 0.5) * 0.62,
        O = a("花色靠垫", I, 0.726, -0.065, T);
      if (
        (O.rotation.set(-0.19, 0, x % 2 ? 0.12 : -0.15),
        h(
          O,
          0,
          0,
          0,
          0.43,
          0.425,
          0.144,
          0.069,
          x === 1 ? "#a5aa65" : "#e7dbbd",
        ),
        x !== 1)
      )
        for (let H = 0; H < 3; H++)
          for (let G = 0; G < 3; G++) {
            let ue = u(
              O,
              (H - 1) * 0.122,
              (G - 1) * 0.121,
              0.074,
              0.105,
              0.108,
              0.008,
              M[(H * 2 + G + x) % 5],
            );
            ue.rotation.z = 0.26 * (((H + G) % 3) - 1);
          }
    }
  }
  (me(-1, -2.64, 2.84, 0, 3),
    me(-3.35, -0.6, 2.25, Math.PI / 2, 2),
    l(Z, -1.55, 0.012, -0.87, 3.85, 0.023, 2.73, "#312d27"),
    l(Z, -1.55, 0.026, -0.87, 3.74, 0.009, 2.62, "#242825"));
  let we = a("白色开放式茶几", -1.45, 0, -0.82, Z);
  (h(we, 0, 0.405, 0, 1.6, 0.085, 0.79, 0.025, "#f0eddf"),
    l(we, 0, 0.105, 0, 1.48, 0.065, 0.73, "#ece9db"));
  for (let L of [-0.758, 0.758])
    l(we, L, 0.239, 0, 0.082, 0.389, 0.77, "#e5e1d5");
  for (let L = 0; L < 4; L++) {
    let k = l(
      we,
      -0.39 + L * 0.023,
      0.151 + L * 0.021,
      0.06,
      0.43,
      0.019,
      0.32,
      ["#ab8867", "#668279", "#d0c298", "#b7b4a4"][L],
    );
    k.rotation.y = L * 0.078;
  }
  (g(we, 0.48, 0.45, 0.15, "#f0e6cd"),
    d(we, -0.04, 0.467, -0.02, 0.246, 0.18, 0.04, "#ced3c2"));
  for (let L = 0; L < 8; L++) {
    let k = L * 2.4,
      W = L < 6 ? 0.13 : 0.05,
      K = -0.04 + W * Math.cos(k),
      Ee = -0.02 + W * Math.sin(k),
      T = 0.522 + (L > 5 ? 0.07 : 0);
    (u(
      we,
      K,
      T,
      Ee,
      0.137,
      0.129,
      0.137,
      ["#dc8c29", "#c15236", "#e1a12a"][L % 3],
    ),
      p(we, [K, T + 0.045, Ee], [K + 0.007, T + 0.081, Ee], 0.006, "#725232"));
  }
  function Re(L, k) {
    let W = a("边几与台灯", L, 0, k, Z);
    d(W, 0, 0.625, 0, 0.29, 0.29, 0.042, "#493a31");
    for (let K of [0, 2.094, 4.189])
      p(
        W,
        [0.24 * Math.cos(K), 0.015, 0.24 * Math.sin(K)],
        [0.21 * Math.cos(K), 0.61, 0.21 * Math.sin(K)],
        0.014,
        "#514d42",
        !0,
      );
    (d(W, 0, 0.66, 0, 0.11, 0.12, 0.034, "#948164", !0),
      d(W, 0, 0.89, 0, 0.025, 0.038, 0.44, "#96815e", !0),
      d(W, 0, 1.18, 0, 0.13, 0.214, 0.32, "#ede3c5"));
  }
  Re(0.87, -2.55);
  let Ne = a("电视、音响与矮柜", -2.82, 0, 2.33, Z);
  ((Ne.rotation.y = Math.PI - 0.18),
    h(Ne, 0, 0.44, 0, 1.86, 0.064, 0.412, 0.02, y),
    l(Ne, 0, 0.098, 0, 1.79, 0.06, 0.4, "#d8d5c7"),
    l(Ne, 0, 0.273, -0.162, 1.77, 0.344, 0.035, "#d6d4c5"));
  for (let L of [-0.875, -0.37, 0.37, 0.875])
    l(Ne, L, 0.274, 0, 0.052, 0.34, 0.39, "#ece9dc");
  for (let L of [-0.76, 0.76])
    for (let k of [-0.125, 0.125])
      d(Ne, L, 0.043, k, 0.032, 0.032, 0.086, "#777566", !0);
  (l(Ne, 0, 0.194, 0.047, 0.51, 0.083, 0.25, "#343937"),
    l(Ne, 0.14, 0.195, 0.176, 0.14, 0.01, 0.007, "#777f77"),
    _(Ne, -0.75, 0.13, 0.036, 4));
  for (let L of [-0.43, 0.43])
    (p(Ne, [L, 0.55, 0], [L - 0.078, 0.478, 0.12], 0.018, "#282e30", !0),
      p(Ne, [L, 0.55, 0], [L + 0.05, 0.478, -0.077], 0.018, "#282e30", !0));
  (h(Ne, 0, 0.91, 0, 1.21, 0.727, 0.074, 0.026, "#292e2e"),
    l(Ne, 0, 0.922, 0.04, 1.153, 0.646, 0.009, "#354347"),
    h(Ne, 0, 0.88, -0.045, 0.84, 0.38, 0.065, 0.02, "#343a38"));
  for (let L = 0; L < 10; L++)
    l(Ne, -0.277 + L * 0.06, 0.993, -0.081, 0.037, 0.015, 0.006, "#232a29");
  for (let L of [-0.756, 0.756]) {
    h(Ne, L, 0.635, 0.016, 0.172, 0.316, 0.21, 0.015, "#484842");
    for (let [k, W] of [
      [0.61, 0.056],
      [0.709, 0.032],
    ]) {
      let K = d(Ne, L, k, 0.125, W, W, 0.012, "#212626", !0);
      ((K.rotation.x = Math.PI / 2),
        u(Ne, L, k, 0.134, W * 0.69, W * 0.69, 0.016, "#595b51"));
    }
  }
  let te = a("厨房·彩砖与白色橱柜", 4.85, 0, -1.42);
  te.rotation.y = -Math.PI / 2;
  let Le = [
    "#45818b",
    "#386e79",
    "#648e83",
    "#a9b47b",
    "#547e79",
    "#719a9b",
    "#8b9a68",
    "#456984",
  ];
  l(te, 0, 1.37, 0.043, 4.86, 0.98, 0.075, "#c0bd9e");
  let Fe = [];
  for (let L = 0; L < 6; L++)
    for (let k = 0; k < 30; k++)
      Fe.push([
        -2.425 + k * 0.162,
        0.885 + L * 0.163,
        0.155,
        0.156,
        Le[(k * 5 + L * 7 + ((k * L) % 11)) % 8],
      ]);
  C(te, "蓝绿釉面马赛克", Fe, !0).position.z = 0.086;
  let ie = "#eee9db",
    le = "#d8d5c5",
    Me = "#9ca7a3";
  (l(te, 0, 0.08, 0.32, 4.81, 0.16, 0.59, "#8c8777"),
    l(te, 0, 0.486, 0.35, 4.82, 0.76, 0.64, le),
    l(te, 0, 0.893, 0.36, 4.89, 0.073, 0.73, "#d2bd9d"));
  for (let L = 0; L < 8; L++) {
    let k = -2.1 + 0.6 * L;
    L !== 5 &&
      (f(te, k, 0.484, 0.681, 0.58, 0.7, ie, "#d4d0c0"),
      f(te, k, 0.49, 0.707, 0.48, 0.57, ie, "#e1ddcf"),
      l(te, k, 0.734, 0.741, 0.125, 0.019, 0.026, Me, !0));
  }
  let Te = 0.9;
  (l(te, Te, 0.48, 0.704, 0.575, 0.68, 0.043, "#555650", !0),
    l(te, Te, 0.435, 0.732, 0.466, 0.398, 0.02, "#252d2d"),
    l(te, Te, 0.683, 0.757, 0.424, 0.027, 0.035, Me, !0));
  for (let L of [-0.17, 0.17])
    for (let k of [0.18, 0.45]) {
      let W = d(te, Te + L, 0.936, k, 0.085, 0.085, 0.013, "#373b38");
      d(te, W.position.x, 0.947, k, 0.048, 0.048, 0.012, "#67665a");
    }
  let Ie = d(te, Te - 0.16, 1.013, 0.43, 0.089, 0.087, 0.15, "#9ea29c", !0);
  (d(te, Ie.position.x, 1.095, 0.43, 0.084, 0.094, 0.022, "#666b66", !0),
    l(te, Ie.position.x, 1.113, 0.43, 0.07, 0.022, 0.022, "#4a4841"),
    l(te, Te, 2.385, 0.145, 0.33, 0.74, 0.235, Me, !0),
    l(te, Te, 2.048, 0.309, 0.75, 0.13, 0.56, Me, !0));
  for (let [L, k] of [
    [-2.4, 6],
    [1.39, 2],
  ])
    for (let W = 0; W < k; W++) {
      let K = L + 0.235 + W * 0.47;
      (l(te, K, 2.19, 0.245, 0.461, 0.804, 0.42, ie),
        f(te, K, 2.2, 0.462, 0.417, 0.733, "#a7b9ac", ie),
        l(te, K, 2.2, 0.497, 0.028, 0.616, 0.025, ie),
        l(te, K, 2.2, 0.497, 0.34, 0.031, 0.025, ie),
        l(te, K + 0.14, 1.93, 0.507, 0.018, 0.084, 0.023, Me, !0));
    }
  let Xe = -1.42;
  (l(te, Xe, 0.935, 0.38, 0.66, 0.015, 0.405, Me, !0),
    h(te, Xe, 0.943, 0.38, 0.48, 0.012, 0.29, 0.005, "#657d7c"),
    p(te, [Xe + 0.17, 0.94, 0.19], [Xe + 0.17, 1.2, 0.19], 0.018, Me, !0),
    p(te, [Xe + 0.17, 1.2, 0.19], [Xe + 0.17, 1.2, 0.35], 0.018, Me, !0),
    p(te, [Xe + 0.17, 1.2, 0.35], [Xe + 0.17, 1.13, 0.35], 0.018, Me, !0));
  for (let L = 0; L < 4; L++) {
    let k = -0.72 + L * 0.23,
      W = 0.077 + L * 0.008;
    p(te, [k, 1.68, 0.149], [k, 1.5, 0.15], 0.014, "#44392f");
    let K = d(
      te,
      k,
      1.43,
      0.15,
      W,
      W * 0.88,
      0.032,
      L % 2 ? "#994936" : "#6c6f63",
      !0,
    );
    K.rotation.x = Math.PI / 2;
  }
  p(te, [-0.85, 1.69, 0.15], [0.14, 1.69, 0.15], 0.014, Me, !0);
  for (let L = 0; L < 4; L++) {
    let k = 1.55 + L * 0.155,
      W = 0.15 + (L % 2) * 0.08;
    (d(
      te,
      k,
      0.93 + W / 2,
      0.36,
      0.058,
      0.058,
      W,
      ["#bd9a68", "#ddc68d", "#9f6450", "#a1aa75"][L],
    ),
      d(te, k, 0.94 + W, 0.36, 0.061, 0.061, 0.023, "#e3dfc6"));
  }
  m(te, -2.15, 0.94, 0.3, 0.5, "#b79973");
  let et = a("贴满冰箱贴的双门冰箱", 3.23, 0, -3.42);
  (h(et, 0, 1.01, 0, 0.83, 1.98, 0.72, 0.036, "#e2dfd2"),
    h(et, 0, 1.58, 0.361, 0.807, 0.807, 0.095, 0.034, "#f2eee1"),
    h(et, 0, 0.601, 0.361, 0.807, 1.105, 0.095, 0.034, "#eae7da"));
  for (let L of [0.99, 1.33])
    l(et, -0.32, L, 0.435, 0.033, 0.21, 0.049, "#b7bab0", !0);
  for (let L = 0; L < 11; L++) {
    let k = -0.23 + ((L * 17) % 42) * 0.011,
      W = 1.23 + ((L * 19) % 60) * 0.011,
      K = a("磁贴照片", k, W, 0.414, et);
    ((K.rotation.z = ((L % 5) - 2) * 0.091),
      l(K, 0, 0, 0, 0.09, 0.108, 0.004, "#eee8d8"),
      l(K, 0, 0.007, 0.003, 0.073, 0.073, 0.004, ee[L % 6]),
      u(
        K,
        0,
        0.055,
        0.009,
        0.022,
        0.021,
        0.011,
        ["#ac5544", "#577d79", "#bd9954"][L % 3],
      ));
  }
  let B = a("阳台旁卧室门", -4.09, 0, -3.851);
  (l(B, 0, 1.1, 0, 1.04, 2.2, 0.07, y),
    l(B, 0, 1.073, 0.045, 0.884, 2.095, 0.045, "#d8d7c9"));
  for (let L of [0.53, 1.53])
    f(B, 0, L, 0.068, 0.7, 0.83, "#dad9cd", "#eceade");
  l(B, 0.342, 1.04, 0.13, 0.122, 0.025, 0.041, "#8a8c7f", !0);
  let ge = a("圆形餐桌与布艺餐椅", 2.14, 0, -0.35),
    _e = d(ge, 0, 0.776, 0, 0.864, 0.845, 0.068, "#f4eee0", !1, 40);
  ((_e.scale.z = 0.93),
    d(ge, 0, 0.455, 0, 0.12, 0.13, 0.56, ie),
    d(ge, 0, 0.165, 0, 0.15, 0.224, 0.14, le));
  for (let L of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
    let k = h(
      ge,
      0.215 * Math.sin(L),
      0.09,
      0.215 * Math.cos(L),
      0.125,
      0.1,
      0.47,
      0.043,
      ie,
    );
    k.rotation.y = L;
  }
  for (let L = 0; L < 4; L++) {
    let k = (L * Math.PI) / 2 + 0.42,
      W = a("印花餐椅", Math.sin(k) * 0.96, 0, Math.cos(k) * 0.96, ge);
    ((W.rotation.y = k),
      h(W, 0, 0.265, 0, 0.45, 0.48, 0.46, 0.042, "#dfd7c1"),
      h(W, 0, 0.485, 0, 0.465, 0.11, 0.47, 0.04, "#e7dfca"),
      (h(W, 0, 0.735, 0.183, 0.439, 0.52, 0.091, 0.043, "#e5dec9").rotation.x =
        0.08));
    for (let K = 0; K < 6; K++)
      for (let Ee of [-1, 1]) {
        let T = ((K % 3) - 1) * 0.118,
          M = 0.63 + Math.floor(K / 3) * 0.17,
          x = u(
            W,
            T,
            M,
            0.187 + Ee * 0.054,
            0.036,
            0.076,
            0.009,
            K % 2 ? "#9d9d7d" : "#b0a88b",
          );
        x.rotation.z = 0.35 + (K % 2) * 0.75;
      }
  }
  (m(ge, 0, 0.813, -0.02, 0.4, "#d2cab4"),
    g(ge, 0.37, 0.813, 0.24, "#eee5cc"),
    g(ge, -0.38, 0.813, -0.18, "#8ea295"));
  let he = a("餐桌吊灯", 2.14, 0, -0.35);
  return (
    d(he, 0, 2.96, 0, 0.011, 0.011, 0.51, "#7f7967"),
    d(he, 0, 2.66, 0, 0.12, 0.34, 0.16, "#c7bca1", !0, 28),
    d(he, 0, 2.585, 0, 0.307, 0.308, 0.025, "#f2e8c7", !1, 28),
    m(e, -4.3, 0, 2.72, 1.22, "#c4b79b"),
    e
  );
}
