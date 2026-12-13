(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Fluid macOS floating header with sliding segmented pill indicator and mobile menu handling.
   */
  window.PdlApp.initFluidHeader = function () {
    const header = document.getElementById("main-header");
    const navTrack = document.getElementById("nav-track");
    const indicator = document.getElementById("nav-indicator");
    const navItems = document.querySelectorAll("#nav-track .nav-item");

    function moveIndicatorTo(element) {
      if (!element) {
        return;
      }
      if (!indicator) {
        return;
      }
      const left = element.offsetLeft;
      const width = element.offsetWidth;
      indicator.style.width = `${width}px`;
      indicator.style.transform = `translateX(${left - 3}px)`;
      indicator.style.opacity = "1";
    }

    const initialActive = document.querySelector("#nav-track .nav-item.active");
    if (initialActive) {
      setTimeout(() => moveIndicatorTo(initialActive), 100);
    }

    navItems.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        moveIndicatorTo(item);
      });
      item.addEventListener("click", () => {
        navItems.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");
        moveIndicatorTo(item);
      });
    });

    if (navTrack) {
      navTrack.addEventListener("mouseleave", () => {
        const currentActive = document.querySelector("#nav-track .nav-item.active");
        if (currentActive) {
          moveIndicatorTo(currentActive);
        }
      });
    }

    window.addEventListener("scroll", () => {
      if (header) {
        if (window.scrollY > 30) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      }

      const sections = ["hero", "features", "commands", "testimonials", "demos"];
      let currentSection = "hero";
      for (let i = 0; i < sections.length; i = i + 1) {
        const secId = sections[i];
        const el = document.getElementById(secId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) {
            currentSection = secId;
          }
        }
      }

      navItems.forEach((item) => {
        const href = item.getAttribute("href");
        if (href === `#${currentSection}`) {
          if (!item.classList.contains("active")) {
            navItems.forEach((n) => n.classList.remove("active"));
            item.classList.add("active");
            moveIndicatorTo(item);
          }
        }
      });
    });

    window.addEventListener("resize", () => {
      const currentActive = document.querySelector("#nav-track .nav-item.active");
      if (currentActive) {
        moveIndicatorTo(currentActive);
      }
    });

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobileMenu");
    const menuIcon = document.querySelector(".menu-icon");

    if (mobileBtn) {
      if (mobileMenu) {
        mobileBtn.addEventListener("click", (event) => {
          event.stopPropagation();
          if (mobileMenu.classList.contains("hidden")) {
            mobileMenu.classList.remove("hidden");
            if (menuIcon) {
              menuIcon.setAttribute("d", "M6 18L18 6M6 6l12 12");
            }
          } else {
            mobileMenu.classList.add("hidden");
            if (menuIcon) {
              menuIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
            }
          }
        });

        mobileMenu.querySelectorAll("a").forEach((mobileLink) => {
          mobileLink.addEventListener("click", () => {
            mobileMenu.classList.add("hidden");
            if (menuIcon) {
              menuIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
            }
          });
        });
      }
    }
  };
})();
