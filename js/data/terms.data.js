(function () {
  window.PdlApp = window.PdlApp || {};

  const cfg = window.PdlApp.CONFIG || {};
  const urls = cfg.URLS || {};
  const supportUrl = urls.SUPPORT_INVITE || "#";
  const githubOrgUrl = urls.GITHUB_ORG || "#";
  const githubTermsUrl = urls.GITHUB_TERMS || "#";
  const privacyPageUrl = urls.PRIVACY_PAGE || "./privacy.html";
  const lastUpdated = cfg.LEGAL_LAST_UPDATED || "December 12, 2026";
  const contactEmail = cfg.CONTACT_EMAIL || null;

  /**
   * Single source of truth for the entire Pdl.ai Terms of Use page.
   * Shared URLs, contact email, and dates are inherited from js/config.js.
   */
  window.PdlApp.TERMS_DATA = {
    pageTitle: "Terms of Use - Pdl.ai",
    metaDescription:
      "Review the General Terms of Use governing the Pdl.ai website and Discord bot services.",
    kicker: "Legal",
    title: "Terms of Use",
    lastUpdatedLabel: "Last updated",
    lastUpdatedDate: lastUpdated,
    introParagraphs: [
      "These General Terms of Use govern your access to and use of the Pdl.ai website and the Pdl.ai Discord application operated on the Discord platform.",
      "By accessing this website, inviting Pdl.ai to a Discord server, or interacting with any of its commands or automated features, you agree to be bound by these terms.",
    ],
    sections: [
      {
        id: "article-1-purpose",
        title: "Article 1: Purpose",
        paragraphs: [
          "These General Terms of Use legally frame the use of all Pdl.ai services, including this website and the Pdl.ai application operating on Discord Inc. infrastructure.",
          "They form a binding agreement between Pdl.ai, the project Owner, and any User accessing the website or interacting with the Discord application. Continued access to the services constitutes full acceptance of these terms.",
        ],
      },
      {
        id: "article-2-services",
        title: "Article 2: Services Overview",
        paragraphs: [
          "Pdl.ai extends standard Discord servers with automated security, moderation, conversational assistance, and entertainment tools designed to help administrators protect and manage their communities.",
          "Available capabilities include Scam Shield for link and image threat detection, Gatekeeper entry screening, natural AI chat and visual analysis, the Agentic Server Copilot, a Voice Music Player with portable playlists, the Tickets System, moderation tools, and member profiles. All core features are provided free of charge.",
        ],
      },
      {
        id: "article-3-legal-notice",
        title: "Article 3: Legal Notice",
        subsections: [
          {
            id: "project-operator",
            title: "Project Operator",
            paragraphs: [
              "Pdl.ai is an independent, non-commercial community project developed and operated by Nythique and the Pdl.ai development team.",
            ],
            contactEmail: contactEmail,
            bullets: [
              "Project Name: Pdl.ai",
              "Operator: Nythique and the Pdl.ai Team",
              "Status: Independent Non-Commercial Community Project",
              "Official Support: Pdl.ai Support Discord Server",
            ],
            links: [
              {
                label: "Pdl.ai Support Discord",
                href: supportUrl,
              },
              {
                label: "Pdl.ai on GitHub",
                href: githubOrgUrl,
              },
            ],
          },
          {
            id: "hosting-provider",
            title: "Hosting",
            paragraphs: [
              "This website is hosted and distributed via GitHub Pages, operated by GitHub Inc. Backend bot services, databases, and audio infrastructure run on dedicated cloud servers to ensure reliability and uptime.",
            ],
            links: [
              {
                label: "GitHub Terms of Service",
                href: githubTermsUrl,
              },
            ],
          },
        ],
      },
      {
        id: "article-4-access",
        title: "Article 4: Service Access",
        subsections: [
          {
            id: "article-4-1-website",
            title: "4.1 Website Access",
            paragraphs: [
              "This website provides access to Pdl.ai installation links for Discord, feature overviews, command references, official support resources, and future web dashboard settings authenticated through Discord OAuth2.",
              "For maintenance, updates, or technical outages, access to the website may be suspended temporarily or indefinitely without prior notice or justification. Service notices and outage updates are published on our official Support Server.",
            ],
            links: [
              {
                label: "Support Server",
                href: supportUrl,
              },
            ],
          },
          {
            id: "article-4-2-application",
            title: "4.2 Bot Access",
            paragraphs: [
              "Using the Pdl.ai application requires inviting it to a Discord server with the permissions needed for the features you enable. Configuration is managed directly inside Discord through slash commands and interactive panels, or through the web dashboard when available.",
              "Access to the bot may be interrupted for maintenance, updates, or platform outages without prior notice. The Owner also reserves the right to restrict or revoke bot access for any user or server engaging in abuse, spam, or violations of Discord Terms of Service.",
            ],
          },
        ],
      },
      {
        id: "article-5-data",
        title: "Article 5: Data Collection",
        paragraphs: [
          "Operating Pdl.ai requires processing essential Discord metadata, usage counters, server settings, playlists, security logs, and optional administrator configurations. Complete details on every category of data, retention periods, and deletion rights are documented in our Privacy Policy.",
          "To execute commands and protect communities accurately inside Discord, the application accesses specific platform data permitted by Discord Inc.:",
        ],
        bullets: [
          "Discord user ID, username, avatar, and server roles required to verify permissions and respond to requests.",
          "Core server information, channel identifiers, and administrator settings for the servers where Pdl.ai is installed.",
          "Feature-specific records such as personal playlists, ticket archives, security incidents, and Agentic Copilot audit logs when enabled.",
        ],
        links: [
          {
            label: "Read Privacy Policy",
            href: privacyPageUrl,
            external: false,
          },
        ],
      },
      {
        id: "article-6-ip",
        title: "Article 6: Intellectual Property",
        paragraphs: [
          "All original source code, interface designs, texts, and branding published on this website and within the Pdl.ai application are protected by Copyright © 2024 - 2026 Pdl.ai. Reproduction, redistribution, or reuse for commercial, advertising, or for-profit purposes without prior written authorization from the Owner is strictly prohibited.",
          "Pdl.ai is an independent, fan-made Discord application. It is not affiliated with, sponsored by, or endorsed by Discord Inc. or the creators of South Park. Any fan artwork featured on this project is displayed strictly out of appreciation with zero commercial intent.",
        ],
      },
      {
        id: "article-7-liability",
        title: "Article 7: Liability",
        paragraphs: [
          "Pdl.ai and its Owner cannot be held liable for any misuse of the bot, misconfigured moderation rules, or administrative actions approved by server staff through automated tools such as Scam Shield, Gatekeeper, or the Agentic Server Copilot. As a User, you agree to report any security vulnerability responsibly without exploiting it.",
          "The Owner shall not be held responsible for service interruptions caused by force majeure, third-party API downtime, or unforeseeable acts of third parties. While Pdl.ai applies industry-standard safeguards to protect stored data, absolute security cannot be guaranteed over public networks.",
        ],
      },
      {
        id: "article-8-documentation",
        title: "Article 8: Documentation",
        paragraphs: [
          "Usage guides, command references, and configuration instructions are authored and maintained by the Pdl.ai team to support administrators and community members. These resources are accessible directly from this website and on our official Discord Support Server.",
        ],
      },
      {
        id: "article-9-law",
        title: "Article 9: Governing Law",
        paragraphs: [
          "These General Terms of Use between the User and the Owner are governed by French law. In the event of a dispute that cannot be resolved amicably between both parties, the competent French courts shall hold exclusive jurisdiction.",
        ],
      },
    ],
  };
})();
