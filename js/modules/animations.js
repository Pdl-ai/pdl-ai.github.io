(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Initializes GSAP ScrollTrigger choreography across the page.
   */
  window.PdlApp.initVisualEffects = function () {
    if (typeof gsap === "undefined") {
      return;
    }

    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero spring entrance
    gsap.from("#hero-copy > *", {
      opacity: 0,
      y: 34,
      duration: 0.95,
      stagger: 0.12,
      ease: "expo.out",
    });

    gsap.from("#hero-visual .spotlight-card", {
      opacity: 0,
      y: 40,
      scale: 0.92,
      duration: 1.1,
      delay: 0.15,
      ease: "expo.out",
    });

    if (typeof ScrollTrigger === "undefined") {
      return;
    }

    // Subtle Hero parallax
    gsap.to("#hero-visual .spotlight-card", {
      yPercent: -10,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Section titles reveal
    document.querySelectorAll("#features h2, #commands h2, #testimonials h2, #demos h2").forEach((heading) => {
      gsap.from(heading, {
        opacity: 0,
        y: 32,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: heading,
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      });
    });

    // Alternating card-free feature rows directional reveal
    gsap.utils.toArray("#features .feature-row").forEach((row, index) => {
      const isReversed = index % 2 === 1;
      const visualCol = row.querySelector(".feature-visual-col");
      const copyCol = row.querySelector(".feature-copy-col");

      if (visualCol) {
        gsap.from(visualCol, {
          opacity: 0,
          x: isReversed ? 36 : -36,
          scale: 0.92,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: {
            trigger: row,
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        });
      }

      if (copyCol) {
        gsap.from(copyCol, {
          opacity: 0,
          x: isReversed ? -32 : 32,
          y: 18,
          duration: 0.9,
          delay: 0.08,
          ease: "expo.out",
          scrollTrigger: {
            trigger: row,
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        });
      }
    });

    // Slash Commands studio reveal
    gsap.from("#commands .macos-segmented", {
      opacity: 0,
      y: 24,
      duration: 0.8,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#commands",
        start: "top 82%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from("#wb-chips-container", {
      opacity: 0,
      x: -28,
      duration: 0.9,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#wb-chips-container",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from("#commands .discord-chat-window", {
      opacity: 0,
      x: 28,
      scale: 0.96,
      duration: 0.95,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#commands .discord-chat-window",
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });

    // Community reviews marquee container reveal
    gsap.from("#testimonials .reviews-marquee-viewport", {
      opacity: 0,
      y: 36,
      duration: 0.9,
      ease: "expo.out",
      scrollTrigger: {
        trigger: "#testimonials .reviews-marquee-viewport",
        start: "top 86%",
        toggleActions: "play none none reverse",
      },
    });

    // Demos showcase reveal
    gsap.utils.toArray("#demos .spotlight-card").forEach((card, index) => {
      gsap.from(card, {
        opacity: 0,
        y: 40,
        scale: 0.96,
        duration: 0.85,
        delay: (index % 2) * 0.08,
        ease: "expo.out",
        scrollTrigger: {
          trigger: card,
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      });
    });
  };
})();
