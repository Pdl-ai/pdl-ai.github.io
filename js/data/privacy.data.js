(function () {
  window.PdlApp = window.PdlApp || {};

  const cfg = window.PdlApp.CONFIG || {};
  const urls = cfg.URLS || {};
  const supportUrl = urls.SUPPORT_INVITE || "#";
  const githubOrgUrl = urls.GITHUB_ORG || "#";
  const discordPrivacyUrl = urls.DISCORD_PRIVACY || "#";
  const githubPrivacyUrl = urls.GITHUB_PRIVACY || "#";
  const lastUpdated = cfg.LEGAL_LAST_UPDATED || "December 12, 2026";
  const contactEmail = cfg.CONTACT_EMAIL || null;

  /**
   * Single source of truth for the entire Pdl.ai Privacy Policy page.
   * Shared URLs, contact email, and dates are inherited from js/config.js.
   */
  window.PdlApp.PRIVACY_DATA = {
    pageTitle: "Privacy Policy - Pdl.ai",
    metaDescription:
      "Learn how Pdl.ai collects, processes, protects, and deletes data across Discord servers and our web services.",
    kicker: "Legal",
    title: "Privacy Policy",
    lastUpdatedLabel: "Last updated",
    lastUpdatedDate: lastUpdated,
    introParagraphs: [
      "Among the types of data that Pdl.ai and this website process, either directly or through trusted third-party infrastructure, are Discord user identifiers, usernames, server identifiers, usage metrics, personal music playlists, and optional administrator configuration settings.",
      "Complete details on each category of data are provided in the dedicated sections of this Privacy Policy. Data may be provided voluntarily by a user or server administrator, or collected automatically when interacting with Pdl.ai commands and services on Discord. Unless stated otherwise, data requested during bot configuration or feature usage is required to deliver the requested feature, and withholding it may prevent Pdl.ai from providing that specific capability.",
      "Pdl.ai does not sell personal data to third parties and does not run advertising trackers on this website. Users are responsible for any third-party content or data they share with Pdl.ai inside Discord channels and confirm they hold the necessary consent to share it.",
    ],
    sections: [
      {
        id: "data-processing",
        title: "Data Processing",
        intro:
          "Data is collected solely to operate Pdl.ai features reliably, keep Discord communities safe from scams and raids, and allow server administrators to manage their communities.",
        subsections: [
          {
            id: "discord-authentication",
            title: "Discord Authentication",
            paragraphs: [
              "Pdl.ai operates on top of the Discord API provided by Discord Inc. When you interact with Pdl.ai through slash commands, interactive buttons, chat mentions, or future dashboard authentication, Discord transmits basic account metadata such as your Discord user ID, username, server membership, and roles required to execute your request and verify permissions.",
            ],
            links: [
              {
                label: "Discord Privacy Policy",
                href: discordPrivacyUrl,
              },
            ],
          },
          {
            id: "ai-chat-and-vision",
            title: "AI Chat and Vision",
            paragraphs: [
              "In channels where administrators enable AI chat, Pdl.ai reads messages when mentioned, replied to, or addressed by name, along with a short rolling buffer of recent channel messages kept in temporary memory so replies stay relevant to the active conversation. When a member shares an image for analysis, the image is processed solely to answer that request.",
              "Message contents and shared images are never sold and are not used by Pdl.ai to train proprietary models. Server moderators can inspect or wipe channel memory at any time, and personal AI preferences saved for a member are automatically purged if that member leaves or is removed from the server.",
            ],
          },
          {
            id: "scam-shield-gatekeeper",
            title: "Scam Shield and Gatekeeper",
            paragraphs: [
              "When enabled by a server administrator, Scam Shield inspects messages, links, embeds, forwarded messages, and attached images in real time to detect phishing links and fraudulent giveaway screenshots. Messages that pass inspection are immediately discarded from memory.",
              "When a malicious threat is confirmed, Pdl.ai logs the security incident for server staff and may record the offending Discord account identifier, incident origin, and documented reason inside the shared Gatekeeper reputation registry so participating servers can screen repeat scammers upon entry. Gatekeeper also checks Discord official Spammer safety flags during member arrivals and on-demand server audits.",
            ],
            bullets: [
              "Stored for confirmed security incidents: server ID, offending user ID, channel ID, detected threat indicator, action applied, and timestamp.",
              "Stored in the Gatekeeper registry: flagged Discord account ID, detection origin, documented reason, and incident timestamps.",
              "No private passwords, email addresses, or unrelated personal messages are stored by the security engine.",
            ],
          },
          {
            id: "playlists-and-profiles",
            title: "Playlists and Profiles",
            paragraphs: [
              "To power cross-server personal playlists, member profiles, leaderboards, and moderation history, Pdl.ai stores structured records tied to Discord identifiers in its database.",
            ],
            bullets: [
              "Personal music library: playlist names, track titles, artists, URLs, and playback order saved or imported by the user.",
              "Usage metrics: command counts, AI query counts, music listening counters, and daily activity totals retained on a rolling 30-day window.",
              "Moderation records: warnings, timeouts, kicks, bans, reasons, and acting moderator IDs configured by server staff.",
            ],
          },
          {
            id: "support-tickets",
            title: "Support Tickets",
            paragraphs: [
              "On servers using the Pdl.ai Tickets System, the bot stores server ticket settings, private ticket channel identifiers, creator user IDs, ticket status, and closure reasons. When a ticket is closed, a compressed conversation transcript may be archived so server staff can review resolved support requests.",
            ],
          },
          {
            id: "agentic-copilot",
            title: "Agentic Copilot",
            paragraphs: [
              "Server administrators who choose to enable the Agentic Server Copilot may configure their own external AI provider key and access policy. Administrator API keys are encrypted at rest and used exclusively to execute authorized requests for that specific server.",
              "Every copilot request, proposed plan, approval decision, and execution outcome is recorded in the server's audit log so administrators retain complete oversight over automated server changes.",
            ],
          },
          {
            id: "service-hosting",
            title: "Service Hosting",
            paragraphs: [
              "This informational website is hosted and distributed through GitHub Pages operated by GitHub Inc. Backend bot services, databases, and audio streaming nodes run on dedicated cloud infrastructure strictly to deliver uptime, low latency, and database persistence.",
            ],
            links: [
              {
                label: "GitHub Privacy Statement",
                href: githubPrivacyUrl,
              },
            ],
          },
        ],
      },
      {
        id: "retention-and-rights",
        title: "Retention and Rights",
        intro:
          "We keep data only for as long as necessary to operate the services requested by you or your server administrators.",
        subsections: [
          {
            id: "data-retention",
            title: "Data Retention",
            paragraphs: [
              "Temporary AI channel memory is held only in volatile memory and cleared automatically after inactivity or on moderator reset. Daily activity metrics follow a 30-day rolling retention cycle. Personal playlists, server configurations, ticket archives, and moderation records remain stored until deleted by the user, server administrators, or upon a verified deletion request.",
            ],
          },
          {
            id: "deletion-requests",
            title: "Deletion Requests",
            paragraphs: [
              "You may delete your personal music playlists directly inside Discord at any time. To request access to, correction of, or full removal of data associated with your Discord account or server, reach out to our team on the official Pdl.ai Support Server.",
            ],
            links: [
              {
                label: "Join Pdl.ai Support Server",
                href: supportUrl,
              },
            ],
          },
        ],
      },
      {
        id: "additional-info",
        title: "Additional Info",
        intro:
          "Supplementary legal disclosures covering compliance, operational diagnostics, and browser privacy signals.",
        subsections: [
          {
            id: "legal-action",
            title: "Legal Action",
            paragraphs: [
              "Personal data may be used for legal purposes by the Owner in court or in the stages leading to possible legal action arising from improper use of this website, the Pdl.ai bot, or related services.",
              "Users acknowledge that the Owner may be required to disclose data upon lawful request by public authorities.",
            ],
          },
          {
            id: "system-logs",
            title: "System Logs",
            paragraphs: [
              "For operation, security, and maintenance purposes, Pdl.ai and its infrastructure providers may collect technical system logs recording error diagnostics, interaction latency, and service events.",
            ],
          },
          {
            id: "do-not-track",
            title: "Do Not Track",
            paragraphs: [
              "This website does not use cross-site tracking cookies and does not actively alter its behavior in response to browser Do Not Track signals. To determine whether any third-party provider linked from this page honors Do Not Track requests, please review their respective privacy policies.",
            ],
          },
        ],
      },
      {
        id: "owner",
        title: "Owner",
        intro: null,
        subsections: [
          {
            id: "contact-owner",
            title: "Pdl.ai Team",
            paragraphs: [
              "Operated by Nythique and the Pdl.ai development team. For any privacy inquiry, security report, or data deletion request, contact us directly through our official Discord support server or GitHub organization.",
            ],
            contactEmail: contactEmail,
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
        ],
      },
    ],
  };
})();
