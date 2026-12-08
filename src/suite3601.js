// 3601 套间第四版房间精修模块
import { buildSuite3601Base } from "./suite3601Base.js";

export function buildSuite3601(s) {
  let e = buildSuite3601Base(s),
    t = new s.Group();
  t.name = "3601";
  let n = new Map(),
    i = new s.BoxGeometry(),
    r = new s.SphereGeometry(1, 16, 12),
    o = new Map(),
    a = "#37706a",
    c = "#2b5e59",
    l = "#efe8d6",
    u = "#b8b49e",
    d = "#957253",
    p = "#dfd6c3",
    h = "#f2eee2",
    m = "#9b8054";
  function _(S, z = t) {
    let q = new s.Group();
    return ((q.name = S), z.add(q), q);
  }
  function g(S, z = {}) {
    let q =
      typeof S == "string"
        ? `${S}/${z.roughness ?? 0.78}/${z.metalness ?? 0}/${z.emissive ?? ""}`
        : null;
    if (q && n.has(q)) return n.get(q);
    let ne = new s.MeshStandardMaterial({
      color: S,
      roughness: z.roughness ?? 0.78,
      metalness: z.metalness ?? 0,
      ...(z.emissive
        ? {
            emissive: z.emissive,
            emissiveIntensity: z.emissiveIntensity ?? 0.7,
          }
        : {}),
    });
    return (q && n.set(q, ne), ne);
  }
  function f(S, z, q, ne, Y, X, de, xe, Se = {}) {
    let Ce = new s.Mesh(i, typeof xe == "string" ? g(xe, Se) : xe);
    return (
      Ce.position.set(z, q, ne),
      Ce.scale.set(Y, X, de),
      (Ce.castShadow = !0),
      (Ce.receiveShadow = !0),
      S.add(Ce),
      Ce
    );
  }
  function b(S, z, q, ne, Y, X, de, xe, Se = {}) {
    let Ce = new s.Mesh(r, typeof xe == "string" ? g(xe, Se) : xe);
    return (
      Ce.position.set(z, q, ne),
      Ce.scale.set(Y * 0.5, X * 0.5, de * 0.5),
      (Ce.castShadow = !0),
      (Ce.receiveShadow = !0),
      S.add(Ce),
      Ce
    );
  }
  function v(S, z, q, ne, Y, X, de, xe, Se = {}, Ce = 16) {
    let Ve = `${Y}/${X}/${de}/${Ce}`;
    o.has(Ve) || o.set(Ve, new s.CylinderGeometry(Y, X, de, Ce));
    let re = new s.Mesh(o.get(Ve), typeof xe == "string" ? g(xe, Se) : xe);
    return (
      re.position.set(z, q, ne),
      (re.castShadow = !0),
      (re.receiveShadow = !0),
      S.add(re),
      re
    );
  }
  function y(S, z, q, ne, Y, X = {}) {
    let de = new s.Vector3(...z),
      xe = new s.Vector3(...q),
      Se = xe.clone().sub(de),
      Ce = Se.length(),
      Ve = v(
        S,
        (z[0] + q[0]) / 2,
        (z[1] + q[1]) / 2,
        (z[2] + q[2]) / 2,
        ne,
        ne,
        Ce,
        Y,
        X,
        12,
      );
    return (
      Ve.quaternion.setFromUnitVectors(new s.Vector3(0, 1, 0), Se.normalize()),
      Ve
    );
  }
  function A(S, z, q, ne, Y = 0, X = 1, de = t) {
    return (
      de.add(S),
      S.position.set(z, q, ne),
      S.rotation.set(0, Y, 0),
      S.scale.setScalar(X),
      S
    );
  }
  function C(S, z, q, ne = 0, Y = 1) {
    return A(e.getObjectByName(S), z, 0, q, ne, Y);
  }
  function D(S, z, q, ne, Y, X, de, xe, Se, Ce, Ve = 0) {
    let re = _("挂画", S);
    return (
      re.position.set(z, q, ne),
      (re.rotation.y = Ve),
      f(re, 0, 0, 0, Y, X, 0.026, de),
      f(re, 0, 0, 0.014, Y - 0.055, X - 0.055, 0.008, "#f3ede0"),
      f(re, 0, 0, 0.02, Y * 0.72, X * 0.72, 0.006, xe),
      b(re, Y * 0.06, X * 0.08, 0.026, Y * 0.26, X * 0.28, 0.006, Se),
      b(re, -Y * 0.08, -X * 0.1, 0.028, Y * 0.34, X * 0.18, 0.006, Ce),
      re
    );
  }
  function N(S, z, q, ne, Y = 1, X = "#c78e6e", de = null) {
    let xe = _("小盆栽", S);
    (xe.position.set(z, q, ne),
      xe.scale.setScalar(Y),
      v(xe, 0, 0.065, 0, 0.07, 0.052, 0.13, X));
    for (let Se = 0; Se < 7; Se++) {
      let Ce = Se * 2.4,
        Ve = 0.045 + (Se % 2) * 0.025,
        re = 0.15 + (Se % 3) * 0.035,
        Ae = b(
          xe,
          Math.cos(Ce) * Ve,
          re,
          Math.sin(Ce) * Ve,
          0.045,
          0.085,
          0.025,
          ["#54784d", "#6e8f56", "#829a5e"][Se % 3],
        );
      ((Ae.rotation.z = Math.cos(Ce) * 0.5),
        (Ae.rotation.x = Math.sin(Ce) * 0.5),
        de &&
          Se % 2 === 0 &&
          b(
            xe,
            Math.cos(Ce) * Ve * 0.9,
            re + 0.04,
            Math.sin(Ce) * Ve * 0.9,
            0.036,
            0.032,
            0.036,
            de,
          ));
    }
    return xe;
  }
  function E(S, z, q, ne, Y, X, de, xe, Se = !1) {
    let Ce = [],
      Ve = [],
      Ae = xe * 8;
    for (let bt = 0; bt <= 7; bt++)
      for (let ct = 0; ct <= Ae; ct++) {
        let tn = ct / Ae,
          qt = bt / 7,
          Nt = Math.cos(tn * xe * Math.PI * 2);
        if (
          (Ce.push(
            z + (tn - 0.5) * ne * (1 + 0.08 * (1 - qt)),
            0.04 + qt * Y + 0.012 * Nt * (1 - qt),
            q + de * Nt + 0.015 * Math.sin(qt * 4 + tn * 7),
          ),
          ct < Ae && bt < 7)
        ) {
          let Yt = bt * (Ae + 1) + ct;
          Ve.push(Yt, Yt + 1, Yt + Ae + 2, Yt, Yt + Ae + 2, Yt + Ae + 1);
        }
      }
    let ke = new s.BufferGeometry();
    (ke.setAttribute("position", new s.Float32BufferAttribute(Ce, 3)),
      ke.setIndex(Ve),
      ke.computeVertexNormals());
    let Ze = new s.MeshStandardMaterial({
        color: X,
        side: s.DoubleSide,
        roughness: 0.95,
        transparent: Se,
        opacity: Se ? 0.38 : 1,
        depthWrite: !Se,
      }),
      nt = new s.Mesh(ke, Ze);
    return ((nt.name = "打褶落地窗帘"), S.add(nt), nt);
  }
  let w = _("3601房间墙体与门窗"),
    U = _("3601拼板木地面"),
    F = 0.105;
  function V(
    S,
    z,
    q,
    ne,
    {
      color: Y = a,
      height: X = 2.88,
      base: de = 0,
      skirt: xe = !0,
      width: Se = F,
    } = {},
  ) {
    let Ce = q - S,
      Ve = ne - z,
      re = Math.hypot(Ce, Ve),
      Ae = f(w, (S + q) / 2, de + X / 2, (z + ne) / 2, re, X, Se, Y);
    if (((Ae.rotation.y = -Math.atan2(Ve, Ce)), xe && de === 0)) {
      let ke = f(
        w,
        Ae.position.x,
        0.064,
        Ae.position.z,
        re,
        0.128,
        Se + 0.036,
        l,
      );
      ke.rotation.y = Ae.rotation.y;
    }
    return Ae;
  }
  function Q(S, z, q, ne, Y, X, de = {}) {
    let xe = q - S,
      Se = ne - z,
      Ce = Math.hypot(xe, Se),
      Ve = (nt) => [S + (xe * nt) / Ce, z + (Se * nt) / Ce],
      re = Ve(Y),
      Ae = Ve(X);
    (Y > 0.01 && V(S, z, ...re, de), Ce - X > 0.01 && V(...Ae, q, ne, de));
    let ke = de.height ?? 2.88,
      Ze = 2.18;
    ke > Ze && V(...re, ...Ae, { ...de, base: Ze, height: ke - Ze, skirt: !1 });
    for (let nt of [Y, X])
      V(...Ve(nt - 0.033), ...Ve(nt + 0.033), {
        height: Ze,
        color: l,
        skirt: !1,
      });
    V(...re, ...Ae, { base: Ze - 0.055, height: 0.072, color: l, skirt: !1 });
  }
  let $ = [],
    ee = [],
    fe = [],
    Z = new s.Color(),
    me = [
      "#a16c50",
      "#b47a54",
      "#ae7755",
      "#ae7151",
      "#a36d4d",
      "#b37d5a",
      "#b7815e",
    ];
  function we(S, z, q, ne, Y = me) {
    let X = [];
    for (let Se = 0, Ce = q; Ce < ne - 0.005; Se++, Ce = q + Se * 0.2) {
      let Ve = Ce + 0.002,
        re = Math.min(Ce + 0.198, ne - 0.001),
        Ae = S;
      for (let ke = 0; Ae < Math.max(z(Ve), z(re)) - 0.001; ke++) {
        let Ze =
            ke === 0
              ? 0.71 + ((Se * 5) % 14) * 0.068
              : 1.49 + ((ke * 3 + Se * 7) % 10) * 0.055,
          nt = Ae + 0.002,
          bt = Ae + Ze - 0.002,
          ct = Math.min(bt, z(Ve)),
          tn = Math.min(bt, z(re));
        if (ct > nt || tn > nt) {
          let qt = [
              [nt, Ve],
              [Math.max(nt, ct), Ve],
              [Math.max(nt, tn), re],
              [nt, re],
            ],
            Nt = $.length / 3;
          Z.set(Y[(Se * 5 + ke * 3) % Y.length]);
          for (let [Yt, Yh] of qt)
            ($.push(Yt, 0.003, Yh), ee.push(Z.r, Z.g, Z.b));
          fe.push(Nt, Nt + 2, Nt + 1, Nt, Nt + 3, Nt + 2);
        }
        Ae += Ze;
      }
    }
    X.push([S, q], [z(q), q], [z(ne), ne], [S, ne]);
    let de = new s.Shape();
    (X.forEach(([Se, Ce], Ve) =>
      Ve ? de.lineTo(Se, -Ce) : de.moveTo(Se, -Ce),
    ),
      de.closePath());
    let xe = new s.Mesh(
      new s.ExtrudeGeometry(de, { depth: 0.15, bevelEnabled: !1 }),
      g("#775639"),
    );
    ((xe.rotation.x = -Math.PI / 2), (xe.position.y = -0.151), U.add(xe));
  }
  let Re = -6.3,
    Ne = -16.11,
    te = -2.3,
    Le = -10.95,
    Fe = -9.22,
    ie = -1.6,
    le = 3.7,
    Me = -8.97,
    Te = -6.39,
    Ie = -4.7,
    Xe = -1.65,
    et = -12.09;
  (we(Re, () => te, Ne, Le),
    we(Re, (S) => ie * (1 - (S - Le) / (Fe - Le)), Le, Fe),
    we(Re, () => 0, Fe, 0),
    we(0, () => le, Me, Xe, ["#b88c67", "#bc956f", "#b78d68", "#b48a69"]));
  let B = new s.BufferGeometry();
  (B.setAttribute("position", new s.Float32BufferAttribute($, 3)),
    B.setAttribute("color", new s.Float32BufferAttribute(ee, 3)),
    B.setIndex(fe),
    B.computeVertexNormals());
  let ge = new s.Mesh(
    B,
    new s.MeshStandardMaterial({ vertexColors: !0, roughness: 0.78 }),
  );
  ((ge.name = "交错铺设的柚木地板"),
    (ge.receiveShadow = !0),
    U.add(ge),
    V(Re, 0, Re, Ne),
    V(Re, Ne, te, Ne, { color: u }),
    V(te, Ne, te, Le, { color: u }),
    V(-3.54, Le, ie, Le));
  {
    let S = ie,
      z = Le,
      q = 0,
      ne = Fe,
      Y = q - S,
      X = ne - z,
      de = Math.hypot(Y, X),
      xe = (ct) => [S + (Y * ct) / de, z + (X * ct) / de],
      Se = 0.44,
      Ce = 1.9,
      Ve = 1.02,
      re = 2.4;
    (V(S, z, ...xe(Se)),
      V(...xe(Ce), q, ne),
      V(...xe(Se), ...xe(Ce), { base: 0, height: Ve }),
      V(...xe(Se), ...xe(Ce), { base: re, height: 2.88 - re, skirt: !1 }));
    let Ae = _("厨房斜角百叶窗", w),
      ke = xe((Se + Ce) / 2),
      Ze = Ce - Se;
    (Ae.position.set(ke[0], 0, ke[1]),
      (Ae.rotation.y = -Math.atan2(X, Y)),
      f(Ae, 0, Ve + 0.02, 0, Ze, 0.045, 0.12, l),
      f(Ae, 0, re - 0.02, 0, Ze, 0.045, 0.12, l));
    for (let ct of [-Ze / 2 + 0.022, Ze / 2 - 0.022])
      f(Ae, ct, (Ve + re) / 2, 0, 0.045, re - Ve, 0.12, l);
    f(Ae, 0, (Ve + re) / 2, 0, 0.032, re - Ve - 0.06, 0.065, l);
    let nt = new s.MeshStandardMaterial({
        color: "#c8dedc",
        transparent: !0,
        opacity: 0.22,
        roughness: 0.22,
        depthWrite: !1,
      }),
      bt = f(Ae, 0, (Ve + re) / 2, -0.01, Ze - 0.08, re - Ve - 0.08, 0.012, nt);
    bt.castShadow = !1;
    for (let ct = 0; ct < 14; ct++)
      f(
        Ae,
        0,
        Ve + 0.075 + ct * 0.09,
        0.028,
        Ze - 0.08,
        0.018,
        0.042,
        "#f0ece0",
      );
    (f(Ae, 0, Ve - 0.005, 0.07, Ze + 0.1, 0.042, 0.16, l),
      f(Ae, -0.26, Ve + 0.075, 0.075, 0.28, 0.11, 0.1, "#f2eee6"),
      N(Ae, -0.32, Ve + 0.06, 0.075, 0.65, "#efeae0", "#df8da1"),
      N(Ae, -0.2, Ve + 0.06, 0.075, 0.62, "#efeae0", "#ebacbc"),
      v(Ae, 0.35, Ve + 0.085, 0.08, 0.032, 0.036, 0.12, "#8bb99e"));
  }
  (V(0, Fe, 0, Me),
    V(0, Me, le, Me, { color: u }),
    V(le, Me, le, Xe, { color: u, skirt: !1 }),
    V(le, Xe, 0, Xe, { color: u }),
    Q(0, -1.65, 0, 0, 0.39, 1.41),
    f(w, -0.056, 1.44, -3.175, 0.012, 2.88, 3.05, a),
    f(w, -0.069, 0.064, -3.175, 0.022, 0.128, 3.05, l),
    f(w, -0.056, 1.44, -7.68, 0.012, 2.88, 2.58, a),
    f(w, -0.069, 0.064, -7.68, 0.022, 0.128, 2.58, l));
  function _e(S, z, q, ne, Y = 0.82, X = "#d8ceaf") {
    let de = _(S, w);
    (de.position.set(z, 0, q),
      (de.rotation.y = ne),
      f(de, Y / 2, 1.065, 0, Y, 2.1, 0.045, X));
    for (let xe of [0.54, 1.53])
      f(de, Y / 2, xe, -0.026, Y - 0.13, 0.78, 0.018, "#e8e0cc");
    f(de, Y - 0.1, 1.03, -0.061, 0.11, 0.023, 0.052, "#8d8266");
  }
  _e("通往公共楼梯的套间入口", -0.028, -0.24, 3.08, 0.95, "#dad9c8");
  let he = -5.47,
    L = -0.87;
  (V(Re, 0, he, 0),
    V(L, 0, 0, 0),
    V(he, 0, L, 0, { base: 2.64, height: 0.24, skirt: !1 }),
    f(w, (Re + he) / 2, 1.44, 0.056, he - Re, 2.88, 0.012, p),
    f(w, L / 2, 1.44, 0.056, -L, 2.88, 0.012, p),
    f(w, (he + L) / 2, 2.76, 0.056, L - he, 0.24, 0.012, p));
  let k = _("3601临阳台落地窗"),
    W = new s.MeshStandardMaterial({
      color: "#b9d4d5",
      transparent: !0,
      opacity: 0.15,
      roughness: 0.26,
      depthWrite: !1,
    }),
    K = (L - he) / 4;
  for (let S of [he, L]) f(k, S, 1.33, 0, 0.047, 2.66, 0.081, l);
  for (let S of [0.012, 2.64])
    f(k, (he + L) / 2, S, 0, L - he, 0.022, 0.087, l);
  for (let S = 0; S < 4; S++) {
    let z = he + (Math.min(S, 2) + 0.5) * K,
      q = S === 3 ? -0.065 : 0,
      ne = f(k, z, 1.31, q, K - 0.048, 2.57, 0.012, W);
    ne.castShadow = !1;
    for (let Y of [-1, 1])
      f(k, z + Y * (K / 2 - 0.023), 1.32, q, 0.046, 2.62, 0.04, l);
    for (let Y of [0.048, 2.06, 2.6]) f(k, z, Y, q, K, 0.04, 0.04, l);
    S === 3 &&
      f(k, z + K / 2 - 0.065, 0.98, q - 0.047, 0.022, 0.19, 0.037, "#8e8d76");
  }
  y(k, [-5.65, 2.68, -0.13], [-0.72, 2.68, -0.13], 0.018, m, {
    metalness: 0.55,
    roughness: 0.35,
  });
  for (let S of [-5.67, -0.7])
    b(k, S, 2.68, -0.13, 0.055, 0.055, 0.055, m, {
      metalness: 0.55,
      roughness: 0.35,
    });
  E(k, -3.77, -0.09, 3.3, 2.6, "#efe8d8", 0.022, 14, !0);
  let Ee = e
    .getObjectByName("建筑与木地板")
    .children.filter((S) => S.name === "打褶落地窗帘");
  for (let [S, z] of [
    [0, he + 0.09],
    [1, L + 0.09],
  ]) {
    let q = Ee[S === 0 ? 1 : 2].clone();
    ((q.geometry = q.geometry.clone()), q.geometry.computeBoundingBox());
    let ne = q.geometry.boundingBox.getCenter(new s.Vector3());
    (q.geometry.translate(-ne.x, 0, -ne.z),
      q.position.set(z, 0, -0.15),
      (q.scale.y = 0.96),
      k.add(q));
  }
  let T = 1.25;
  (V(0, Me, 0, Te, { color: u }),
    Q(0, Te, le, Te, 0.17, 1.12, { color: u }),
    Q(T, Te, T, Ie, 0.51, 1.44, { color: u }),
    V(T, Ie, le, Ie, { color: u }),
    Q(0, Ie, T, Ie, 0.14, 1.13, { color: u }),
    V(0, Ie, 0, Xe, { color: u }));
  {
    let Y = function (Se, Ce, Ve, re, Ae) {
        let ke = _(Se, S);
        (ke.position.set(Ce, 0, Ve),
          (ke.rotation.y = re),
          f(ke, Ae / 2, 1.06, 0, Ae, 2.1, 0.044, "#eae5d7"),
          f(ke, Ae * 0.32, 1.06, 0, 0.36, 1.84, 0.05, "#dfd9c8"),
          f(ke, Ae * 0.74, 1.08, 0, 0.15, 1.56, 0.024, ne),
          f(ke, Ae - 0.08, 1.02, 0.042, 0.1, 0.022, 0.038, "#9ea299", {
            metalness: 0.6,
            roughness: 0.3,
          }),
          f(ke, Ae - 0.08, 1.02, -0.042, 0.1, 0.022, 0.038, "#9ea299", {
            metalness: 0.6,
            roughness: 0.3,
          }));
      },
      S = _("3601三门小过厅·绿墙门扇与陈设");
    (f(S, 0.085, 1.44, Te + 0.056, 0.17, 2.88, 0.012, c),
      f(S, 1.185, 1.44, Te + 0.056, 0.13, 2.88, 0.012, c),
      f(S, 0.645, 2.53, Te + 0.056, 0.95, 0.7, 0.012, c),
      f(S, 0.085, 0.064, Te + 0.066, 0.17, 0.128, 0.018, l),
      f(S, 1.185, 0.064, Te + 0.066, 0.13, 0.128, 0.018, l),
      f(S, T - 0.056, 1.44, -6.135, 0.012, 2.88, 0.51, c),
      f(S, T - 0.056, 1.44, -4.825, 0.012, 2.88, 0.25, c),
      f(S, T - 0.056, 2.53, -5.415, 0.012, 0.7, 0.93, c),
      f(S, T - 0.066, 0.064, -6.135, 0.018, 0.128, 0.51, l),
      f(S, T - 0.066, 0.064, -4.825, 0.018, 0.128, 0.25, l),
      f(S, 0.07, 1.44, Ie - 0.056, 0.14, 2.88, 0.012, c),
      f(S, 1.19, 1.44, Ie - 0.056, 0.12, 2.88, 0.012, c),
      f(S, 0.635, 2.53, Ie - 0.056, 0.99, 0.7, 0.012, c),
      f(S, 0.07, 0.064, Ie - 0.066, 0.14, 0.128, 0.018, l),
      f(S, 1.19, 0.064, Ie - 0.066, 0.12, 0.128, 0.018, l));
    let z = Ie - Te,
      q = (Te + Ie) / 2;
    (f(S, 0, 1.44, Te, 0.13, 2.88, 0.13, l),
      f(S, 0, 1.44, Ie, 0.13, 2.88, 0.13, l),
      f(S, 0, 2.45, q, 0.14, 0.1, z + 0.13, l),
      f(S, 0, 2.69, q, 0.105, 0.38, z - 0.02, a));
    let ne = new s.MeshStandardMaterial({
      color: "#dbe5e2",
      transparent: !0,
      opacity: 0.65,
      roughness: 0.35,
    });
    (Y("小贤卧室门", 0.2, -6.42, 0.58, 0.88),
      Y("3601卫生间门", 1.28, -5.85, -Math.PI / 2 + 0.48, 0.86),
      Y("杂物间门", 0.17, -4.67, -0.52, 0.9),
      D(
        S,
        T - 0.068,
        1.56,
        -6.13,
        0.34,
        0.38,
        "#2c2d2a",
        "#ece4d5",
        "#d8866c",
        "#89a075",
        -Math.PI / 2,
      ),
      v(S, 1.05, 0.21, -6.17, 0.08, 0.12, 0.42, "#ebe5d4"),
      v(S, 1.05, 0.43, -6.17, 0.055, 0.075, 0.07, "#ebe5d4"));
    for (let Se = 0; Se < 7; Se++) {
      let Ce = Se * 0.9;
      (y(
        S,
        [1.05, 0.45, -6.17],
        [
          1.05 + 0.12 * Math.cos(Ce),
          1.15 + (Se % 3) * 0.12,
          -6.17 + 0.1 * Math.sin(Ce),
        ],
        0.005,
        "#87755f",
      ),
        Se % 2 === 0 &&
          b(
            S,
            1.05 + 0.09 * Math.cos(Ce),
            0.58,
            -6.17 + 0.08 * Math.sin(Ce),
            0.07,
            0.06,
            0.07,
            "#f4f1e6",
          ));
    }
    let X = _("过厅白色玻璃台面边柜", S);
    (X.position.set(-1.12, 0, -5.54),
      (X.rotation.y = -Math.PI / 2),
      f(X, 0, 0.28, 0, 1.14, 0.56, 0.34, h),
      f(X, -0.43, 0.66, 0, 0.26, 0.22, 0.32, h),
      f(X, 0.43, 0.66, 0, 0.26, 0.22, 0.32, h),
      f(X, 0, 0.57, 0, 0.62, 0.025, 0.3, "#e0d9c8"));
    for (let Se = 0; Se < 4; Se++)
      v(
        X,
        -0.08 + Se * 0.065,
        0.64,
        0,
        0.042,
        0.042,
        0.04,
        ["#c95c52", "#467d99", "#d49e47", "#598b6c"][Se],
        {},
        12,
      ).rotation.x = Math.PI / 2;
    let de = new s.MeshStandardMaterial({
        color: "#c6ded9",
        transparent: !0,
        opacity: 0.45,
        roughness: 0.12,
        metalness: 0.1,
        depthWrite: !1,
      }),
      xe = f(X, 0, 0.8, 0, 1.18, 0.024, 0.38, de);
    ((xe.castShadow = !1), v(X, -0.42, 0.92, 0, 0.055, 0.048, 0.22, de));
    for (let Se = 0; Se < 4; Se++)
      (y(
        X,
        [-0.42, 0.86, 0],
        [
          -0.42 + (Se - 1.5) * 0.025,
          1.14 + (Se % 2) * 0.04,
          ((Se % 2) - 0.5) * 0.03,
        ],
        0.005,
        "#5e7f4c",
      ),
        b(
          X,
          -0.42 + (Se - 1.5) * 0.025,
          1.15 + (Se % 2) * 0.04,
          ((Se % 2) - 0.5) * 0.03,
          0.04,
          0.06,
          0.035,
          "#f7f3e6",
        ));
    (b(X, -0.23, 0.86, 0, 0.13, 0.09, 0.13, "#f2eee3"),
      f(X, -0.02, 0.9, 0, 0.18, 0.15, 0.02, "#7b8486"),
      f(X, -0.02, 0.9, 0.012, 0.14, 0.11, 0.006, "#9b7c68"),
      N(X, 0.18, 0.81, 0, 0.72, "#f2eee4"),
      v(X, 0.41, 0.89, 0, 0.048, 0.054, 0.15, "#3f4b48"),
      v(X, 0.41, 0.98, 0, 0.025, 0.048, 0.04, "#3f4b48"));
  }
  Q(Re, et, te, et, 1.48, 2.52, { color: u });
  let M = _("后部私区·内部布局推定");
  f(
    M,
    (Re + te) / 2,
    0.193,
    (Ne + et) / 2,
    te - Re - 0.095,
    0.38,
    et - Ne - 0.095,
    "#ba9671",
  );
  for (let S = 0; S < 3; S++)
    f(
      M,
      Re + 2,
      0.064 * (S + 1),
      et + 0.675 - S * 0.27,
      1.02,
      0.128 * (S + 1),
      0.275,
      "#b99978",
    );
  let I = e
    .getObjectByName("客厅·双沙发与白茶几")
    .children.filter((S) => S.name === "奶油色布艺沙发");
  (A(I[0], -3.55, 0, -0.67, Math.PI, 0.898),
    A(I[1], -1.79, 0, -2.53, -Math.PI / 2, 0.89));
  let O = _("3601会客区地毯");
  (f(O, -3.37, 0.016, -2.23, 3.56, 0.025, 2.62, "#363731"),
    f(O, -3.37, 0.031, -2.23, 3.46, 0.009, 2.52, "#272b28"),
    C("白色开放式茶几", -3.53, -2.04, 0, 0.96),
    C("边几与台灯", -5.28, -0.68, 0, 0.91),
    C("电视、音响与矮柜", -3.55, -4.34, 0, 0.98));
  {
    let S = _("3601西南角立式空调");
    (S.position.set(-5.96, 0, -0.44),
      (S.rotation.y = 0.28),
      f(S, 0, 0.89, 0, 0.46, 1.78, 0.32, "#eae7dc"),
      f(S, 0, 0.04, 0, 0.48, 0.08, 0.34, "#d2cec1"),
      f(S, 0, 1.48, 0.163, 0.36, 0.36, 0.012, "#464a49"));
    for (let z = 0; z < 6; z++)
      f(S, 0, 1.34 + z * 0.055, 0.171, 0.33, 0.014, 0.008, "#b7b5aa");
    (f(S, 0, 0.62, 0.163, 0.1, 0.64, 0.012, "#323736"),
      f(S, 0, 1.22, 0.163, 0.18, 0.04, 0.01, "#5d7d82"));
  }
  {
    let S = _("3601东墙暖橙灯带壁龛与白边柜");
    (f(S, -0.098, 2.47, -3.15, 0.095, 0.09, 2.6, l),
      f(S, -0.098, 0.1, -3.15, 0.095, 0.09, 2.6, l),
      f(S, -0.098, 1.285, -1.895, 0.095, 2.45, 0.09, l),
      f(S, -0.098, 1.285, -4.405, 0.095, 2.45, 0.09, l));
    for (let ne = 0; ne < 11; ne++)
      f(
        S,
        -0.07,
        0.24 + ne * 0.2,
        -3.15,
        0.018,
        0.194,
        2.42,
        ne % 2 ? "#bd6e52" : "#c97b5d",
      );
    let z = { emissive: "#ffbe7a", emissiveIntensity: 0.72, roughness: 0.3 };
    (f(S, -0.105, 2.41, -3.15, 0.02, 0.024, 2.4, "#ffe8c6", z),
      f(S, -0.105, 1.285, -1.955, 0.02, 2.24, 0.024, "#ffe8c6", z),
      f(S, -0.105, 1.285, -4.345, 0.02, 2.24, 0.024, "#ffe8c6", z),
      f(S, -0.26, 0.31, -3.15, 0.36, 0.62, 2.2, h),
      f(S, -0.26, 0.635, -3.15, 0.39, 0.042, 2.25, "#f7f3e8"));
    for (let ne of [-0.68, 0, 0.68])
      (f(S, -0.43, 0.3, -3.15 + ne, 0.03, 0.46, 0.62, "#5d564e"),
        f(S, -0.445, 0.3, -3.15 + ne, 0.015, 0.42, 0.56, "#cfd9d4"));
    (f(S, -0.28, 0.69, -3.85, 0.18, 0.12, 0.26, "#3d6b82"),
      v(S, -0.28, 0.72, -2.65, 0.045, 0.065, 0.18, "#ba473a"),
      v(S, -0.26, 0.68, -2.35, 0.075, 0.09, 0.045, h),
      v(S, -0.26, 0.81, -2.35, 0.024, 0.032, 0.22, h),
      v(S, -0.26, 1.02, -2.35, 0.085, 0.13, 0.22, "#527e96"));
    for (let ne = 0; ne < 4; ne++)
      f(
        S,
        -0.26,
        1.02,
        -2.35 + (ne - 1.5) * 0.048,
        0.19,
        0.2,
        0.022,
        "#d99557",
      );
    (N(S, -0.26, 0.65, -3.52, 0.78, "#c8b59a"),
      f(S, -0.17, 1.98, -3.35, 0.2, 0.045, 1.35, h),
      f(S, -0.17, 1.54, -2.85, 0.2, 0.045, 1.45, h),
      f(S, -0.17, 1.12, -3.45, 0.2, 0.045, 1.2, h),
      f(S, -0.17, 2.04, -3.32, 0.1, 0.06, 0.34, "#2b4d78"),
      f(S, -0.17, 2.1, -3.34, 0.08, 0.06, 0.22, "#f2eee5"),
      f(S, -0.17, 2.05, -2.9, 0.09, 0.09, 0.12, "#2a2d2e"),
      f(S, -0.17, 2.07, -3.78, 0.06, 0.13, 0.11, "#c43b33"),
      v(S, -0.17, 1.58, -2.28, 0.04, 0.05, 0.04, "#383a3a"),
      b(S, -0.17, 1.69, -2.28, 0.16, 0.16, 0.16, "#377ca3"),
      (v(S, -0.17, 1.66, -2.52, 0.075, 0.075, 0.018, "#b58b4e").rotation.z =
        Math.PI / 2));
    let q = ["#9f4c36", "#47656d", "#d6ba84", "#6e7d4b", "#494e50"];
    for (let ne = 0; ne < 5; ne++)
      f(
        S,
        -0.17,
        1.67,
        -2.72 - ne * 0.055,
        0.14,
        0.19,
        0.042,
        q[ne],
      ).rotation.x = 0.12;
    (f(S, -0.17, 1.62, -3.3, 0.15, 0.11, 0.22, "#ece8dc"),
      f(S, -0.17, 1.74, -3.3, 0.15, 0.11, 0.22, "#f5f1e7"),
      N(S, -0.17, 1.14, -3.12, 0.68, "#b88868"),
      f(S, -0.17, 1.2, -3.7, 0.14, 0.12, 0.22, "#dc9996"),
      f(S, -0.062, 1.32, -1.5, 0.016, 0.09, 0.15, "#f0ece0"));
  }
  {
    let S = _("照片墙与白色书架楼梯·1比1比例"),
      z = -6.245,
      q = 0.34,
      ne = 1.92 / 9,
      Y = 0.72,
      X = ["#9b4a36", "#50656a", "#dec797", "#79854d", "#464b4c", "#bd854d"];
    for (let re = 0; re < 9; re++) {
      let Ae = -1.75 - re * q,
        ke = (re + 1) * ne;
      if ((f(S, z + Y / 2, ke / 2, Ae - q / 2, Y, ke, q - 0.005, h), re >= 2)) {
        let Ze = re >= 6 ? ne * (re - 3) : 0.16;
        if (
          (f(
            S,
            z + Y + 0.003,
            Ze + 0.16,
            Ae - q / 2,
            0.01,
            0.26,
            q - 0.06,
            "#9e9788",
          ),
          f(S, z + Y + 0.01, Ze + 0.03, Ae - q / 2, 0.024, 0.024, q - 0.05, h),
          re % 2 === 0)
        )
          for (let nt = 0; nt < 3; nt++)
            f(
              S,
              z + Y - 0.05,
              Ze + 0.14,
              Ae - 0.08 - nt * 0.065,
              0.12,
              0.21,
              0.045,
              X[(re + nt) % 6],
            );
        else
          v(
            S,
            z + Y - 0.05,
            Ze + 0.12,
            Ae - q / 2,
            0.055,
            0.072,
            0.14,
            "#b48d61",
          );
      }
    }
    f(S, -6.02, 0.76, -1.4, 0.36, 1.52, 0.36, h);
    for (let re of [0.42, 0.86, 1.28])
      f(S, -5.92, re, -1.4, 0.2, 0.035, 0.32, "#5d564e");
    (v(S, -6.06, 0.02, -1, 0.14, 0.15, 0.03, "#3e413e"),
      y(S, [-6.06, 0.03, -1], [-6.06, 1.72, -1], 0.016, "#444845"));
    for (let re of [0, 1.5, 3.1, 4.7])
      y(
        S,
        [-6.06, 1.62, -1],
        [-6.06 + 0.14 * Math.cos(re), 1.72, -1 + 0.14 * Math.sin(re)],
        0.009,
        "#444845",
      );
    let de = ["#9f8166", "#596e72", "#9d735d", "#a89771", "#73796e", "#937869"],
      xe = 0;
    for (let re = 0; re < 8; re++) {
      let Ae = -1.45 - re * 0.45,
        ke = Math.max(0, (-1.75 - Ae) / q) * ne;
      for (let Ze = 0; Ze < 4; Ze++) {
        let nt = 0.92 + Ze * 0.46 + (re % 3) * 0.04;
        if (nt < ke + 0.42 || nt > 2.68 || (re + Ze) % 7 === 0) continue;
        let bt = (re + Ze) % 3 === 0 ? 0.34 : 0.27,
          ct = (re + Ze) % 3 === 0 ? 0.25 : 0.33;
        (D(
          S,
          z + 0.016,
          nt,
          Ae,
          bt,
          ct,
          h,
          de[xe % 6],
          "#d6b392",
          "#546456",
          Math.PI / 2,
        ),
          xe++);
      }
    }
    let Se = 8.35 - 4.81,
      Ce = -(4.81 + 8.35) / 2;
    f(S, z + 0.39, 1.87, Ce, 0.78, 0.1, Se, h);
    for (let re of [-5, -6.7, -8.25])
      f(S, z + 0.72, 0.91, re, 0.068, 1.82, 0.068, h);
    f(S, z + 0.745, 2.66, Ce, 0.055, 0.052, Se, h);
    for (let re = 0; re <= 17; re++)
      f(
        S,
        z + 0.745,
        2.29,
        -4.85 - (re * (Se - 0.08)) / 17,
        0.032,
        0.7,
        0.032,
        h,
      );
    f(S, z + 0.39, 2.66, -8.32, 0.76, 0.052, 0.055, h);
    for (let re = 0; re < 4; re++)
      f(S, z + 0.14 + re * 0.2, 2.29, -8.32, 0.032, 0.7, 0.032, h);
    let Ve = -6.3;
    (f(S, z + 0.022, 2.4, Ve - 0.47, 0.065, 0.96, 0.065, l),
      f(S, z + 0.022, 2.4, Ve + 0.47, 0.065, 0.96, 0.065, l),
      f(S, z + 0.035, 2.4, Ve, 0.04, 0.94, 0.88, "#dad8cb"),
      f(S, z + 0.052, 2.3, Ve, 0.018, 0.58, 0.68, "#e8e4d7"),
      f(S, z + 0.068, 2.82, Ve + 0.34, 0.035, 0.022, 0.1, "#8d8f82", {
        metalness: 0.55,
        roughness: 0.32,
      }),
      f(S, z + 0.12, 1.32, -7.85, 0.24, 0.042, 1.35, d),
      N(S, z + 0.12, 1.34, -7.45, 0.7, h),
      N(S, z + 0.12, 1.34, -7.75, 0.65, h),
      f(S, z + 0.12, 1.4, -8.25, 0.14, 0.12, 0.18, "#b75546"),
      D(
        S,
        z + 0.016,
        1.32,
        -6.85,
        0.26,
        0.3,
        "#7c6148",
        "#e8dfd0",
        "#b98c66",
        "#5f7468",
        Math.PI / 2,
      ));
  }
  C("盆栽", Re + 0.62, -8.9, 0, 0.78);
  {
    let S = _("3601餐区地面与餐桌道具");
    (f(S, -3.12, 0.006, -7.52, 2.55, 0.005, 2.85, "#d4ccb8"),
      f(S, -3.12, 0.009, -7.52, 2.45, 0.004, 2.75, "#c8beaa"));
  }
  let H = C("圆形餐桌与布艺餐椅", -3.12, -7.52, 0, 1),
    G = H.children.find(
      (S) => S.isMesh && S.geometry.type === "CylinderGeometry",
    );
  ((G.scale.x = 0.86),
    (G.scale.z = 0.94),
    H.children
      .filter((S) => S.name === "印花餐椅")
      .forEach((S) => {
        ((S.position.x *= 0.91), (S.position.z *= 0.91));
      }));
  {
    let S = _("餐桌餐具摆件");
    S.position.set(-3.12, 0, -7.52);
    for (let [q, ne] of [
      [-0.26, 0.34],
      [0.28, 0.22],
      [-0.18, -0.34],
      [0.26, -0.28],
    ])
      (v(S, q, 0.815, ne, 0.118, 0.09, 0.018, "#6d8b96"),
        v(S, q, 0.822, ne, 0.096, 0.082, 0.01, "#f6f2e8"));
    (v(S, 0.06, 0.825, 0.16, 0.09, 0.065, 0.024, "#6d8b96"),
      b(S, 0.06, 0.845, 0.16, 0.09, 0.035, 0.06, "#d8a156"));
    for (let [q, ne] of [
      [-0.44, 0.16],
      [0.42, -0.1],
    ])
      v(S, q, 0.865, ne, 0.032, 0.032, 0.1, "#2c6eb5");
    let z = new s.MeshStandardMaterial({
      color: "#cce6ea",
      transparent: !0,
      opacity: 0.48,
      roughness: 0.12,
      depthWrite: !1,
    });
    (v(S, -0.15, 0.91, -0.08, 0.045, 0.055, 0.19, z),
      v(S, -0.15, 0.87, -0.08, 0.04, 0.048, 0.1, "#9ecbe0"));
  }
  (C("餐桌吊灯", -3.12, -7.52, 0, 1),
    C("贴满冰箱贴的双门冰箱", -0.44, -7.54, -Math.PI / 2, 0.97));
  {
    let S = _("厨房东墙饮水机与铁艺花架");
    (f(S, -0.44, 2.04, -7.54, 0.44, 0.19, 0.46, "#b99567"),
      f(S, -0.26, 0.48, -6.94, 0.32, 0.96, 0.32, "#f2eee4"),
      f(S, -0.42, 0.62, -6.94, 0.012, 0.22, 0.22, "#d9dfd9"));
    let z = new s.MeshStandardMaterial({
      color: "#a4d3ea",
      transparent: !0,
      opacity: 0.55,
      roughness: 0.18,
      depthWrite: !1,
    });
    v(S, -0.26, 1.16, -6.94, 0.12, 0.12, 0.38, z);
    for (let q of [-0.15, 0.15])
      for (let ne of [-0.14, 0.14])
        y(
          S,
          [-0.24 + ne, 0, -6.58 + q],
          [-0.24 + ne, 1.22, -6.58 + q],
          0.01,
          "#323534",
        );
    for (let q of [0.16, 0.58, 1.02])
      f(S, -0.24, q, -6.58, 0.3, 0.022, 0.32, "#3c403e");
    (N(S, -0.24, 1.04, -6.58, 0.75, "#c78868", "#df7ca3"),
      f(S, -0.24, 0.68, -6.58, 0.22, 0.16, 0.24, "#486b82"),
      D(
        S,
        -0.066,
        1.72,
        -6.68,
        0.32,
        0.4,
        h,
        "#edf0e8",
        "#4f7796",
        "#88a274",
        -Math.PI / 2,
      ));
  }
  {
    let Y = function (re, Ae, ke, Ze) {
        let nt = new s.Shape();
        (re.forEach(([tn, qt], Nt) =>
          Nt ? nt.lineTo(tn, -qt) : nt.moveTo(tn, -qt),
        ),
          nt.closePath());
        let bt = new s.ExtrudeGeometry(nt, {
            depth: ke - Ae,
            bevelEnabled: !1,
          }),
          ct = new s.Mesh(bt, typeof Ze == "string" ? g(Ze) : Ze);
        return (
          (ct.rotation.x = -Math.PI / 2),
          (ct.position.y = Ae),
          (ct.castShadow = !0),
          (ct.receiveShadow = !0),
          S.add(ct),
          ct
        );
      },
      xe = function (re, Ae, ke, Ze) {
        let nt = _("厨柜段", S),
          bt = ke - re,
          ct = Ze - Ae;
        return (
          nt.position.set(re, 0, Ae),
          (nt.rotation.y = -Math.atan2(ct, bt)),
          { g: nt, len: Math.hypot(bt, ct) }
        );
      },
      Se = function (re, Ae, ke) {
        (f(re, Ae, 0.5, 0.605, ke - 0.04, 0.66, 0.024, "#f2eee2"),
          f(re, Ae, 0.5, 0.62, ke - 0.12, 0.54, 0.014, "#e4dfd0"),
          f(re, Ae, 0.74, 0.636, 0.11, 0.018, 0.024, de, {
            metalness: 0.6,
            roughness: 0.3,
          }));
      },
      Ce = function (re, Ae, ke) {
        (f(re, Ae, 2.2, 0.21, ke, 0.78, 0.38, "#f2eee2"),
          f(re, Ae, 2.2, 0.41, ke - 0.05, 0.7, 0.022, "#a7b9ac"),
          f(re, Ae, 2.2, 0.426, 0.022, 0.66, 0.014, "#f2eee2"),
          f(re, Ae, 2.2, 0.426, ke - 0.08, 0.024, 0.014, "#f2eee2"),
          f(re, Ae + ke * 0.32, 1.94, 0.436, 0.016, 0.075, 0.02, de, {
            metalness: 0.6,
            roughness: 0.3,
          }));
      },
      Ve = function (re, Ae, ke, Ze, nt, bt, ct) {
        let tn = (ke - Ae) / bt,
          qt = (nt - Ze) / ct;
        f(
          re,
          (Ae + ke) / 2,
          (Ze + nt) / 2,
          0.018,
          ke - Ae,
          nt - Ze,
          0.016,
          "#c0bd9e",
        );
        for (let Nt = 0; Nt < ct; Nt++)
          for (let Yt = 0; Yt < bt; Yt++)
            f(
              re,
              Ae + (Yt + 0.5) * tn,
              Ze + (Nt + 0.5) * qt,
              0.029,
              tn - 0.006,
              qt - 0.006,
              0.008,
              X[(Yt * 5 + Nt * 7 + ((Yt * Nt) % 11)) % 8],
            );
      },
      S = _("折角厨房·无缝台面与蓝绿方砖"),
      z = [
        [-3.54, -10.9],
        [-1.625, -10.9],
        [-0.0525, -9.199],
        [-0.0525, -8],
      ],
      q = [
        [-0.65, -8],
        [-0.65, -8.965],
        [-1.884, -10.3],
        [-3.54, -10.3],
      ],
      ne = [
        [-0.67, -7.98],
        [-0.67, -8.955],
        [-1.896, -10.28],
        [-3.54, -10.28],
      ];
    (Y([...z, ...q], 0, 0.14, "#8c8777"),
      Y([...z, ...q], 0.14, 0.85, "#e6e2d5"),
      Y([...z, ...ne], 0.85, 0.91, "#d4c0a0"));
    let X = [
        "#38727d",
        "#45818b",
        "#648e83",
        "#a9b47b",
        "#547e79",
        "#719a9b",
        "#8b9a68",
        "#456984",
      ],
      de = "#9ca7a3";
    {
      let { g: re } = xe(-3.54, -10.9, -1.625, -10.9);
      Se(re, 0.32, 0.56);
      let Ae = 0.94;
      (f(re, Ae, 0.49, 0.605, 0.56, 0.66, 0.03, "#555650", {
        metalness: 0.5,
        roughness: 0.35,
      }),
        f(re, Ae, 0.45, 0.624, 0.45, 0.38, 0.016, "#252d2d"),
        f(re, Ae, 0.69, 0.638, 0.4, 0.024, 0.028, de, {
          metalness: 0.6,
          roughness: 0.3,
        }),
        f(re, Ae, 0.92, 0.35, 0.58, 0.025, 0.42, "#262b2a"));
      for (let ke of [-0.15, 0.15])
        for (let Ze of [0.23, 0.46])
          v(re, Ae + ke, 0.938, Ze, 0.075, 0.075, 0.012, "#444845");
      (v(re, Ae - 0.15, 1.01, 0.44, 0.082, 0.08, 0.13, "#a1a59f", {
        metalness: 0.65,
        roughness: 0.3,
      }),
        f(re, Ae, 2.39, 0.14, 0.32, 0.76, 0.22, de, {
          metalness: 0.65,
          roughness: 0.3,
        }),
        f(re, Ae, 2.04, 0.28, 0.72, 0.12, 0.52, de, {
          metalness: 0.65,
          roughness: 0.3,
        }),
        Se(re, 1.52, 0.52),
        Ve(re, 0.04, 1.82, 0.91, 1.82, 11, 6),
        Ce(re, 0.3, 0.48),
        Ce(re, 1.52, 0.46),
        f(re, 0.3, 1.81, 0.24, 0.46, 0.016, 0.03, "#ffdfab", {
          emissive: "#ffcf8c",
          emissiveIntensity: 0.6,
        }),
        f(re, 1.52, 1.81, 0.24, 0.44, 0.016, 0.03, "#ffdfab", {
          emissive: "#ffcf8c",
          emissiveIntensity: 0.6,
        }),
        y(re, [0.08, 1.67, 0.065], [0.58, 1.67, 0.065], 0.012, de, {
          metalness: 0.65,
          roughness: 0.3,
        }));
      for (let ke = 0; ke < 3; ke++) {
        let Ze = 0.16 + ke * 0.17,
          nt = 0.068 + ke * 0.01;
        (y(re, [Ze, 1.67, 0.068], [Ze, 1.5, 0.068], 0.01, "#3e362e"),
          (v(re, Ze, 1.42, 0.068, nt, nt * 0.86, 0.025, "#9e3a2d", {
            metalness: 0.4,
            roughness: 0.35,
          }).rotation.x = Math.PI / 2));
      }
    }
    {
      let { g: re, len: Ae } = xe(-1.625, -10.9, -0.0525, -9.199);
      for (let Ze = 0; Ze < 4; Ze++) Se(re, 0.28 + Ze * 0.52, 0.5);
      (Ve(re, 0.08, 0.4, 0.91, 1.82, 2, 6),
        Ve(re, 0.4, 1.9, 0.91, 1.02, 9, 1),
        Ve(re, 1.9, Ae - 0.06, 0.91, 1.82, 2, 6));
      let ke = 1.16;
      (f(re, ke, 0.915, 0.36, 0.72, 0.014, 0.42, de, {
        metalness: 0.65,
        roughness: 0.3,
      }),
        f(re, ke - 0.16, 0.924, 0.36, 0.28, 0.012, 0.3, "#5e7473"),
        f(re, ke + 0.16, 0.924, 0.36, 0.28, 0.012, 0.3, "#5e7473"),
        y(re, [ke, 0.92, 0.17], [ke, 1.18, 0.17], 0.015, de, {
          metalness: 0.65,
          roughness: 0.3,
        }),
        y(re, [ke, 1.18, 0.17], [ke, 1.18, 0.31], 0.015, de, {
          metalness: 0.65,
          roughness: 0.3,
        }),
        y(re, [ke, 1.18, 0.31], [ke, 1.11, 0.31], 0.015, de, {
          metalness: 0.65,
          roughness: 0.3,
        }),
        f(re, 0.55, 0.94, 0.36, 0.28, 0.04, 0.24, de, {
          metalness: 0.5,
          roughness: 0.35,
        }));
      for (let Ze = 0; Ze < 4; Ze++)
        v(
          re,
          0.47 + Ze * 0.05,
          1.01,
          0.36,
          0.08,
          0.08,
          0.012,
          "#f4f0e4",
        ).rotation.z = Math.PI / 2;
    }
    {
      let { g: re } = xe(-0.0525, -9.199, -0.0525, -8);
      (Se(re, 0.32, 0.52),
        Se(re, 0.88, 0.52),
        Ve(re, 0.04, 1.16, 0.91, 1.82, 7, 6),
        Ce(re, 0.36, 0.44),
        Ce(re, 0.84, 0.44),
        f(re, 0.6, 1.81, 0.24, 0.88, 0.016, 0.03, "#ffdfab", {
          emissive: "#ffcf8c",
          emissiveIntensity: 0.6,
        }),
        v(re, 0.26, 1, 0.34, 0.11, 0.11, 0.17, "#f3efe5"),
        v(re, 0.26, 1.09, 0.34, 0.1, 0.08, 0.03, "#565a58"),
        v(re, 0.52, 1.01, 0.32, 0.075, 0.085, 0.19, "#f1ede3"));
      for (let Ae = 0; Ae < 3; Ae++)
        v(
          re,
          0.76 + Ae * 0.11,
          0.97,
          0.36,
          0.04,
          0.04,
          0.11,
          ["#728f81", "#dbb05b", "#b46b47"][Ae],
        );
      for (let Ae = 0; Ae < 3; Ae++)
        v(re, 0.8 + Ae * 0.09, 0.96, 0.52, 0.032, 0.028, 0.08, "#f3efe4");
    }
  }
  let ue = _("小贤卧室·一季房间位置");
  function se(S, z, q, ne, Y, X, de) {
    (f(S, z, ne + 0.13, q, Y, 0.23, X, "#846347"),
      f(S, z, ne + 0.31, q, Y - 0.035, 0.19, X - 0.035, "#e8dfcb"),
      f(S, z, ne + 0.417, q + 0.21, Y - 0.029, 0.039, X - 0.45, de),
      f(S, z, ne + 0.441, q - 0.24, Y - 0.033, 0.014, 0.1, "#cacaad"),
      b(S, z, ne + 0.46, q - X * 0.36, Y * 0.73, 0.13, 0.31, "#f5efdf"),
      f(S, z, ne + 0.49, q - X * 0.5, Y + 0.035, 0.79, 0.085, "#987759"));
  }
  function be(S, z, q, ne = 0.8) {
    f(S, z, 0.755, q, ne, 0.062, 0.44, d);
    for (let Y of [-1, 1])
      for (let X of [-1, 1])
        f(
          S,
          z + Y * (ne / 2 - 0.06),
          0.374,
          q + X * 0.16,
          0.045,
          0.744,
          0.045,
          "#766958",
        );
    (f(S, z, 0.804, q, 0.21, 0.029, 0.15, "#738a80"),
      f(S, z, 0.822, q, 0.185, 0.01, 0.13, "#e3d9b9"),
      f(S, z, 0.377, q + 0.37, 0.345, 0.09, 0.33, "#938271"));
    for (let Y of [-0.12, 0.12])
      for (let X of [-0.12, 0.12])
        f(S, z + Y, 0.18, q + 0.37 + X, 0.036, 0.36, 0.036, "#786b58");
  }
  let ye = _("单人床", ue);
  (ye.position.set(2.1, 0, -8),
    (ye.rotation.y = Math.PI / 2),
    se(ye, 0, 0, 0, 1.2, 2, "#a0aa91"),
    f(ue, 0.32, 0.91, -8.28, 0.49, 1.82, 1.12, d));
  for (let S of [-8.53, -8.03])
    f(ue, 0.576, 0.94, S, 0.021, 1.68, 0.46, "#b09270");
  f(ue, 1.07, 0.245, -8.6, 0.48, 0.47, 0.42, "#a68d70");
  let oe = _("3601卫生间");
  (f(
    oe,
    (le + T) / 2,
    0.019,
    (Te + Ie) / 2,
    le - T - 0.11,
    0.028,
    Ie - Te - 0.11,
    "#b3c7be",
  ),
    f(oe, 2.15, 0.42, -6.107, 0.69, 0.84, 0.44, "#e4ddd0"),
    b(oe, 2.15, 0.85, -6.1, 0.64, 0.08, 0.39, "#f6f0df"),
    b(oe, 2.15, 0.876, -6.1, 0.39, 0.035, 0.24, "#b1c7c2"),
    f(oe, 2.15, 1.41, Te + 0.066, 0.62, 0.5, 0.025, "#b9c8bc"),
    f(oe, 3.14, 0.54, -4.855, 0.35, 0.54, 0.18, "#eae8db"),
    b(oe, 3.14, 0.335, -5.095, 0.42, 0.37, 0.6, "#f7f2e5"),
    b(oe, 3.14, 0.512, -5.095, 0.25, 0.027, 0.32, "#b5c5bc"),
    f(oe, 3.2, 0.033, -5.88, 0.82, 0.04, 0.82, "#dfded2"),
    f(oe, 3.2, 1.64, Te + 0.09, 0.033, 0.58, 0.03, "#9eaaa8"),
    b(oe, 3.2, 1.94, Te + 0.19, 0.12, 0.032, 0.12, "#a3aaa4"));
  let ve = _("杂物间·储物架与收纳箱"),
    Ge = _("杂物间沿墙柜架", ve);
  function Ue(S, z, q, ne) {
    let Y = _("木质格柜", Ge);
    (Y.position.set(S, 0, z), (Y.rotation.y = q));
    let X = ne * 0.49;
    f(Y, 0, 0.96, -0.16, X, 1.91, 0.045, "#987a53");
    for (let xe = 0; xe <= ne; xe++)
      f(Y, -X / 2 + xe * 0.49, 0.96, 0, 0.034, 1.91, 0.36, "#b09670");
    for (let xe of [0.11, 0.59, 1.07, 1.54, 1.91])
      f(Y, 0, xe, 0, X, 0.036, 0.36, "#b29773");
    let de = ["#8f9c92", "#c69a68", "#996b4f", "#666f6c"];
    for (let xe = 0; xe < ne; xe++) {
      let Se = -X / 2 + (xe + 0.5) * 0.49;
      (f(Y, Se, 0.332, 0.008, 0.41, 0.39, 0.345, "#ab8862"),
        f(Y, Se, 0.338, 0.189, 0.075, 0.034, 0.012, "#766247"),
        xe % 3 !== 1 && f(Y, Se, 0.735, 0.021, 0.34, 0.24, 0.28, de[xe % 4]),
        xe % 2 === 0 &&
          f(Y, Se, 1.187, 0.01, 0.35, 0.19, 0.27, de[(xe + 1) % 4]));
    }
  }
  (Ue(1.89, -1.92, Math.PI, 6), Ue(0.253, -3.11, Math.PI / 2, 3));
  let Pe = _("杂物间工作台", ve);
  (Pe.position.set(2.05, 0, -4.39),
    be(Pe, 0, 0, 1.08),
    f(ve, 3.34, 0.51, -2.78, 0.46, 1.02, 0.51, "#b19a79"),
    se(M, -5.45, -14.62, 0.384, 1.2, 2, "#b5a38a"),
    f(M, -2.71, 1.29, -14.82, 0.59, 1.81, 1.47, "#b19b7d"));
  let He = _("简化书桌", M);
  return (He.position.set(-3.82, 0.384, -15.79), be(He, 0, 0, 1.1), t);
}
