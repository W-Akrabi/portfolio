const filters = document.querySelectorAll(".filters button");
for (const filter of filters) {
  filter.addEventListener("click", () => {
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button === filter));
    }
    for (const project of document.querySelectorAll(".project")) {
      project.hidden =
        filter.textContent !== "All" &&
        project.dataset.group !== filter.textContent;
    }
  });
}

const clock = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});
function updateClock() {
  document.querySelector("#local").textContent = clock.format(new Date());
}
updateClock();
setInterval(updateClock, 15000);

// Sweep a circular cross section along a trefoil's tangent frame.
const tau = 2 * Math.PI;
const rings = 112;
const sides = 18;
const vertices = [];
const faces = [];
function center(t) {
  return [
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -Math.sin(3 * t),
  ];
}
function unit(v) {
  const length = Math.hypot(...v);
  return v.map((n) => n / length);
}
function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}
for (let ring = 0; ring < rings; ring++) {
  const t = (tau * ring) / rings;
  const origin = center(t);
  const tangent = unit(center(t + 0.0001).map((n, i) => n - origin[i]));
  const normal = unit(cross(tangent, [0, 0, 1]));
  const binormal = cross(tangent, normal);
  for (let side = 0; side < sides; side++) {
    const phase = (tau * side) / sides;
    vertices.push(
      origin.map(
        (n, i) =>
          n +
          0.49 * (normal[i] * Math.cos(phase) + binormal[i] * Math.sin(phase)),
      ),
    );
    const next = (ring + 1) % rings;
    const across = (side + 1) % sides;
    faces.push([
      ring * sides + side,
      next * sides + side,
      next * sides + across,
      ring * sides + across,
    ]);
  }
}

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let yaw = 0.36,
  pitch = -0.46;
function draw() {
  const width = canvas.clientWidth,
    height = canvas.clientHeight;
  const density = Math.min(devicePixelRatio, 2);
  if (
    canvas.width !== Math.round(width * density) ||
    canvas.height !== Math.round(height * density)
  ) {
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
  }
  ctx.setTransform(density, 0, 0, density, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const scale = Math.min(width * 0.135, height * 0.117);
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw),
    cp = Math.cos(pitch),
    sp = Math.sin(pitch);
  const points = vertices.map(([x, y, z]) => {
    const depth = z * cy - x * sy;
    return [
      width / 2 + (x * cy + z * sy) * scale,
      height / 2 + (y * cp - depth * sp) * scale,
      depth * cp + y * sp,
    ];
  });
  const layers = faces.map((indices) => ({
    indices,
    depth: indices.reduce((v, i) => v + points[i][2], 0) / 4,
  }));
  layers.sort((a, b) => a.depth - b.depth);
  ctx.lineWidth = 0.8;
  for (const { indices, depth } of layers) {
    ctx.beginPath();
    indices.forEach((index, n) => {
      const [x, y] = points[index];
      if (n === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = "#26221e";
    ctx.fill();
    ctx.strokeStyle = "hsl(20 94% " + (56 + depth * 8) + "%)";
    ctx.stroke();
  }
}
let running = !matchMedia("(prefers-reduced-motion: reduce)").matches;
let visible = true,
  frame = 0,
  previous = 0,
  drag = null;
function tick(now) {
  frame = 0;
  if (!running || !visible || document.hidden || drag) return;
  if (now - previous >= 33) {
    yaw += Math.min(now - previous, 60) * 0.00012;
    previous = now;
    draw();
  }
  frame = requestAnimationFrame(tick);
}
function resume() {
  if (!frame) frame = requestAnimationFrame(tick);
}
const motion = document.querySelector("#motion");
function label() {
  motion.textContent = running ? "Pause rotation" : "Play rotation";
}
label();
motion.addEventListener("click", () => {
  running = !running;
  label();
  resume();
});
canvas.addEventListener("pointerdown", (e) => {
  canvas.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY];
});
canvas.addEventListener("pointermove", (e) => {
  if (!drag) return;
  yaw += (e.clientX - drag[0]) * 0.01;
  pitch += (e.clientY - drag[1]) * 0.01;
  drag = [e.clientX, e.clientY];
  draw();
});
canvas.addEventListener("lostpointercapture", () => {
  drag = null;
  resume();
});
canvas.addEventListener("keydown", (e) => {
  const offsets = {
    ArrowLeft: [-0.12, 0],
    ArrowRight: [0.12, 0],
    ArrowUp: [0, -0.12],
    ArrowDown: [0, 0.12],
  };
  if (!offsets[e.key]) return;
  e.preventDefault();
  yaw += offsets[e.key][0];
  pitch += offsets[e.key][1];
  draw();
});
new ResizeObserver(draw).observe(canvas);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  resume();
}).observe(canvas);
document.addEventListener("visibilitychange", resume);
