// 爱情公寓 · 双套间第四版（房间精修）主入口
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { buildSuite3601 } from "./suite3601.js";
import { buildSuite3602 } from "./suite3602.js";
import {
  buildSharedStairs,
  buildSharedBalcony,
  applyFloorLabels,
} from "./sharedStructures.js";

const byId = (id) => document.getElementById(id);

async function initApartmentViewer() {
  let s = new THREE.Scene(),
    e = new THREE.Group();
  ((e.name = "爱情公寓·双套间第四版房间精修"),
    (e.userData = {
      version: 4,
      unit: "metre",
      metricStatus: "estimated from image proportions; not surveyed",
    }));
  let t = [
    buildSuite3601(THREE),
    buildSuite3602(THREE),
    buildSharedStairs(THREE),
    buildSharedBalcony(THREE),
  ];
  ((t[0].name = "3601"),
    (t[1].name = "3602"),
    e.add(...t),
    s.add(e),
    applyFloorLabels(THREE, e),
    e.traverse((te) => {
      te.isMesh &&
        ((te.castShadow = !te.material.transparent), (te.receiveShadow = !0));
    }),
    e.updateMatrixWorld(!0));
  let n = new THREE.Box3().setFromObject(e),
    i = n.getCenter(new THREE.Vector3()),
    r = new THREE.Color("#ece9de");
  s.background = r;
  let o = new THREE.Mesh(
    new THREE.PlaneGeometry(240, 240),
    new THREE.MeshStandardMaterial({ color: "#d8d6c9", roughness: 1 }),
  );
  ((o.rotation.x = -Math.PI / 2),
    (o.position.y = n.min.y - 0.08),
    (o.receiveShadow = !0),
    s.add(o));
  let a = new THREE.WebGLRenderer({
    antialias: !0,
    preserveDrawingBuffer: !0,
    powerPreference: "high-performance",
  });
  (a.setPixelRatio(Math.min(devicePixelRatio, 1.5)),
    (a.shadowMap.enabled = !0),
    (a.shadowMap.type = THREE.PCFSoftShadowMap),
    (a.toneMapping = THREE.ACESFilmicToneMapping),
    (a.toneMappingExposure = 1.05),
    byId("stage").append(a.domElement));
  let c = new THREE.DirectionalLight(16774110, 2.35);
  (c.position.set(-9, 22, 12),
    (c.castShadow = !0),
    c.shadow.mapSize.set(2048, 2048),
    Object.assign(c.shadow.camera, {
      left: -24,
      right: 24,
      top: 23,
      bottom: -23,
      near: 0.5,
      far: 75,
    }),
    (c.shadow.bias = -19e-5),
    (c.shadow.normalBias = 0.012));
  let l = new THREE.HemisphereLight(16775658, 13678242, 1.75),
    u = new THREE.DirectionalLight(14871807, 0.65);
  (u.position.set(12, 10, -10), s.add(c, l, u));
  let d = new THREE.PerspectiveCamera(38, 1, 0.025, 220),
    p = new THREE.OrthographicCamera(-15, 15, 15, -15, 0.1, 160);
  p.up.set(0, 0, -1);
  let h = new OrbitControls(d, a.domElement);
  ((h.maxPolarAngle = Math.PI * 0.497),
    (h.minDistance = 0.3),
    (h.maxDistance = 120));
  let m = new OrbitControls(p, a.domElement);
  ((m.enableRotate = !1),
    (m.minZoom = 0.4),
    (m.maxZoom = 18),
    (m.mouseButtons.LEFT = THREE.MOUSE.PAN),
    (m.touches.ONE = THREE.TOUCH.PAN));
  let _ = "overview",
    g = !1,
    f = [];
  e.traverse((te) => {
    if (!te.isMesh) return;
    let Le = new THREE.Box3().setFromObject(te);
    for (let Fe of [Le.min.x, Le.max.x])
      for (let ie of [Le.min.y, Le.max.y])
        for (let le of [Le.min.z, Le.max.z])
          f.push(new THREE.Vector3(Fe, ie, le));
  });
  function b() {
    let te = new THREE.Vector3(-0.85, 1.38, 1.18).normalize(),
      Le = new THREE.Vector3().crossVectors(d.up, te).normalize(),
      Fe = new THREE.Vector3().crossVectors(te, Le),
      ie = Math.tan(THREE.MathUtils.degToRad(d.fov / 2)),
      le = ie * d.aspect,
      Me = i.clone(),
      Te = new THREE.Vector3();
    for (let Ie = 0; Ie < 3; Ie++) {
      let Xe = 0;
      for (let et of f) {
        Te.copy(et).sub(Me);
        let B = Te.dot(te);
        Xe = Math.max(
          Xe,
          B + Math.abs(Te.dot(Le)) / le / 0.88,
          B + Math.abs(Te.dot(Fe)) / ie / 0.77,
        );
      }
      if (
        (h.target.copy(Me),
        d.position.copy(Me).addScaledVector(te, Xe),
        h.update(),
        d.updateMatrixWorld(),
        Ie < 2)
      ) {
        let et = new THREE.Box2(),
          B = new THREE.Vector2();
        for (let ge of f)
          (Te.copy(ge).project(d), et.expandByPoint(B.set(Te.x, Te.y)));
        (et.getCenter(B),
          Me.addScaledVector(Le, B.x * Xe * le).addScaledVector(
            Fe,
            B.y * Xe * ie,
          ));
      }
    }
  }
  let v = {
    one: [[-6.18, 7.24, -10.91], [-3.05, 0.85, -4.5], 60],
    two: [[2, 5.8, 9.7], [6.7, 0.85, 3.65], 55],
    junction: [[-5.1, 4.55, 6.05], [-0.15, 0.68, 0.28], 38],
    r3601_living: [[-2.3, 3.85, -7.1], [-3.35, 1.05, -2.1], 58],
    r3601_kitchen: [[-4.7, 2.85, -5.05], [-1.55, 1.1, -9.15], 52],
    r3601_alcove: [[-4.8, 2.7, -4.15], [-0.1, 1.08, -4.55], 52],
    r3601_xiaoxian: [[3.1, 4.6, -5.8], [1.8, 0.7, -7.8], 50],
    r3601_bath: [[0.65, 4.1, -5.3], [2.5, 0.7, -5.55], 50],
    r3601_storage: [[3.3, 4.5, -1.9], [1.7, 0.75, -3.3], 50],
    r3601_rear: [[-1.2, 5.2, -11.5], [-4.3, 0.9, -14.3], 52],
    r3602_living: [[7.6, 4.2, 7.2], [2.8, 1, 3.2], 54],
    r3602_kitchen: [[5.1, 4.1, 7.1], [9.8, 1.05, 4.1], 52],
    r3602_corridor: [[7.2, 4.3, 1.2], [7.2, 0.9, -2.6], 50],
    r3602_ziqiao: [[6.1, 4.6, -0.4], [4.5, 0.7, -2.1], 50],
    r3602_guangu: [[6.2, 5.4, -4.4], [9.6, 0.9, -8.6], 54],
    r3602_bath: [[7.8, 4.1, -2.2], [10.1, 0.7, -2.8], 50],
    r3602_meijia: [[7.8, 4.6, 1.4], [10.3, 0.7, -0.1], 50],
  };
  function y(te, Le) {
    let Fe = new THREE.Vector3(te, 0, Le).project(p);
    return [((1 + Fe.x) * innerWidth) / 2, ((1 - Fe.y) * innerHeight) / 2];
  }
  function A() {
    let te = y(-7.375, -14.5),
      Le = y(546 / 40, 270 / 40);
    Object.assign(byId("sheet").style, {
      left: te[0] + "px",
      top: te[1] + "px",
      width: Le[0] - te[0] + "px",
      height: Le[1] - te[1] + "px",
      opacity: byId("mix").value / 100,
    });
  }
  function C() {
    ((g = !1), a.render(s, _ === "plan" ? p : d), _ === "plan" && A());
  }
  function D() {
    g || ((g = !0), requestAnimationFrame(C));
  }
  (m.addEventListener("change", D), h.addEventListener("change", D));
  function N() {
    let te = Math.min(n.min.x, -7.375),
      Le = Math.min(n.min.z, -580 / 40),
      Fe = Math.max(n.max.x, 546 / 40),
      ie = Math.max(n.max.z, 270 / 40),
      le = innerWidth / innerHeight,
      Me = Math.max((Fe - te) / le / 0.9, (ie - Le) / 0.74);
    ((p.left = (-Me * le) / 2),
      (p.right = -p.left),
      (p.top = Me / 2),
      (p.bottom = -Me / 2),
      (p.zoom = 1),
      p.position.set((te + Fe) / 2, 45, (Le + ie) / 2),
      m.target.set(p.position.x, 0, p.position.z),
      p.updateProjectionMatrix(),
      m.update());
  }
  let E = byId("stage"),
    w = byId("room-select"),
    U = new Set(),
    F = {
      yaw: 0,
      pitch: -0.06,
      dragging: !1,
      pointerId: null,
      px: 0,
      py: 0,
      lastSpaceDown: 0,
      dropping: !1,
      suppressRise: !1,
      raf: 0,
      lastTick: 0,
      lastGroundY: 1.62,
    },
    V = (te, Le, Fe) => Math.max(Le, Math.min(Fe, te));
  function Q(te, Le) {
    return te <= -2.25 && Le <= -12.05 ? 2.004 : 1.62;
  }
  function $() {
    ((d.rotation.order = "YXZ"), d.rotation.set(F.pitch, F.yaw, 0));
  }
  function ee() {
    (F.raf && (cancelAnimationFrame(F.raf), (F.raf = 0)),
      U.clear(),
      (F.dragging = !1),
      (F.pointerId = null),
      (F.dropping = !1),
      (F.suppressRise = !1),
      E.classList.remove("walking", "dragging"));
  }
  function fe(te) {
    if (_ !== "walk") {
      F.raf = 0;
      return;
    }
    let Le = F.lastTick ? Math.min(0.05, (te - F.lastTick) / 1e3) : 0;
    F.lastTick = te;
    let Fe = !1,
      ie =
        (U.has("KeyW") || U.has("ArrowUp") ? 1 : 0) -
        (U.has("KeyS") || U.has("ArrowDown") ? 1 : 0),
      le =
        (U.has("KeyD") || U.has("ArrowRight") ? 1 : 0) -
        (U.has("KeyA") || U.has("ArrowLeft") ? 1 : 0);
    if (ie !== 0 || le !== 0) {
      let Te = -Math.sin(F.yaw),
        Ie = -Math.cos(F.yaw),
        Xe = Math.cos(F.yaw),
        et = -Math.sin(F.yaw),
        B = Te * ie + Xe * le,
        ge = Ie * ie + et * le,
        _e = Math.hypot(B, ge) || 1;
      ((B /= _e), (ge /= _e));
      let he = U.has("ShiftLeft") || U.has("ShiftRight") ? 5 : 2.5;
      ((d.position.x = V(d.position.x + B * he * Le, n.min.x - 4, n.max.x + 4)),
        (d.position.z = V(
          d.position.z + ge * he * Le,
          n.min.z - 4,
          n.max.z + 4,
        )),
        (Fe = !0));
    }
    let Me = Q(d.position.x, d.position.z);
    if (U.has("Space") && !F.suppressRise && !F.dropping)
      ((d.position.y = Math.min(14, d.position.y + 2.4 * Le)), (Fe = !0));
    else if (F.dropping) {
      let Te = Me - d.position.y;
      (Math.abs(Te) < 0.005
        ? ((d.position.y = Me), (F.dropping = !1))
        : (d.position.y += Te * (1 - Math.exp(-12 * Le))),
        (Fe = !0));
    } else
      Math.abs(d.position.y - F.lastGroundY) < 0.04 &&
        Math.abs(Me - F.lastGroundY) > 0.01 &&
        ((d.position.y = Me), (Fe = !0));
    ((F.lastGroundY = Me), Fe && C(), (F.raf = requestAnimationFrame(fe)));
  }
  (a.domElement.addEventListener("pointerdown", (te) => {
    _ === "walk" &&
      ((F.dragging = !0),
      (F.pointerId = te.pointerId),
      (F.px = te.clientX),
      (F.py = te.clientY),
      E.classList.add("dragging"));
  }),
    addEventListener("pointermove", (te) => {
      if (_ !== "walk" || !F.dragging || te.pointerId !== F.pointerId) return;
      let Le = te.clientX - F.px,
        Fe = te.clientY - F.py;
      ((F.px = te.clientX),
        (F.py = te.clientY),
        (F.yaw -= Le * 0.0042),
        (F.pitch = V(F.pitch - Fe * 0.0038, -1.42, 1.42)),
        $(),
        C());
    }));
  function Z(te) {
    !F.dragging ||
      (te.pointerId !== void 0 && te.pointerId !== F.pointerId) ||
      ((F.dragging = !1), (F.pointerId = null), E.classList.remove("dragging"));
  }
  (addEventListener("pointerup", Z), addEventListener("pointercancel", Z));
  let me = new Set([
    "Space",
    "KeyW",
    "KeyA",
    "KeyS",
    "KeyD",
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ShiftLeft",
    "ShiftRight",
  ]);
  (addEventListener("keydown", (te) => {
    if (_ !== "walk" || !me.has(te.code)) return;
    let Le = document.activeElement?.tagName;
    if (!(Le === "INPUT" || Le === "SELECT" || Le === "TEXTAREA")) {
      if ((te.preventDefault(), te.code === "Space" && !te.repeat)) {
        let Fe = performance.now();
        Fe - F.lastSpaceDown <= 320
          ? ((F.dropping = !0), (F.suppressRise = !0), (F.lastSpaceDown = 0))
          : ((F.lastSpaceDown = Fe), (F.dropping = !1), (F.suppressRise = !1));
      }
      U.add(te.code);
    }
  }),
    addEventListener("keyup", (te) => {
      (te.code === "Space" && (F.suppressRise = !1), U.delete(te.code));
    }),
    addEventListener("blur", () => {
      (U.clear(), (F.suppressRise = !1), Z({}));
    }));
  function we(te, Le = !1) {
    let Fe = _;
    _ = te;
    let ie = te === "plan",
      le = te === "walk";
    ((h.enabled = !ie && !le),
      (m.enabled = ie),
      (o.visible = !ie),
      (c.castShadow = !ie),
      (byId("controls").hidden = !ie),
      (byId("overlay").hidden = !ie || !byId("toggle").checked),
      (byId("caption").textContent = ie
        ? "IP246 提供相邻关系。局部尺寸按单户重绘估算、经剧照核对，与底图可能错开。"
        : le
          ? "WASD 室内移动 · 拖拽鼠标转向 · 长按空格升高 · 双击空格回落地面 · Shift 加速"
          : "拖动旋转 · 滚轮缩放 · 右键拖动平移"));
    for (let Me of document.querySelectorAll("[data-view]"))
      Me.setAttribute("aria-pressed", String(Me.dataset.view === te));
    if (
      (w && (w.value = te.startsWith("r36") ? te : ""),
      le || (ee(), (d.rotation.order = "XYZ")),
      ie)
    )
      N();
    else if (le) {
      if (
        (E.classList.add("walking"),
        document.activeElement?.blur?.(),
        (d.fov = 62),
        d.updateProjectionMatrix(),
        !Le || Fe !== "walk")
      ) {
        if (Fe === "overview" || Fe === "plan" || Fe === "walk")
          (d.position.set(-2.55, 1.62, -1.65), (F.yaw = 0), (F.pitch = -0.06));
        else {
          let Me = V(h.target.x, n.min.x + 0.4, n.max.x - 0.4),
            Te = V(h.target.z, n.min.z + 0.4, n.max.z - 0.4),
            Ie = h.target.x - d.position.x,
            Xe = h.target.z - d.position.z;
          (d.position.set(Me, Q(Me, Te), Te),
            (F.yaw = Math.hypot(Ie, Xe) > 0.05 ? Math.atan2(-Ie, -Xe) : 0),
            (F.pitch = -0.06));
        }
        ((F.lastGroundY = Q(d.position.x, d.position.z)),
          (F.dropping = !1),
          (F.lastSpaceDown = 0));
      }
      ($(), F.raf || ((F.lastTick = 0), (F.raf = requestAnimationFrame(fe))));
    } else {
      if (te === "overview") ((d.fov = 38), d.updateProjectionMatrix(), b());
      else {
        let [Me, Te, Ie] = v[te];
        ((d.fov = Ie),
          d.updateProjectionMatrix(),
          h.target.fromArray(Te),
          d.position
            .fromArray(Me)
            .sub(h.target)
            .multiplyScalar(Math.max(1, 1.08 / d.aspect))
            .add(h.target));
      }
      h.update();
    }
    C();
  }
  for (let te of document.querySelectorAll("[data-view]"))
    te.onclick = () => we(te.dataset.view);
  (w &&
    (w.onchange = () => {
      w.value && we(w.value);
    }),
    (byId("toggle").onchange = () => {
      ((byId("overlay").hidden = !byId("toggle").checked),
        (byId("mix-label").hidden = !byId("toggle").checked),
        A());
    }),
    (byId("mix").oninput = () => {
      ((byId("mix-label").querySelector("output").value = byId("mix").value + "%"),
        A());
    }));
  function Re() {
    (a.setSize(innerWidth, innerHeight),
      (d.aspect = innerWidth / innerHeight),
      d.updateProjectionMatrix(),
      we(_, !0));
  }
  (addEventListener("resize", Re), Re());
  async function Ne() {
    let te = await new GLTFExporter().parseAsync(e, { binary: !0 }),
      Le = URL.createObjectURL(new Blob([te], { type: "model/gltf-binary" })),
      Fe = document.createElement("a");
    ((Fe.href = Le),
      (Fe.download = "爱情公寓-双套间-v4.glb"),
      Fe.click(),
      setTimeout(() => URL.revokeObjectURL(Le), 3e4));
  }
  ((byId("export").onclick = async () => {
    byId("export").disabled = !0;
    try {
      await Ne();
    } catch (te) {
      byId("status").textContent = "GLB 导出失败：" + te.message;
    } finally {
      byId("export").disabled = !1;
    }
  }),
    (window.apartmentV4 = {
      ready: !0,
      setView: we,
      exportModel: Ne,
      getCameraState: () => ({
        active: _,
        pos: d.position.toArray(),
        yaw: F.yaw,
        pitch: F.pitch,
        dropping: F.dropping,
      }),
      bounds: n.toArray ? n.toArray() : [n.min.toArray(), n.max.toArray()],
      groups: t.map((te) => ({
        name: te.name,
        bounds: new THREE.Box3().setFromObject(te),
      })),
      meshes: (() => {
        let te = 0;
        return (
          e.traverse((Le) => {
            Le.isMesh && te++;
          }),
          te
        );
      })(),
    }),
    (byId("status").textContent = ""));
}

initApartmentViewer().catch((err) => {
  byId("status").textContent = "模型载入失败：" + err.message;
  console.error(err);
});
