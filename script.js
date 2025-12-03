// Background animation: soft moving particles / orbs
(function () {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");

  let width = window.innerWidth;
  let height = window.innerHeight;
  let particles = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }

  window.addEventListener("resize", resize);
  resize();

  const PARTICLE_COUNT = 55;

  function createParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 40 + Math.random() * 80,
        speedX: (Math.random() - 0.5) * 0.25,
        speedY: (Math.random() - 0.5) * 0.25,
        hue: 170 + Math.random() * 80,
        alpha: 0.15 + Math.random() * 0.25,
      });
    }
  }

  createParticles();

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // subtle gradient background overlay
    const gradient = ctx.createRadialGradient(
      width * 0.2,
      height * 0.1,
      0,
      width * 0.5,
      height,
      width
    );
    gradient.addColorStop(0, "rgba(37, 99, 235, 0.18)");
    gradient.addColorStop(0.5, "rgba(15, 23, 42, 0.85)");
    gradient.addColorStop(1, "rgba(15, 23, 42, 1)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x - p.radius > width) p.x = -p.radius;
      if (p.x + p.radius < 0) p.x = width + p.radius;
      if (p.y - p.radius > height) p.y = -p.radius;
      if (p.y + p.radius < 0) p.y = height + p.radius;

      const radial = ctx.createRadialGradient(
        p.x,
        p.y,
        0,
        p.x,
        p.y,
        p.radius
      );
      radial.addColorStop(0, `hsla(${p.hue}, 95%, 72%, ${p.alpha})`);
      radial.addColorStop(1, "rgba(15, 23, 42, 0)");

      ctx.fillStyle = radial;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  draw();

  // Year in footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }
})();


