import * as T from "three";
import { scene as settings } from "@/data/site";

// The artwork wraps all the way around the tapered paper, with a second print on the back.
function print(mug: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const c = canvas.getContext("2d")!;
  c.fillStyle = settings.paper;
  c.fillRect(0, 0, 2048, 1024);
  c.textAlign = "center";
  for (const x of [0, 1024, 2048]) {
    c.save();
    c.translate(x, 0);
    c.fillStyle = "#fff3d8";
    const mark = document.createElement("canvas");
    mark.width = mark.height = 400;
    const g = mark.getContext("2d")!;
    g.drawImage(mug, 0, 0, 400, 400);
    // Use the paper colour for the mug and cream for the outline.
    const pixels = g.getImageData(0, 0, 400, 400);
    for (let i = 0; i < pixels.data.length; i += 4) {
      pixels.data[i + 3] *= 1 - pixels.data[i] / 255;
      pixels.data[i] = 255;
      pixels.data[i + 1] = 248;
      pixels.data[i + 2] = 226;
    }
    g.putImageData(pixels, 0, 0);
    c.drawImage(mark, -144, 176, 288, 308);
    c.font = '950 120px "DM Sans Variable", sans-serif';
    c.letterSpacing = "-7px";
    c.fillText("CafeSites", -3, 590, 526);
    c.font = 'bold 25px "DM Sans Variable", sans-serif';
    c.letterSpacing = "5px";
    c.fillText("WEB DESIGN STUDIO", 2, 657);
    for (const [a, b, r] of [
      [-172, 305, 22],
      [169, 235, 18],
      [188, 391, 12],
      [-153, 414, 9],
    ]) {
      c.beginPath();
      c.moveTo(a, b - r * 1.45);
      for (let k = 0; k < 4; k++)
        c.quadraticCurveTo(a, b, a + [r, 0, -r, 0][k], b + [0, r * 1.45, 0, -r * 1.45][k]);
      c.fill();
    }
    c.restore();
  }
  const shadow = c.createLinearGradient(0, 0, 0, 1024);
  shadow.addColorStop(0, "#4e1401ad");
  shadow.addColorStop(0.055, "#61130022");
  shadow.addColorStop(0.125, "#610c0000");
  shadow.addColorStop(0.96, "#70080000");
  shadow.addColorStop(1, "#63090035");
  c.fillStyle = shadow;
  c.fillRect(0, 0, 2048, 1024);
  const grain = c.getImageData(0, 0, 2048, 1024);
  for (let i = 0; i < grain.data.length; i += 4) {
    const n = (Math.random() - 0.53) * 21;
    for (let j = 0; j < 3; j++) grain.data[i + j] += n;
  }
  c.putImageData(grain, 0, 0);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function makeBean() {
  const geometry = new T.SphereGeometry(1, 64, 48);
  const pos = geometry.attributes.position;
  const colors = [];
  const brown = new T.Color("#613119");
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    const line = x + 0.113 * Math.sin(y * 3.9) + 0.014 * Math.sin(y * 15);
    const groove = Math.exp(-Math.abs(line) * 18) * Math.max(0, z);
    const bump = 0.008 * Math.sin(y * 31 + x * 14) * Math.sin(z * 44);
    pos.setXYZ(i, x * 0.69, y * 1.03, (z - Math.min(0.43, groove * 0.61) + bump) * 0.57);
    const amount = (1 - groove * 0.95) * (0.7 + Math.random() * 0.55 + 0.14 * Math.cos(17 * line));
    colors.push(brown.r * amount, brown.g * amount, brown.b * amount);
  }
  geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function mount(canvas: HTMLCanvasElement, mug: HTMLImageElement, onLost: () => void) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, settings.pixelRatio));
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-2.6, 2.6, 2.6, -2.6, 0.1, 30);
  camera.position.z = 10;
  const cup = new T.Group();
  scene.add(cup);
  const map = print(mug);
  const paper = new T.MeshStandardMaterial({
    map,
    roughness: 0.86,
    emissiveMap: map,
    emissive: 0xffffff,
    emissiveIntensity: 0.12,
  });
  const body = new T.Mesh(new T.CylinderGeometry(1.065, 0.795, 2.98, 128), paper);
  body.position.y = -0.18;
  body.rotation.y = Math.PI;
  cup.add(body);
  const cap = new T.Group();
  cup.add(cap);
  const lid = new T.MeshStandardMaterial({ color: 0x261e1c, roughness: 0.39 });
  const lip = new T.MeshStandardMaterial({ color: 0xfff2d4, roughness: 0.7 });
  function turn(profile: number[][], material: T.Material) {
    const mesh = new T.Mesh(
      new T.LatheGeometry(
        profile.map(([r, h]) => new T.Vector2(r, h)),
        128,
      ),
      material,
    );
    (material === lid ? cap : cup).add(mesh);
  }
  turn(
    [
      [0, -1.625],
      [0.745, -1.625],
      [0.75, -1.683],
      [0.77, -1.7],
      [0.789, -1.697],
      [0.8, -1.68],
      [0.8, -1.654],
      [0.79, -1.64],
    ],
    lip,
  );
  turn(
    [
      [0, 1.25],
      [1.098, 1.25],
      [1.143, 1.255],
      [1.157, 1.267],
      [1.161, 1.29],
      [1.158, 1.31],
      [1.144, 1.32],
      [1.13, 1.407],
      [1.124, 1.421],
      [1.103, 1.434],
      [1.012, 1.434],
      [0.997, 1.45],
      [0.965, 1.61],
      [0.955, 1.637],
      [0.938, 1.651],
      [0.907, 1.659],
      [0.842, 1.659],
      [0.82, 1.648],
      [0.8, 1.61],
      [0.765, 1.6],
      [0.75, 1.53],
      [0.731, 1.516],
      [0.5, 1.516],
      [0.485, 1.533],
      [0.47, 1.536],
      [0, 1.536],
    ],
    lid,
  );
  turn(
    [
      [1.025, 1.433],
      [1.026, 1.446],
      [1.021, 1.458],
      [0.99, 1.46],
    ],
    lid,
  );
  const hole = new T.Mesh(new T.SphereGeometry(1, 32, 16), new T.MeshBasicMaterial({ color: 0x0a0706 }));
  hole.scale.set(0.138, 0.016, 0.048);
  hole.position.set(0, 1.657, 0.875);
  cap.add(hole);
  const brew = new T.Mesh(
    new T.CircleGeometry(1.048, 96),
    new T.MeshStandardMaterial({ color: 0x391a0b, roughness: 0.18 }),
  );
  brew.rotation.x = -Math.PI / 2;
  brew.position.y = 1.313;
  cup.add(brew);
  const rim = new T.Mesh(new T.TorusGeometry(1.064, 0.027, 12, 96), lip);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 1.313;
  cup.add(rim);
  const beanShape = makeBean();
  const beanMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.49 });
  const beans = [
    [-1.64, 1.27, 0.235, -0.84, 0.28],
    [1.98, 0.42, 0.17, 0.53, -0.48],
    [-1.93, -0.67, 0.151, 0.68, 0.55],
    [1.38, -1.18, 0.242, -0.74, -0.22],
    [-0.79, 2.03, 0.11, 0.45, 1.31],
    [2.08, -0.33, 0.088, 1.1, -0.7],
  ].map(([x, y, s, z, ry]) => {
    const bean = new T.Mesh(beanShape, beanMat);
    bean.scale.setScalar(s);
    scene.add(bean);
    return { bean, x, y, z, ry };
  });
  scene.add(new T.HemisphereLight(0xfff5ee, 0xffdfc7, 1.32));
  function light(x: number, y: number, z: number, power: number, color = 0xfff6e9) {
    const light = new T.DirectionalLight(color, power);
    light.position.set(x, y, z);
    scene.add(light);
  }
  light(-4, 3, 3, 2.45);
  light(4, 2, -3, 3.3, 0xffe5c5);
  light(-1, 5, -2, 1.4, 0xffffff);

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const container = canvas.parentElement!;
  let hoverX = 0,
    hoverY = 0,
    tiltX = 0,
    tiltY = 0;
  function leave() {
    hoverX = hoverY = 0;
  }
  let frame = 0,
    visible = false,
    time = 0,
    prev = 0,
    spin = 0,
    goal = 0,
    pointer: number | undefined,
    start = 0,
    base = 0;
  function request() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    frame = 0;
    if (!motion.matches && pointer === undefined && Math.abs(goal - spin) < 0.01 && now - prev < 30) {
      request();
      return;
    }
    const dt = Math.min(0.06, (now - prev) / 1000);
    prev = now;
    if (!motion.matches) time += dt * settings.floatSpeed;
    const t = motion.matches ? 0 : time;
    spin = motion.matches ? goal : T.MathUtils.damp(spin, goal, 11, dt);
    const rect = container.getBoundingClientRect();
    const progress = motion.matches ? 0 : T.MathUtils.smoothstep(-rect.top / rect.height, -0.03, 0.75);
    const lift = motion.matches ? 0 : Math.min(1, Math.abs(goal - spin) * 0.38);
    tiltX = T.MathUtils.damp(tiltX, motion.matches ? 0 : hoverX, 6, dt);
    tiltY = T.MathUtils.damp(tiltY, motion.matches ? 0 : hoverY, 6, dt);
    cap.position.y = 0.47 * progress + 0.24 * lift;
    cap.rotation.z = -0.12 * progress - 0.06 * lift;
    cup.position.y = 0.065 * Math.sin(t) + 0.06;
    cup.rotation.set(
      0.195 + 0.03 * Math.sin(0.75 * t) + tiltY * 0.1 + progress * 0.16,
      spin + 0.07 * Math.sin(t * 0.7) + tiltX * 0.24 + progress * Math.PI,
      -0.235 + 0.04 * Math.sin(0.84 * t),
      "ZXY",
    );
    // Sweep the beans around the front and back of the cup as it opens.
    const orbit = Math.sin(progress * Math.PI);
    beans.forEach(({ bean, x, y, z, ry }, i) => {
      const angle = progress * 0.63 + lift * 0.17;
      const depth = ((i % 3) + 1) * 0.065;
      const phase = progress * Math.PI * 1.42 + (i * Math.PI) / 3;
      const offsetX = x * Math.cos(angle) - y * Math.sin(angle);
      const offsetY = x * Math.sin(angle) + y * Math.cos(angle);
      bean.position.set(
        T.MathUtils.lerp(offsetX, 2.04 * Math.cos(phase), orbit) + 0.041 * Math.sin(i + t) - depth * tiltX,
        T.MathUtils.lerp(offsetY, 0.68 * Math.sin(phase) + ((i % 3) - 1) * 0.42, orbit) +
          0.09 * Math.sin(t * 1.22 + i * 1.45) -
          depth * tiltY,
        1.85 * Math.sin(phase) * orbit,
      );
      bean.rotation.set(
        0.31 * Math.sin(t + i),
        ry + 0.33 * Math.sin(i + t * 0.69),
        z + 0.21 * Math.sin(i + t * 0.8) + progress * Math.PI * (i % 2 ? 1 : -1),
      );
    });
    renderer.render(scene, camera);
    if (!motion.matches) request();
  }
  function resize() {
    const s = Math.max(canvas.clientWidth, 1);
    renderer.setSize(s, s, false);
    request();
  }
  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    request();
  });
  observer.observe(canvas);
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    pointer = e.pointerId;
    start = e.clientX;
    base = goal;
    canvas.setPointerCapture(pointer);
  }
  function move(e: PointerEvent) {
    if (e.pointerType === "mouse" && pointer === undefined) {
      hoverX = (e.offsetX / canvas.clientWidth) * 2 - 1;
      hoverY = (e.offsetY / canvas.clientHeight) * 2 - 1;
    }
    if (pointer === e.pointerId) {
      goal = base + ((e.clientX - start) * 9) / canvas.clientWidth;
      request();
    }
  }
  function up(e: PointerEvent) {
    if (pointer !== e.pointerId) return;
    pointer = undefined;
    goal =
      Math.abs(goal - base) < 0.05 && e.type === "pointerup"
        ? base + Math.PI * (motion.matches ? 0.25 : 2)
        : Math.round(goal / Math.PI) * Math.PI;
    request();
  }
  function key(e: KeyboardEvent) {
    if (!["ArrowRight", "ArrowLeft", "Enter", " "].includes(e.key)) return;
    e.preventDefault();
    goal += e.key === "ArrowLeft" ? -0.5 : e.key === "ArrowRight" ? 0.5 : Math.PI;
    request();
  }
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("keydown", key);
  canvas.addEventListener("webglcontextlost", onLost);
  document.addEventListener("visibilitychange", request);
  motion.addEventListener("change", request);
  visible = true;
  resize();
  cancelAnimationFrame(frame);
  draw(performance.now() + 31);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    size.disconnect();
    document.removeEventListener("visibilitychange", request);
    motion.removeEventListener("change", request);
    canvas.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("pointerdown", down);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerup", up);
    canvas.removeEventListener("pointercancel", up);
    canvas.removeEventListener("keydown", key);
    canvas.removeEventListener("webglcontextlost", onLost);
    scene.traverse((obj) => {
      if (obj instanceof T.Mesh) {
        obj.geometry.dispose();
        obj.material.dispose();
      }
    });
    map.dispose();
    renderer.dispose();
  };
}
