(function () {
  window.PdlApp = window.PdlApp || {};

  window.PdlApp.CAPABILITIES = [
    {
      id: "feature-scam-shield",
      kicker: "24/7 Community Protection",
      title: "Scam Shield",
      themeClass: "",
      description:
        "Standard bots only block obvious text links, letting fake Nitro, Steam, and celebrity giveaway screenshots slip right through. Scam Shield deploys one-click native Discord AutoMod rules, catches visual scams and disguised links in real time, and triggers emergency raid lockdown whenever an attack hits.",
      visualHtml: `
        <div class="feature-scene">
          <div class="feature-orbit-ring"></div>
          <div class="feature-orbit-ring-inner"></div>
          <div class="feature-orbit-core">
            <svg class="w-24 h-24" viewBox="0 0 96 96" fill="none">
              <rect x="14" y="20" width="68" height="54" rx="12" fill="#26262c" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2" />
              <path d="M26 60l14-15 11 10 14-17 11 22H26Z" fill="#ffffff" fill-opacity="0.24" />
              <circle cx="35" cy="35" r="4.8" fill="#ffffff" fill-opacity="0.55" />
              <g class="scan-beam-line">
                <rect x="16" y="42" width="64" height="10" rx="5" fill="#ef4444" fill-opacity="0.26" />
                <line x1="16" y1="47" x2="80" y2="47" stroke="#ef4444" stroke-width="3.2" stroke-linecap="round" />
              </g>
            </svg>
          </div>
        </div>
      `,
    },
    {
      id: "feature-gatekeeper",
      kicker: "Proactive Border Security",
      title: "Gatekeeper Entry Filter",
      themeClass: "",
      description:
        "Why wait for a known scammer to post before reacting? Gatekeeper screens every new arrival at the door against thousands of verified threat records and audits your existing server anytime to expose sleeper accounts.",
      visualHtml: `
        <div class="feature-scene">
          <div class="feature-orbit-ring"></div>
          <div class="feature-orbit-ring-inner"></div>
          <div class="feature-orbit-core">
            <svg class="w-24 h-24" viewBox="0 0 96 96" fill="none">
              <path d="M48 11 19 22v22c0 19.6 12.2 37.2 29 42.5 16.8-5.3 29-22.9 29-42.5V22L48 11Z" fill="#26262c" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2.2" />
              <circle cx="48" cy="40" r="10" fill="#ffffff" />
              <path d="M32 64c0-7.8 7.2-13.5 16-13.5S64 56.2 64 64" stroke="#ffffff" stroke-opacity="0.85" stroke-width="3.8" stroke-linecap="round" />
            </svg>
          </div>
        </div>
      `,
    },
    {
      id: "feature-agentic",
      kicker: "Autonomous Staff Assistant",
      title: "Agentic Server Copilot",
      themeClass: "",
      description:
        "Describe what you want to build or reorganize in plain language, and let your staff copilot plan and execute it safely inside Discord. Create channels, manage roles and permissions, configure AutoMod, and organize your server with clear previews and full audit logs.",
      visualHtml: `
        <div class="feature-scene">
          <div class="feature-orbit-ring"></div>
          <div class="feature-orbit-ring-inner"></div>
          <div class="feature-orbit-core">
            <svg class="w-24 h-24" viewBox="0 0 96 96" fill="none">
              <rect x="18" y="18" width="24" height="24" rx="7" fill="#26262c" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2" />
              <rect x="54" y="18" width="24" height="24" rx="7" fill="#ef4444" />
              <rect x="18" y="54" width="24" height="24" rx="7" fill="#ffffff" />
              <rect x="54" y="54" width="24" height="24" rx="7" fill="#26262c" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2" />
              <path d="M42 30 H54 M66 42 V54 M54 66 H42" stroke="#ffffff" stroke-opacity="0.65" stroke-width="2.4" stroke-linecap="round" />
              <circle cx="66" cy="30" r="4" fill="#ffffff" />
              <path d="M26 66 L29 69 L35 63" stroke="#141418" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
        </div>
      `,
    },
    {
      id: "feature-natural-ai",
      kicker: "Living Server Companion",
      title: "Talk to It, and It Acts",
      themeClass: "",
      description:
        "Skip robotic commands for everyday moments. Just mention Pdl.ai or say its name to join the discussion naturally, remember your community context, and even launch or control voice music straight from a normal message.",
      visualHtml: `
        <div class="feature-scene">
          <div class="feature-orbit-ring"></div>
          <div class="feature-orbit-ring-inner"></div>
          <div class="feature-orbit-core">
            <svg class="w-24 h-24" viewBox="0 0 96 96" fill="none">
              <path d="M34 18h36a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12h-5v8.5c0 2-2.3 3.1-3.9 1.8L51.5 58H34a12 12 0 0 1-12-12V30a12 12 0 0 1 12-12Z" fill="#26262c" stroke="#ffffff" stroke-opacity="0.24" stroke-width="2" />
              <path d="M22 34h34a12 12 0 0 1 12 12v15a12 12 0 0 1-12 12H36.5l-9.6 7.8c-1.6 1.3-3.9.2-3.9-1.8v-6h-1a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12Z" fill="#ffffff" />
              <circle cx="29" cy="53.5" r="3.4" fill="#ef4444" />
              <circle cx="39.5" cy="53.5" r="3.4" fill="#ef4444" />
              <circle cx="50" cy="53.5" r="3.4" fill="#ef4444" />
            </svg>
          </div>
        </div>
      `,
    },
    {
      id: "feature-web-vision",
      kicker: "Always Up to Date",
      title: "Web and Visual Sight",
      themeClass: "",
      description:
        "Discord chats move fast with memes, screenshots, and breaking news. Pdl.ai sees every picture shared in your channels and searches the live web whenever your members need fresh facts from five minutes ago.",
      visualHtml: `
        <div class="feature-scene">
          <div class="feature-orbit-ring"></div>
          <div class="feature-orbit-ring-inner"></div>
          <div class="feature-orbit-core">
            <svg class="w-24 h-24" viewBox="0 0 96 96" fill="none">
              <circle cx="48" cy="48" r="30" fill="#26262c" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2.2" />
              <ellipse cx="48" cy="48" rx="14" ry="30" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2" />
              <line x1="19" y1="37" x2="77" y2="37" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2" />
              <line x1="19" y1="59" x2="77" y2="59" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2" />
              <circle cx="48" cy="48" r="7" fill="#ef4444" />
              <circle cx="48" cy="48" r="2.8" fill="#ffffff" />
            </svg>
          </div>
        </div>
      `,
    },
    {
      id: "feature-music",
      kicker: "Your Music, Everywhere",
      title: "Voice Music Player",
      themeClass: "",
      description:
        "Stop rebuilding your queue every evening. Import public playlists from Spotify, YouTube, or SoundCloud straight into your personal library and launch them in one click on any server with crisp voice playback.",
      visualHtml: `
        <div class="feature-scene">
          <div class="feature-orbit-ring"></div>
          <div class="feature-orbit-ring-inner"></div>
          <div class="feature-orbit-core">
            <svg class="w-24 h-24" viewBox="0 0 96 96" fill="none">
              <g class="vinyl-disc-spin">
                <circle cx="44" cy="50" r="32" fill="#1e1e26" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2" />
                <circle cx="44" cy="50" r="25" stroke="#a855f7" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="18 8" />
                <circle cx="44" cy="50" r="19" stroke="#ec4899" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="14 10" />
                <circle cx="44" cy="50" r="11" fill="#8b5cf6" />
                <circle cx="44" cy="50" r="4" fill="#141418" />
              </g>
              <circle cx="77" cy="22" r="5" fill="#2e2e38" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.6" />
              <path d="M77 22 L73 46 L63 56" stroke="#e4e4e7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
              <rect x="57" y="54" width="8" height="4.5" rx="1.5" transform="rotate(-42 57 54)" fill="#ec4899" />
            </svg>
          </div>
        </div>
      `,
    },
    {
      id: "feature-tickets",
      kicker: "Private Member Support",
      title: "Tickets System",
      themeClass: "",
      description:
        "Manage support requests, partnership inquiries, and moderation appeals right inside Discord with zero external web dashboards. Members open private staff-routed channels in one click with clean closure logs.",
      visualHtml: `
        <div class="feature-scene">
          <div class="feature-orbit-ring"></div>
          <div class="feature-orbit-ring-inner"></div>
          <div class="feature-orbit-core">
            <svg class="w-24 h-24" viewBox="0 0 96 96" fill="none">
              <path d="M16 26h64a6 6 0 0 1 6 6v8.5a6.5 6.5 0 0 0 0 13V62a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6v-8.5a6.5 6.5 0 0 0 0-13V32a6 6 0 0 1 6-6Z" fill="#ffffff" />
              <line x1="36" y1="26" x2="36" y2="68" stroke="#141418" stroke-width="2.6" stroke-dasharray="5 5" stroke-linecap="round" />
              <rect x="45" y="39" width="28" height="5" rx="2.5" fill="#141418" />
              <rect x="45" y="49" width="18" height="5" rx="2.5" fill="#ef4444" />
            </svg>
          </div>
        </div>
      `,
    },
  ];
})();
