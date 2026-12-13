(function () {
  window.PdlApp = window.PdlApp || {};

  const LINK_ICON = `
    <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  `;

  const INTERNAL_LINK_ICON = `
    <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  `;

  function buildBodyBlocksHtml(block) {
    const paragraphsHtml = (block.paragraphs || [])
      .map((text) => `<p class="legal-prose">${text}</p>`)
      .join("");

    let bulletsHtml = "";
    if (block.bullets) {
      if (block.bullets.length > 0) {
        bulletsHtml = `
          <ul class="legal-list">
            ${block.bullets.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        `;
      }
    }

    const allLinks = Array.isArray(block.links) ? block.links.slice() : [];
    if (block.contactEmail) {
      allLinks.unshift({
        label: block.contactEmail,
        href: `mailto:${block.contactEmail}`,
      });
    }

    const linksHtml =
      allLinks.length > 0
        ? `
          <div class="flex flex-wrap gap-2.5 pt-2">
            ${allLinks
              .map((lnk) => {
                const isExternal = lnk.external !== false;
                const targetAttrs = isExternal
                  ? 'target="_blank" rel="noopener noreferrer"'
                  : "";
                const icon = isExternal ? LINK_ICON : INTERNAL_LINK_ICON;
                return `
                  <a
                    href="${lnk.href}"
                    ${targetAttrs}
                    class="legal-ext-link"
                  >
                    <span>${lnk.label}</span>
                    ${icon}
                  </a>
                `;
              })
              .join("")}
          </div>
        `
        : "";

    if (!paragraphsHtml) {
      if (!bulletsHtml) {
        if (!linksHtml) {
          return "";
        }
      }
    }

    return `
      <div class="space-y-3.5">
        ${paragraphsHtml}
        ${bulletsHtml}
        ${linksHtml}
      </div>
    `;
  }

  function buildSubsectionHtml(sub) {
    return `
      <div id="${sub.id}" class="legal-subsection">
        <h3 class="legal-subsection-title">
          <a href="#${sub.id}" class="legal-anchor-link">${sub.title}</a>
        </h3>
        ${buildBodyBlocksHtml(sub)}
      </div>
    `;
  }

  function buildSectionHtml(section) {
    const introHtml = section.intro
      ? `<p class="legal-section-intro">${section.intro}</p>`
      : "";

    const directBodyHtml = buildBodyBlocksHtml(section);
    const wrappedDirectBody = directBodyHtml
      ? `<div class="mt-4">${directBodyHtml}</div>`
      : "";

    const subsections = section.subsections || [];
    const subsectionsHtml =
      subsections.length > 0
        ? `
          <div class="space-y-8 mt-6">
            ${subsections.map(buildSubsectionHtml).join("")}
          </div>
        `
        : "";

    return `
      <section id="${section.id}" class="legal-section">
        <h2 class="legal-section-title">
          <a href="#${section.id}" class="legal-anchor-link">${section.title}</a>
        </h2>
        ${introHtml}
        ${wrappedDirectBody}
        ${subsectionsHtml}
      </section>
    `;
  }

  function buildTocHtml(sections) {
    return sections
      .map((section) => {
        const subsections = section.subsections || [];
        const subLinks = subsections
          .map(
            (sub) => `
              <li>
                <a href="#${sub.id}" class="legal-toc-sublink" data-toc-target="${sub.id}">
                  ${sub.title}
                </a>
              </li>
            `,
          )
          .join("");

        const subListHtml =
          subsections.length > 0
            ? `
              <ul class="space-y-1 pl-3 border-l border-white/10">
                ${subLinks}
              </ul>
            `
            : "";

        return `
          <div class="space-y-1.5">
            <a href="#${section.id}" class="legal-toc-link" data-toc-target="${section.id}">
              ${section.title}
            </a>
            ${subListHtml}
          </div>
        `;
      })
      .join("");
  }

  function initTocScrollSpy() {
    const tocLinks = document.querySelectorAll("[data-toc-target]");
    if (tocLinks.length === 0) {
      return;
    }

    const targets = [];
    tocLinks.forEach((link) => {
      const id = link.getAttribute("data-toc-target");
      if (id) {
        const el = document.getElementById(id);
        if (el) {
          targets.push({ id, el });
        }
      }
    });

    function updateActive() {
      let currentId = targets.length > 0 ? targets[0].id : "";
      for (let i = 0; i < targets.length; i = i + 1) {
        const rect = targets[i].el.getBoundingClientRect();
        if (rect.top <= 160) {
          currentId = targets[i].id;
        }
      }

      tocLinks.forEach((link) => {
        const id = link.getAttribute("data-toc-target");
        if (id === currentId) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  /**
   * Renders a legal document page from centralized data (PRIVACY_DATA or TERMS_DATA).
   */
  window.PdlApp.renderLegalPage = function (dataKey) {
    const root = document.getElementById("legal-root");
    const data = window.PdlApp[dataKey];
    if (!root) {
      return;
    }
    if (!data) {
      return;
    }

    if (data.pageTitle) {
      document.title = data.pageTitle;
    }

    const introHtml = (data.introParagraphs || [])
      .map((p) => `<p class="legal-prose">${p}</p>`)
      .join("");

    const sectionsHtml = (data.sections || []).map(buildSectionHtml).join("");
    const tocHtml = buildTocHtml(data.sections || []);

    root.innerHTML = `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24">
        <!-- Legal Page Header -->
        <header class="max-w-3xl space-y-4 pb-10 border-b border-white/10">
          <span class="inline-block text-xs font-mono-code uppercase tracking-widest font-semibold text-red-500">
            ${data.kicker}
          </span>
          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            ${data.title}
          </h1>
          <div class="pt-1 text-xs font-mono-code text-white/45">
            <span>${data.lastUpdatedLabel}: ${data.lastUpdatedDate}</span>
          </div>
        </header>

        <!-- Two-Column Layout: Sticky TOC + Editorial Legal Content -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
          <aside class="hidden lg:block lg:col-span-4 sticky top-28">
            <div class="legal-toc space-y-5">
              <div class="text-xs font-mono-code uppercase tracking-widest font-semibold text-white/45">
                On This Page
              </div>
              <nav class="space-y-4">
                ${tocHtml}
              </nav>
            </div>
          </aside>

          <article class="lg:col-span-8 space-y-12">
            <div class="space-y-4">
              ${introHtml}
            </div>
            ${sectionsHtml}
            <div class="pt-8 border-t border-white/10 text-xs font-mono-code text-white/45">
              ${data.lastUpdatedLabel}: ${data.lastUpdatedDate}
            </div>
          </article>
        </div>
      </div>
    `;

    initTocScrollSpy();
  };
})();
