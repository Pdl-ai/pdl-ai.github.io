(function () {
  window.PdlApp = window.PdlApp || {};

  let activeCategory = "moderation";
  let activeCommandIndex = 0;

  function renderCategoryTabs() {
    const container = document.getElementById("wb-categories-container");
    const categories = window.PdlApp.WORKBENCH_CATEGORIES || [];
    if (!container) {
      return;
    }

    container.innerHTML = categories
      .map((cat) => {
        const isActive = cat.id === activeCategory ? "active" : "";
        return `
          <button
            type="button"
            data-wb-cat="${cat.id}"
            class="workbench-cat-btn ${isActive} px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white/75 hover:text-white flex items-center gap-2"
          >
            <span class="w-2 h-2 rounded-full ${cat.dotClass}"></span>
            <span>${cat.label}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderWorkbench() {
    const chipsContainer = document.getElementById("wb-chips-container");
    const syntaxBar = document.getElementById("wb-syntax-bar");
    const copyBtn = document.getElementById("wb-copy-btn");
    const previewStage = document.getElementById("wb-preview-stage");

    const commands = window.PdlApp.WORKBENCH_COMMANDS || {};
    const icons = window.PdlApp.CATEGORY_ICONS || {};
    const categories = window.PdlApp.WORKBENCH_CATEGORIES || [];
    const fallbackCat = categories.length > 0 ? categories[0].id : "moderation";

    const list = commands[activeCategory] || commands[fallbackCat] || [];
    const selected = list[activeCommandIndex] || list[0];
    const categoryIcon = icons[activeCategory] || icons[fallbackCat] || "";

    if (chipsContainer) {
      chipsContainer.innerHTML = list
        .map((cmd, idx) => {
          const isActive = idx === activeCommandIndex ? "active" : "";
          return `
            <button
              type="button"
              data-cmd-index="${idx}"
              class="slash-item ${isActive} flex items-center gap-3"
            >
              ${categoryIcon}
              <span class="font-mono-code font-semibold text-sm truncate">${cmd.name}</span>
            </button>
          `;
        })
        .join("");
    }

    if (selected) {
      if (syntaxBar) {
        const argsHTML = selected.args
          .map(
            (arg) =>
              `<span class="font-mono-code text-xs px-2 py-0.5 rounded bg-[#1e1f22] text-white">${arg}:</span>`,
          )
          .join("");

        syntaxBar.innerHTML = `
          <span class="font-mono-code font-bold text-sm text-white">
            ${selected.name}
          </span>
          ${argsHTML}
        `;
      }

      if (copyBtn) {
        copyBtn.textContent = `Copy ${selected.name}`;
        copyBtn.setAttribute("data-copy-value", selected.name);
      }

      if (previewStage) {
        previewStage.innerHTML = `
          <div class="animate-view space-y-1.5">
            <div class="discord-reply-spine flex items-center gap-2 text-xs text-[#b5bac1]">
              <img src="./assets/profils/tomiitomii301.webp" alt="Member" class="w-4 h-4 rounded-full object-cover" />
              <span class="font-semibold text-white">tomiitomii</span>
              <span>used</span>
              <span class="font-mono-code font-semibold text-white">${selected.name}</span>
            </div>

            <div class="flex items-start gap-4 pt-1">
              <img src="./assets/icones/dancing-pdl.gif" alt="Pdl.ai" class="w-10 h-10 rounded-full object-cover shrink-0 mt-0.5" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <span class="font-bold text-[15px] text-white hover:underline cursor-pointer">Pdl.ai</span>
                  <span class="app-tag">
                    <svg class="w-2.5 h-2.5" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M7.4 11.17 4 8.62l1-1.17 2.26 1.7 4.14-4.15 1.14 1.14-5.14 5.03Z" />
                    </svg>
                    APP
                  </span>
                  <span class="text-xs text-[#949ba4]">Today at 14:32</span>
                </div>
                <p class="text-[15px] text-[#dbdee1] leading-relaxed mt-1">
                  ${selected.botReply}
                </p>
              </div>
            </div>
          </div>
        `;
      }
    }
  }

  /**
   * Initializes interactive Slash Command browser, dynamic category tabs, and copy controls.
   */
  window.PdlApp.initWorkbench = function () {
    const categories = window.PdlApp.WORKBENCH_CATEGORIES || [];
    if (categories.length > 0) {
      activeCategory = categories[0].id;
    }

    renderCategoryTabs();
    renderWorkbench();

    const categoriesContainer = document.getElementById("wb-categories-container");
    if (categoriesContainer) {
      categoriesContainer.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-wb-cat]");
        if (!btn) {
          return;
        }
        const cat = btn.getAttribute("data-wb-cat");
        if (cat) {
          activeCategory = cat;
          activeCommandIndex = 0;
          categoriesContainer.querySelectorAll("[data-wb-cat]").forEach((b) => {
            b.classList.remove("active");
          });
          btn.classList.add("active");
          renderWorkbench();
        }
      });
    }

    const chipsContainer = document.getElementById("wb-chips-container");
    if (chipsContainer) {
      chipsContainer.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-cmd-index]");
        if (chip) {
          const idx = Number(chip.getAttribute("data-cmd-index"));
          if (!Number.isNaN(idx)) {
            activeCommandIndex = idx;
            renderWorkbench();
          }
        }
      });
    }

    const copyBtn = document.getElementById("wb-copy-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const val = copyBtn.getAttribute("data-copy-value") || "/ban";
        if (navigator.clipboard) {
          navigator.clipboard.writeText(val).catch(() => null);
        }
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = `Copy ${val}`;
        }, 1400);
      });
    }
  };
})();
