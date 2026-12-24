(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Central configuration and single source of truth for all site URLs,
   * bot metadata, legal dates, and contact information.
   * Edit values here to update every page automatically.
   */
  window.PdlApp.CONFIG = {
    BRAND_NAME: "Pdl.ai",
    BOT_VERSION: "v.3.3.0",
    BOT_CLIENT_ID: "1294035883309142026",
    BOT_OAUTH_SCOPES: "bot applications.commands",
    BOT_OAUTH_PERMISSIONS: "1374678281399",

    // Legal and operator metadata shared by Privacy Policy and Terms of Use
    OWNER_NAME: "Nythique and the Pdl.ai development team",
    CONTACT_EMAIL: "nythique@proton.me",
    LEGAL_LAST_UPDATED: "December 12, 2026",

    // Centralized URLs used across header, hero, demos, footer, and legal pages
    URLS: {
      SITE: "https://ai.pcpdl.live",
      DASHBOARD: "https://pdlai.paxiz.org",
      SUPPORT_INVITE: "https://discord.gg/EQFKkB3SzB",
      GITHUB_ORG: "https://github.com/Pdl-ai",
      GITHUB_REPO: "https://github.com/Pdl-ai/pdl-ai.github.io",
      PRIVACY_PAGE: "./privacy.html",
      TERMS_PAGE: "./terms.html",
      DISCORD_PRIVACY: "https://discord.com/privacy",
      GITHUB_PRIVACY:
        "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
      GITHUB_TERMS:
        "https://docs.github.com/en/site-policy/github-terms/github-terms-of-service",
    },
  };

  /**
   * Builds the Discord OAuth2 invite URL dynamically without literal ampersands.
   */
  window.PdlApp.getBotInviteUrl = function () {
    const cfg = window.PdlApp.CONFIG;
    const oauthUrl = new URL("https://discord.com/oauth2/authorize");
    oauthUrl.searchParams.set("client_id", cfg.BOT_CLIENT_ID);
    oauthUrl.searchParams.set("scope", cfg.BOT_OAUTH_SCOPES);
    oauthUrl.searchParams.set("permissions", cfg.BOT_OAUTH_PERMISSIONS);
    return oauthUrl.toString();
  };

  function applyLinkTargets(selector, url, openInNewTab) {
    if (!url) {
      return;
    }
    const cleanUrl = url.trim();
    const isExternal =
      cleanUrl.startsWith("http://") || cleanUrl.startsWith("https://");
    const useNewTab = openInNewTab === false ? false : isExternal;

    document.querySelectorAll(selector).forEach((link) => {
      link.setAttribute("href", cleanUrl);
      if (useNewTab) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      } else {
        link.removeAttribute("target");
        link.removeAttribute("rel");
      }
    });
  }

  /**
   * Hydrates all dynamic URLs and version labels from window.PdlApp.CONFIG.
   */
  window.PdlApp.configureDynamicLinks = function () {
    const cfg = window.PdlApp.CONFIG;
    const urls = cfg.URLS || {};

    applyLinkTargets(".bot-invite-link", window.PdlApp.getBotInviteUrl(), true);
    applyLinkTargets(".dashboard-link", urls.DASHBOARD, false);
    applyLinkTargets(".support-invite-link", urls.SUPPORT_INVITE, true);
    applyLinkTargets(".github-link", urls.GITHUB_REPO, true);
    applyLinkTargets(".github-org-link", urls.GITHUB_ORG, true);
    applyLinkTargets(".privacy-link", urls.PRIVACY_PAGE, false);
    applyLinkTargets(".terms-link", urls.TERMS_PAGE, false);
  };
})();
