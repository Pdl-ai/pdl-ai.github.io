(function () {
  window.PdlApp = window.PdlApp || {};

  const ICONS = {
    back: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
    `,
    forward: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    `,
    reload: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <polyline points="21 3 21 9 15 9" />
      </svg>
    `,
    inspect: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    `,
    info: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    `,
  };

  /**
   * Custom macOS right-click context menu with Back, Forward, Reload, and Inspect.
   * All labels and toast text are loaded from js/data/context-menu.data.js.
   */
  window.PdlApp.initContextMenu = function () {
    const data = window.PdlApp.CONTEXT_MENU_DATA;
    if (!data) {
      return;
    }

    const menu = document.createElement("div");
    menu.id = "pdl-context-menu";
    menu.className = "pdl-context-menu";
    menu.setAttribute("role", "menu");
    menu.innerHTML = `
      <button type="button" class="pdl-context-item" data-action="back" role="menuitem">
        ${ICONS.back}
        <span>${data.backLabel}</span>
      </button>
      <button type="button" class="pdl-context-item" data-action="forward" role="menuitem">
        ${ICONS.forward}
        <span>${data.forwardLabel}</span>
      </button>
      <button type="button" class="pdl-context-item" data-action="reload" role="menuitem">
        ${ICONS.reload}
        <span>${data.reloadLabel}</span>
      </button>
      <div class="pdl-context-divider" role="separator"></div>
      <button type="button" class="pdl-context-item" data-action="inspect" role="menuitem">
        ${ICONS.inspect}
        <span>${data.inspectLabel}</span>
      </button>
    `;
    document.body.appendChild(menu);

    const toast = document.createElement("div");
    toast.id = "pdl-inspect-toast";
    toast.className = "pdl-inspect-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = `
      <div class="pdl-inspect-toast-icon" aria-hidden="true">
        ${ICONS.info}
      </div>
      <p class="pdl-inspect-toast-text">${data.inspectToast}</p>
    `;
    document.body.appendChild(toast);

    let lastTarget = null;
    let toastTimer = null;

    function hideMenu() {
      menu.classList.remove("open");
    }

    function hideToast() {
      toast.classList.remove("visible");
      if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
      }
    }

    function showToast() {
      if (toastTimer) {
        clearTimeout(toastTimer);
      }
      toast.classList.add("visible");
      toastTimer = setTimeout(() => {
        toast.classList.remove("visible");
        toastTimer = null;
      }, data.toastDurationMs || 4800);
    }

    function openMenu(clientX, clientY) {
      menu.style.left = "0px";
      menu.style.top = "0px";
      const rect = menu.getBoundingClientRect();
      const pad = 12;
      const maxX = window.innerWidth - rect.width - pad;
      const maxY = window.innerHeight - rect.height - pad;

      const finalX = Math.max(pad, Math.min(clientX, maxX));
      const finalY = Math.max(pad, Math.min(clientY, maxY));

      menu.style.left = `${finalX}px`;
      menu.style.top = `${finalY}px`;
      menu.classList.add("open");
    }

    document.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      lastTarget = event.target;
      openMenu(event.clientX, event.clientY);
    });

    menu.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-action]");
      if (!btn) {
        return;
      }

      const action = btn.getAttribute("data-action");
      hideMenu();

      if (action === "back") {
        window.history.back();
      } else if (action === "forward") {
        window.history.forward();
      } else if (action === "reload") {
        window.location.reload();
      } else if (action === "inspect") {
        if (lastTarget) {
          console.log(data.consolePrefix, lastTarget);
        }
        showToast();
      }
    });

    toast.addEventListener("click", hideToast);

    document.addEventListener("click", (event) => {
      if (!menu.contains(event.target)) {
        hideMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        hideMenu();
        hideToast();
      }
    });

    window.addEventListener("scroll", hideMenu, { passive: true });
    window.addEventListener("resize", hideMenu, { passive: true });
  };
})();
