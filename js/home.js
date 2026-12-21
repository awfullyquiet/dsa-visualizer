const canvas = document.getElementById("hero-canvas");
const hero = canvas.parentElement;
const ctx = canvas.getContext("2d");
const carousels = document.querySelectorAll(".carousel-section");

let w, h;
let pointer = null;
let active = -1;

// Cube positions & sizes
const nodes = [
  [0.09, 0.14, 24],
  [0.21, 0.08, 13],
  [0.3, 0.17, 19],
  [0.06, 0.36, 16],
  [0.09, 0.69, 24],
  [0.19, 0.86, 20],
  [0.3, 0.78, 13],
  [0.4, 0.92, 17],
  [0.53, 0.86, 23],
  [0.66, 0.91, 14],
  [0.76, 0.77, 17],
  [0.88, 0.86, 24],
  [0.94, 0.58, 18],
  [0.91, 0.18, 24],
  [0.78, 0.1, 15],
  [0.66, 0.07, 12],
  [0.51, 0.06, 12],
  [0.05, 0.88, 12],
  [0.93, 0.06, 11],
].map(([x, y, s]) => ({
  x,
  y,
  s,
  heat: 0,
  px: 0,
  py: 0,
}));

// line between cubes
const edges = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [4, 5],
  [4, 17],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [12, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [13, 18],
];

// Resize canvas
function resizeCanvas() {
  const rect = hero.getBoundingClientRect();

  w = rect.width;
  h = rect.height;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = w * dpr;
  canvas.height = h * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

new ResizeObserver(resizeCanvas).observe(hero);

resizeCanvas();

// Track mouse or touch position
function movePointer(event) {
  const rect = hero.getBoundingClientRect();

  pointer = [event.clientX - rect.left, event.clientY - rect.top];
}

hero.addEventListener("pointermove", movePointer);
hero.addEventListener("pointerdown", movePointer);

hero.addEventListener("pointerleave", () => {
  pointer = null;
});

hero.addEventListener("pointerup", (event) => {
  if (event.pointerType !== "mouse") {
    setTimeout(() => {
      pointer = null;
    }, 1500);
  }
});

// Draw a cube face
function face(points, fill, stroke) {
  ctx.beginPath();

  points.forEach(([x, y], i) => {
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.closePath();

  ctx.fillStyle = fill;
  ctx.fill();

  ctx.strokeStyle = stroke;
  ctx.stroke();
}

// Main animation loop
function animate(time) {
  ctx.clearRect(0, 0, w, h);

  active = -1;
  let nearest = 85;

  // Find the cube closest to the pointer
  if (pointer) {
    nodes.forEach((node, i) => {
      const distance = Math.hypot(pointer[0] - node.px, pointer[1] - node.py);

      if (distance < nearest) {
        nearest = distance;
        active = i;
      }
    });
  }

  // Update cube positions and hover intensity
  nodes.forEach((node, i) => {
    const connected = edges.some(
      ([a, b]) => (a === active && b === i) || (b === active && a === i),
    );

    const target = i === active ? 1 : connected ? 0.55 : 0;

    node.heat += (target - node.heat) * 0.1;

    node.px = node.x * w;

    node.py = node.y * h + Math.sin(time / 1600 + i * 1.4) * 3 - node.heat * 10;
  });

  // Draw connections
  edges.forEach(([a, b], i) => {
    const u = nodes[a];
    const v = nodes[b];

    const glow = Math.max(u.heat, v.heat) * 0.85;

    ctx.beginPath();
    ctx.moveTo(u.px, u.py);
    ctx.lineTo(v.px, v.py);

    ctx.strokeStyle = `rgba(0,171,228,${0.35 + glow * 0.6})`;

    ctx.lineWidth = 1 + glow * 1.8;
    ctx.stroke();

    // Travelling pulse
    if (glow > 0.12) {
      const progress = (time / 1000 + i * 0.16) % 1;

      const x = u.px + (v.px - u.px) * progress;
      const y = u.py + (v.py - u.py) * progress;

      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "#00abe4";
      ctx.fill();
    }
  });

  // Draw cubes
  nodes.forEach((node) => {
    const s = node.s * Math.min(1.15, w / 570) * (1 + node.heat * 0.17);

    const a = s * 0.86;
    const b = s * 0.43;
    const d = s * 0.95;

    ctx.save();

    ctx.translate(node.px, node.py);

    ctx.shadowColor = "#00abe4";
    ctx.shadowBlur = node.heat * 20;
    ctx.lineWidth = 0.9 + node.heat;

    const stroke = `rgba(0,164,220,${0.65 + node.heat * 0.35})`;

    // Top face
    face(
      [
        [0, -2 * b],
        [a, -b],
        [0, 0],
        [-a, -b],
      ],
      "#effaff",
      stroke,
    );

    // Left face
    face(
      [
        [-a, -b],
        [0, 0],
        [0, d],
        [-a, d - b],
      ],
      `rgba(100,207,244,${0.28 + node.heat * 0.45})`,
      stroke,
    );

    // Right face
    face(
      [
        [0, 0],
        [a, -b],
        [a, d - b],
        [0, d],
      ],
      `rgba(0,171,228,${0.22 + node.heat * 0.55})`,
      stroke,
    );

    ctx.restore();
  });

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

// Carousel section
carousels.forEach((section) => {
  const grid = section.querySelector(".visualizer-grid");
  const prevBtn = section.querySelector(".prev-btn");
  const nextBtn = section.querySelector(".next-btn");
  const card = section.querySelector(".visualizer-card");
  const indicators = section.querySelector(".carousel-indicators");

  // Skip if any required element is missing
  if (!grid || !prevBtn || !nextBtn || !card || !indicators) return;

  function getScrollDistance() {
    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    return cardWidth + gap;
  }

  function updateButtons() {
    prevBtn.disabled = grid.scrollLeft <= 0;
    nextBtn.disabled =
      grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 1;
  }

  function createIndicators() {
    indicators.innerHTML = "";

    const distance = getScrollDistance();
    if (distance <= 0) return;

    const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
    const count = Math.ceil(maxScroll / distance) + 1;

    for (let i = 0; i < count; i++) {
      const indicator = document.createElement("span");
      indicator.classList.add("indicator");
      indicators.appendChild(indicator);
    }
  }

  function updateIndicators() {
    const dots = indicators.querySelectorAll(".indicator");
    if (dots.length === 0) return;

    const distance = getScrollDistance();
    if (distance <= 0) return;

    const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
    let activeIndex = Math.round(grid.scrollLeft / distance);

    if (grid.scrollLeft >= maxScroll - 1) {
      activeIndex = dots.length - 1;
    }

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === activeIndex);
    });
  }

  // Event listeners
  nextBtn.addEventListener("click", () => {
    grid.scrollBy({
      left: getScrollDistance(),
      behavior: "smooth",
    });
  });

  prevBtn.addEventListener("click", () => {
    grid.scrollBy({
      left: -getScrollDistance(),
      behavior: "smooth",
    });
  });

  grid.addEventListener("scroll", () => {
    updateButtons();
    updateIndicators();
  });

  window.addEventListener("resize", () => {
    createIndicators();
    updateButtons();
    updateIndicators();
  });

  // Initial function calls
  createIndicators();
  updateButtons();
  updateIndicators();
});