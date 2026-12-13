(function () {
  window.PdlApp = window.PdlApp || {};

  const cfg = window.PdlApp.CONFIG || {};
  const urls = cfg.URLS || {};
  const brandName = cfg.BRAND_NAME || "Pdl.ai";
  const version = cfg.BOT_VERSION || "v.3.2.2";
  const supportUrl = urls.SUPPORT_INVITE || "#";
  const githubUrl = urls.GITHUB_REPO || "#";
  const privacyUrl = urls.PRIVACY_PAGE || "./privacy.html";
  const termsUrl = urls.TERMS_PAGE || "./terms.html";

  /**
   * Single source of truth for all footer texts, links, and columns.
   * All URLs and version values are inherited from js/config.js.
   */
  window.PdlApp.FOOTER_DATA = {
    brandName: brandName,
    brandTag: "APP",
    brandLogo: "./assets/icones/dancing-pdl.gif",
    releaseLabel: `Release ${version}`,
    disclaimer:
      "Fan-made Discord bot. Pdl.ai is not affiliated with or endorsed by the creators of South Park. The Cartman artwork is used purely out of fan appreciation with no commercial intent.",
    copyright: "Copyright © 2024 - 2026 Pdl.ai. All rights reserved.",
    backToTopLabel: "Back to Top",
    columns: [
      {
        title: "Navigation",
        colSpanClass: "lg:col-span-3",
        links: [
          { label: "Overview", href: "#hero", external: false },
          { label: "Privacy Policy", href: privacyUrl, external: false, extraClass: "privacy-link" },
          { label: "General Terms of Use", href: termsUrl, external: false, extraClass: "terms-link" },
        ],
      },
      {
        title: "Capabilities",
        colSpanClass: "lg:col-span-3",
        links: [
          { label: "Scam Shield", href: "#feature-scam-shield", external: false },
          { label: "Gatekeeper Entry Filter", href: "#feature-gatekeeper", external: false },
          { label: "Agentic Server Copilot", href: "#feature-agentic", external: false },
          { label: "Voice Music Player", href: "#feature-music", external: false },
          { label: "Tickets System", href: "#feature-tickets", external: false },
        ],
      },
      {
        title: "Community",
        colSpanClass: "lg:col-span-2",
        links: [
          { label: "Support Discord", href: supportUrl, external: true, extraClass: "support-invite-link" },
          { label: "GitHub", href: githubUrl, external: true, extraClass: "github-link" },
        ],
      },
    ],
  };
})();
