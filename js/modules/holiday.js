(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Interactive 60fps Christmas / Winter Snowfall and Festive Sparkle Engine.
   */
  window.PdlApp.initChristmasMotion = function () {
    const canvas = document.getElementById("christmas-snow-canvas");
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let holidayActive = true;
    let targetWind = 0.25;
    let currentWind = 0.25;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    const particles = [];
    const totalParticles = width < 768 ? 48 : 85;

    function createParticle(spawnAtTop) {
      const depth = Math.random();
      let kind = "soft";
      if (depth > 0.78) {
        kind = "crystal";
      } else if (depth < 0.14) {
        kind = "ember";
      }

      return {
        x: Math.random() * width,
        y: spawnAtTop ? -20 - Math.random() * 60 : Math.random() * height,
        radius: kind === "crystal" ? 4.2 + Math.random() * 2.8 : 1.3 + depth * 2.6,
        speedY: 0.45 + depth * 1.25,
        speedX: (Math.random() - 0.5) * 0.55,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.01 + Math.random() * 0.018,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        alpha: kind === "ember" ? 0.5 + Math.random() * 0.35 : 0.25 + depth * 0.65,
        kind,
      };
    }

    for (let i = 0; i < totalParticles; i = i + 1) {
      particles.push(createParticle(false));
    }

    function drawCrystalFlake(x, y, radius, angle, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(248, 250, 252, ${alpha})`;
      ctx.lineWidth = 1.15;
      ctx.lineCap = "round";

      for (let branch = 0; branch < 6; branch = branch + 1) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -radius);

        const tickY = -radius * 0.58;
        const tickSize = radius * 0.32;
        ctx.moveTo(0, tickY);
        ctx.lineTo(-tickSize, tickY - tickSize * 0.6);
        ctx.moveTo(0, tickY);
        ctx.lineTo(tickSize, tickY - tickSize * 0.6);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }

      ctx.restore();
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      if (holidayActive) {
        currentWind += (targetWind - currentWind) * 0.04;
        scrollBoost *= 0.92;

        for (let i = 0; i < particles.length; i = i + 1) {
          const p = particles[i];
          p.swayPhase += p.swaySpeed;
          p.rotation += p.rotationSpeed;
          p.y += p.speedY + scrollBoost * 0.35;
          p.x += p.speedX + Math.sin(p.swayPhase) * 0.45 + currentWind;

          if (p.y > height + 24) {
            particles[i] = createParticle(true);
            continue;
          }
          if (p.x > width + 24) {
            p.x = -20;
          } else if (p.x < -24) {
            p.x = width + 20;
          }

          if (p.kind === "crystal") {
            drawCrystalFlake(p.x, p.y, p.radius, p.rotation, p.alpha);
          } else if (p.kind === "ember") {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(239, 68, 68, ${p.alpha})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(248, 250, 252, ${p.alpha})`;
            ctx.fill();
          }
        }
      }

      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);

    window.addEventListener("resize", () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    });

    window.addEventListener("mousemove", (event) => {
      const ratio = event.clientX / Math.max(width, 1) - 0.5;
      targetWind = ratio * 0.9;
    });

    window.addEventListener("scroll", () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(delta * 0.08, 3.2);
    });

    const toggleBtns = document.querySelectorAll(".holiday-toggle-toggle-js");
    toggleBtns.forEach((toggleBtn) => {
      toggleBtn.addEventListener("click", () => {
        holidayActive = !holidayActive;
        if (holidayActive) {
          document.body.classList.remove("holiday-motion-off");
          toggleBtns.forEach((btn) => btn.classList.add("active"));
          for (let b = 0; b < 14; b = b + 1) {
            const burstFlake = createParticle(true);
            burstFlake.y = 70 + Math.random() * 40;
            burstFlake.kind = "crystal";
            burstFlake.speedY = 1.4 + Math.random() * 1.2;
            particles.push(burstFlake);
          }
          if (particles.length > totalParticles + 28) {
            particles.splice(0, 14);
          }
        } else {
          document.body.classList.add("holiday-motion-off");
          toggleBtns.forEach((btn) => btn.classList.remove("active"));
        }
      });
    });
  };
})();
