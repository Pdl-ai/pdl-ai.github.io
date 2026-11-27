const GUILD_ID = "1460035966931570886";
const WIDGET_JSON_URL = "https://discord.com/api/guilds/1460035966931570886/widget.json";
const BOT_CLIENT_ID = "1294035883309142026";

const CATEGORY_ICONS = {
  music: `<span class="w-7 h-7 bg-purple-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" fill="white" fill-opacity="0.22"/><path d="M9.8 15.8V8.2c0-.48.34-.9.81-1l6-1.3c.62-.13 1.2.34 1.2.98v6.62a2.5 2.5 0 1 1-1.6-2.33V8.42l-4.81 1.04v6.34a2.5 2.5 0 1 1-1.6-2.33Z" fill="white"/></svg></span>`,
  moderation: `<span class="w-7 h-7 bg-blue-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 2.5 4.8 5.5v5.5c0 5 3.1 9.6 7.2 11 4.1-1.4 7.2-6 7.2-11V5.5L12 2.5Z" fill="white" fill-opacity="0.34"/><path d="M12 4.8 6.6 7.05v4c0 3.85 2.32 7.4 5.4 8.58 3.08-1.18 5.4-4.73 5.4-8.58v-4L12 4.8Z" fill="white"/><path d="m9.7 12.1 1.55 1.55 3.25-3.4" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`,
  tickets: `<span class="w-7 h-7 bg-emerald-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M4.5 6.5h15A1.5 1.5 0 0 1 21 8v2.1a2 2 0 0 0 0 3.8V16a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16v-2.1a2 2 0 0 0 0-3.8V8a1.5 1.5 0 0 1 1.5-1.5Z" fill="white"/><path d="M9.5 6.5v11" stroke="#10b981" stroke-width="1.8" stroke-dasharray="2 2" stroke-linecap="round"/></svg></span>`,
  utility: `<span class="w-7 h-7 bg-amber-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg></span>`,
};

/**
 * Public commands where Pdl.ai explains what each command does in a realistic Discord chat message.
 */
const WORKBENCH_COMMANDS = {
  music: [
    {
      name: "/music play",
      args: ["query", "source"],
      botReply:
        "This command plays a song or a full playlist in your voice channel. Pass a track name or link in <span class='discord-inline-code'>query</span> and optionally pick YouTube or SoundCloud in <span class='discord-inline-code'>source</span>.",
    },
    {
      name: "/music playlist save",
      args: ["name"],
      botReply:
        "Saves the active server playback queue as a personal playlist under your chosen <span class='discord-inline-code'>name</span> so you can load it anytime.",
    },
    {
      name: "/music playlist play",
      args: ["name"],
      botReply:
        "Loads and immediately starts playing your saved personal playlist matching <span class='discord-inline-code'>name</span> in your voice channel.",
    },
    {
      name: "/music playlist list",
      args: [],
      botReply:
        "Lists all your saved personal playlists with an interactive menu so you can pick and launch any playlist with one click.",
    },
    {
      name: "/music playlist delete",
      args: ["name"],
      botReply:
        "Removes a saved personal playlist matching <span class='discord-inline-code'>name</span> from your profile.",
    },
    {
      name: "/music playlist import",
      args: ["name", "url"],
      botReply:
        "Imports an external public playlist from <span class='discord-inline-code'>url</span> directly into your personal library under your chosen <span class='discord-inline-code'>name</span>.",
    },
    {
      name: "/music seek",
      args: ["position"],
      botReply:
        "Jumps directly to a specific timestamp in the currently playing track using a <span class='discord-inline-code'>position</span> such as 1:30 or 90s.",
    },
    {
      name: "/music shuffle",
      args: [],
      botReply:
        "Randomizes the playback order of all upcoming tracks waiting in your server queue.",
    },
    {
      name: "/music queue",
      args: [],
      botReply:
        "Displays the track currently playing along with the full list of upcoming songs waiting in your server queue.",
    },
    {
      name: "/music skip",
      args: [],
      botReply:
        "Skips the song that is currently playing and immediately starts the next track in the queue.",
    },
    {
      name: "/music nowplaying",
      args: [],
      botReply:
        "Shows details about the active track including its title, artist, duration, current volume, and loop mode.",
    },
    {
      name: "/music loop",
      args: ["mode"],
      botReply:
        "Changes the repeat behavior for your voice session. Set <span class='discord-inline-code'>mode</span> to repeat the current track, loop the entire queue, or turn looping off.",
    },
    {
      name: "/music volume",
      args: ["level"],
      botReply:
        "Adjusts the playback volume of the bot in your voice channel. Choose a <span class='discord-inline-code'>level</span> between 0 and 150 percent.",
    },
    {
      name: "/music pause",
      args: [],
      botReply:
        "Pauses the current track right where it is so you can resume it later with <span class='discord-inline-code'>/music resume</span>.",
    },
    {
      name: "/music resume",
      args: [],
      botReply:
        "Resumes audio playback of a paused track right from the moment it was paused.",
    },
    {
      name: "/music stop",
      args: [],
      botReply:
        "Stops active audio playback, clears the server queue, and cleanly leaves the voice channel.",
    },
    {
      name: "/vocal connect",
      args: [],
      botReply:
        "Summons me directly into the voice channel you are currently connected to so I am ready for audio playback.",
    },
    {
      name: "/vocal disconnect",
      args: [],
      botReply:
        "Disconnects me from the active voice channel and ends the current audio session.",
    },
  ],
  moderation: [
    {
      name: "/clear",
      args: ["amount", "target"],
      botReply:
        "Deletes up to 100 recent messages at once in the current channel. You can set <span class='discord-inline-code'>amount</span> and optionally filter by a specific <span class='discord-inline-code'>target</span> member.",
    },
    {
      name: "/ban",
      args: ["target", "reason", "delete_messages"],
      botReply:
        "Permanently bans a member from the server. You can provide a <span class='discord-inline-code'>reason</span> for the audit log and choose whether to purge their recent messages.",
    },
    {
      name: "/unban",
      args: ["user_id", "reason"],
      botReply:
        "Revokes an active server ban using the user Discord ID in <span class='discord-inline-code'>user_id</span> so they can rejoin the server.",
    },
    {
      name: "/kick",
      args: ["target", "reason"],
      botReply:
        "Expels a <span class='discord-inline-code'>target</span> member from the server and records the action and <span class='discord-inline-code'>reason</span> in the server disciplinary history.",
    },
    {
      name: "/mute",
      args: ["target", "duration", "reason"],
      botReply:
        "Applies a temporary timeout to a member for the specified <span class='discord-inline-code'>duration</span> so they cannot send messages or join voice.",
    },
    {
      name: "/unmute",
      args: ["target", "reason"],
      botReply:
        "Immediately removes an active timeout from a <span class='discord-inline-code'>target</span> member and restores their chat permissions.",
    },
    {
      name: "/warn",
      args: ["target", "reason"],
      botReply:
        "Sends an official warning notice to a <span class='discord-inline-code'>target</span> member and records the <span class='discord-inline-code'>reason</span> for server moderators.",
    },
    {
      name: "/offenses view",
      args: ["target"],
      botReply:
        "Displays the full disciplinary history for a <span class='discord-inline-code'>target</span> member, including total warnings, timeouts, kicks, and bans.",
    },
    {
      name: "/offenses remove",
      args: ["id"],
      botReply:
        "Deletes a specific disciplinary record from the server logs using its unique offense <span class='discord-inline-code'>id</span> number.",
    },
    {
      name: "/offenses clear",
      args: ["target"],
      botReply:
        "Wipes all recorded disciplinary offenses for a <span class='discord-inline-code'>target</span> member on your server.",
    },
    {
      name: "/raidmode",
      args: ["action", "reason"],
      botReply:
        "Toggles emergency server raid lockdown. Setting <span class='discord-inline-code'>action</span> to enable pauses all server invites and elevates verification requirements.",
    },
    {
      name: "/gatekeeper status",
      args: [],
      botReply:
        "Displays the active Gatekeeper entry screening state and designated security alert channel for this server.",
    },
    {
      name: "/gatekeeper config",
      args: ["enabled", "channel"],
      botReply:
        "Enables or disables automatic Gatekeeper entry screening and sets the text <span class='discord-inline-code'>channel</span> for real-time security alerts.",
    },
    {
      name: "/gatekeeper scan",
      args: [],
      botReply:
        "Audits all members currently in the server to uncover known scammers, spammers, and suspicious accounts.",
    },
    {
      name: "/lock",
      args: ["channel"],
      botReply:
        "Locks a text <span class='discord-inline-code'>channel</span> immediately so regular members cannot send new messages or create threads.",
    },
    {
      name: "/unlock",
      args: ["channel"],
      botReply:
        "Unlocks a previously restricted text <span class='discord-inline-code'>channel</span> and restores normal messaging permissions for members.",
    },
  ],
  tickets: [
    {
      name: "/ticket setup",
      args: ["channel", "category", "role", "logs"],
      botReply:
        "Installs the interactive support ticket creation panel in <span class='discord-inline-code'>channel</span> and links your ticket <span class='discord-inline-code'>category</span>, staff <span class='discord-inline-code'>role</span>, and audit <span class='discord-inline-code'>logs</span>.",
    },
    {
      name: "/ticket config",
      args: ["category", "role", "logs", "limit", "enabled"],
      botReply:
        "Views or updates your server support ticket settings, including the staff <span class='discord-inline-code'>role</span>, per-user ticket <span class='discord-inline-code'>limit</span>, and system status.",
    },
    {
      name: "/ticket close",
      args: ["reason"],
      botReply:
        "Closes the current support ticket channel, locks member messaging, and dispatches a summary with your <span class='discord-inline-code'>reason</span> to the ticket log channel.",
    },
    {
      name: "/ticket open",
      args: [],
      botReply:
        "Reopens a closed support ticket channel and restores messaging access for the ticket creator.",
    },
    {
      name: "/ticket add",
      args: ["member"],
      botReply:
        "Grants an additional <span class='discord-inline-code'>member</span> permission to view and participate in the current support ticket channel.",
    },
    {
      name: "/ticket remove",
      args: ["member"],
      botReply:
        "Revokes access for a <span class='discord-inline-code'>member</span> from the current support ticket channel.",
    },
  ],
  utility: [
    {
      name: "/help",
      args: [],
      botReply:
        "Opens the interactive help menu inside Discord where you can browse all commands, AI conversation tips, music controls, and security features.",
    },
    {
      name: "/settings",
      args: [],
      botReply:
        "Opens the server configuration panel for administrators to choose authorized AI chat channels, Anti-Scam monitored channels, alert logs, and automatic sanctions.",
    },
    {
      name: "/profile",
      args: ["target"],
      botReply:
        "Displays a member server profile card showing roles, join dates, saved personal music playlists, and disciplinary record summaries.",
    },
    {
      name: "/checkurl",
      args: ["url"],
      botReply:
        "Scans any web address or domain passed in <span class='discord-inline-code'>url</span> on demand to detect phishing, malware, or scam threats.",
    },
    {
      name: "/memory inspect",
      args: [],
      botReply:
        "Displays real-time AI conversation memory stats for the current channel, including active dialogue turns, ambient timeline events, and token usage.",
    },
    {
      name: "/memory reset",
      args: [],
      botReply:
        "Wipes the active AI conversation context and ambient timeline in the current channel so Pdl.ai starts fresh.",
    },
    {
      name: "/say",
      args: ["message", "title", "channel"],
      botReply:
        "Publishes a clean formatted announcement with your <span class='discord-inline-code'>title</span> and <span class='discord-inline-code'>message</span> in the selected <span class='discord-inline-code'>channel</span>.",
    },
    {
      name: "/feedback",
      args: ["message"],
      botReply:
        "Sends your bug report or feature idea written in <span class='discord-inline-code'>message</span> directly to the development team.",
    },
    {
      name: "/ping",
      args: [],
      botReply:
        "Checks my current response speed by measuring the round-trip message latency and the live Discord WebSocket heartbeat.",
    },
    {
      name: "/invite",
      args: [],
      botReply:
        "Shares direct buttons to invite me to another Discord server or join the official Pdl.ai support server.",
    },
  ],
};

const BENTO_SONGS = [
  {
    title: "Harder, Better, Faster, Stronger",
    artist: "Daft Punk • Discovery",
    loop: "Playlist: Late Night Vibes",
  },
  {
    title: "Instant Crush",
    artist: "Daft Punk • Random Access Memories",
    loop: "Loop: Track",
  },
  {
    title: "Genesis",
    artist: "Justice • Cross",
    loop: "Shuffle: Active",
  },
];

let activeCategory = "music";
let activeCommandIndex = 0;
let currentSongIndex = 0;
let heroAudioPaused = false;

/**
 * Sets OAuth2 and Widget URLs dynamically without literal ampersands.
 */
function configureDynamicLinks() {
  const oauthUrl = new URL("https://discord.com/oauth2/authorize");
  oauthUrl.searchParams.set("client_id", BOT_CLIENT_ID);
  oauthUrl.searchParams.set("scope", "bot applications.commands");
  oauthUrl.searchParams.set("permissions", "8");

  document.querySelectorAll(".bot-invite-link").forEach((link) => {
    link.setAttribute("href", oauthUrl.toString());
  });

  const widgetFrame = document.getElementById("discord-widget-frame");
  if (widgetFrame) {
    const widgetUrl = new URL("https://discord.com/widget");
    widgetUrl.searchParams.set("id", GUILD_ID);
    widgetUrl.searchParams.set("theme", "dark");
    widgetFrame.setAttribute("src", widgetUrl.toString());
  }
}

/**
 * Removes parentheses from external API labels to keep UI clean.
 */
function sanitizeLabel(text) {
  if (!text) {
    return "";
  }
  return String(text).replace(/\(/g, " ").replace(/\)/g, "").replace(/\s+/g, " ").trim();
}

/**
 * Fluid Header Sliding Indicator and Scroll Morphing.
 */
function initFluidHeader() {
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

    const sections = ["hero", "features", "commands", "testimonials", "community"];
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
}

/**
 * Renders the Discord Slash Command selector and realistic chat message explanation.
 */
function renderWorkbench() {
  const chipsContainer = document.getElementById("wb-chips-container");
  const syntaxBar = document.getElementById("wb-syntax-bar");
  const copyBtn = document.getElementById("wb-copy-btn");
  const previewStage = document.getElementById("wb-preview-stage");

  const list = WORKBENCH_COMMANDS[activeCategory] || WORKBENCH_COMMANDS.music;
  const selected = list[activeCommandIndex] || list[0];
  const categoryIcon = CATEGORY_ICONS[activeCategory] || CATEGORY_ICONS.music;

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
          <!-- Authentic Discord Slash Command Reply Spine -->
          <div class="discord-reply-spine flex items-center gap-2 text-xs text-[#b5bac1]">
            <img src="./images/profils/tomiitomii301.webp" alt="Member" class="w-4 h-4 rounded-full object-cover" />
            <span class="font-semibold text-white">tomiitomii</span>
            <span>used</span>
            <span class="font-mono-code font-semibold text-white">${selected.name}</span>
          </div>

          <!-- Realistic Bot Chat Message -->
          <div class="flex items-start gap-4 pt-1">
            <img src="./images/icones/dancing-pdl.gif" alt="Pdl.ai" class="w-10 h-10 rounded-full object-cover shrink-0 mt-0.5" />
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
 * Fetches live guild data from Discord Widget API for server 1460035966931570886.
 */
async function syncDiscordWidget() {
  const fallback = {
    name: "Pdl.ai Support",
    instant_invite: "https://discord.com/invite/nrxdjXcb",
    presence_count: 4,
    channels: [
      { name: "Calling 64Kbps", position: 0 },
      { name: "Calling 96kbps", position: 1 },
      { name: "AFK", position: 3 },
    ],
    members: [
      { username: "Pdl.ai", avatar_url: "./images/icones/dancing-pdl.gif" },
      { username: "Ulysse", avatar_url: "./images/profils/tomiitomii301.webp" },
      { username: "Emoji.gg", avatar_url: "./images/profils/nexusprime85.webp" },
      { username: "Mythique", avatar_url: "./images/profils/daymon.png" },
    ],
  };

  let data = fallback;
  try {
    const res = await fetch(WIDGET_JSON_URL, { cache: "no-store" });
    if (res.ok) {
      data = await res.json();
    }
  } catch {
    data = fallback;
  }

  const cleanServerName = sanitizeLabel(data.name || "Pdl.ai Support");
  const count = typeof data.presence_count === "number" ? data.presence_count : 4;

  const nameEl = document.getElementById("widget-server-name");
  if (nameEl) {
    nameEl.textContent = cleanServerName;
  }

  const badgeEl = document.getElementById("widget-online-badge");
  if (badgeEl) {
    badgeEl.textContent = `${count} Online in ${cleanServerName}`;
  }

  if (data.instant_invite) {
    const inviteBtn = document.getElementById("widget-invite-btn");
    const footerLink = document.getElementById("footer-support-link");
    if (inviteBtn) {
      inviteBtn.setAttribute("href", data.instant_invite);
    }
    if (footerLink) {
      footerLink.setAttribute("href", data.instant_invite);
    }
  }

  const channelsEl = document.getElementById("widget-channels");
  const allMembers = Array.isArray(data.members) ? data.members : fallback.members;
  if (channelsEl) {
    const channels = Array.isArray(data.channels) ? data.channels.slice() : fallback.channels;
    channels.sort((a, b) => (a.position || 0) - (b.position || 0));
    channelsEl.innerHTML = channels
      .map((ch) => {
        const cleanName = sanitizeLabel(ch.name);
        const isAfk = cleanName.toLowerCase().includes("afk");
        const maxSlots = isAfk ? "30" : "25";
        const activeInVoice = ch.id
          ? allMembers.filter((m) => m.channel_id === ch.id).length
          : 0;
        const currentSlots = String(activeInVoice).padStart(2, "0");
        return `
          <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.03] border border-white/5 text-xs">
            <div class="flex items-center gap-2 text-white/85 font-medium">
              <svg class="w-4 h-4 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none">
                <path d="M11 5.5 6.8 9H4a1.5 1.5 0 0 0-1.5 1.5v3A1.5 1.5 0 0 0 4 15h2.8l4.2 3.5c.65.54 1.65.08 1.65-.77V6.27c0-.85-1-1.31-1.65-.77Z" fill="currentColor"/>
                <path d="M15.8 8.8a4.8 4.8 0 0 1 0 6.4M18.6 6.2a8.5 8.5 0 0 1 0 11.6" stroke="currentColor" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span>${cleanName}</span>
            </div>
            <span class="voice-limit-pill">
              <span class="voice-limit-current">${currentSlots}</span>
              <span class="voice-limit-max">${maxSlots}</span>
            </span>
          </div>
        `;
      })
      .join("");
  }

  const membersEl = document.getElementById("widget-members");
  if (membersEl) {
    const members = Array.isArray(data.members) ? data.members : fallback.members;
    membersEl.innerHTML = members
      .slice(0, 8)
      .map((m) => {
        const cleanUser = sanitizeLabel(m.username);
        return `
          <div class="flex items-center gap-2 pr-3 pl-1.5 py-1 rounded-full bg-white/[0.04] border border-white/10">
            <img src="${m.avatar_url}" alt="${cleanUser}" class="w-6 h-6 rounded-full object-cover" />
            <span class="text-xs font-medium text-white/85">${cleanUser}</span>
          </div>
        `;
      })
      .join("");
  }
}

/**
 * Initializes macOS window animations and GSAP ScrollTrigger effects.
 */
function initVisualEffects() {
  // Interactive macOS traffic lights and titlebar double-click zoom
  document.querySelectorAll(".spotlight-card, .discord-chat-window").forEach((win) => {
    const maxDot = win.querySelector(".macos-dot-max");
    const minDot = win.querySelector(".macos-dot-min");
    const titlebar = win.querySelector(".macos-titlebar, .discord-chat-header");

    if (maxDot) {
      maxDot.addEventListener("click", (e) => {
        e.stopPropagation();
        win.classList.toggle("macos-window-zoomed");
      });
    }

    if (minDot) {
      minDot.addEventListener("click", (e) => {
        e.stopPropagation();
        if (typeof gsap !== "undefined") {
          gsap.fromTo(
            win,
            { scale: 0.96, y: 8 },
            { scale: 1, y: 0, duration: 0.55, ease: "elastic.out(1, 0.5)" },
          );
        }
      });
    }

    if (titlebar) {
      titlebar.addEventListener("dblclick", () => {
        win.classList.toggle("macos-window-zoomed");
      });
    }
  });

  if (typeof gsap === "undefined") {
    return;
  }

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero entrance with macOS spring curve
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

  // Subtle Hero scroll parallax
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

  // Section titles scroll reveal
  document.querySelectorAll("#features h2, #commands h2, #testimonials h2").forEach((heading) => {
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

  // Capabilities macOS stages and internal pillars fluid scroll reveal
  gsap.utils.toArray("#features .capability-stage").forEach((stage) => {
    gsap.from(stage, {
      opacity: 0,
      y: 56,
      scale: 0.96,
      duration: 0.95,
      ease: "expo.out",
      scrollTrigger: {
        trigger: stage,
        start: "top 86%",
        toggleActions: "play none none reverse",
      },
    });

    const intro = stage.querySelector(".capability-intro");
    if (intro) {
      gsap.from(intro, {
        opacity: 0,
        x: -24,
        duration: 0.85,
        delay: 0.1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: stage,
          start: "top 84%",
          toggleActions: "play none none reverse",
        },
      });
    }

    const pillars = stage.querySelectorAll(".feature-pillar");
    if (pillars.length > 0) {
      gsap.from(pillars, {
        opacity: 0,
        x: 28,
        y: 16,
        duration: 0.75,
        stagger: 0.12,
        delay: 0.15,
        ease: "expo.out",
        scrollTrigger: {
          trigger: stage,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }
  });

  // Slash Commands studio scroll reveal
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

  // Community testimonials macOS windows scroll reveal
  gsap.utils.toArray("#testimonials .spotlight-card").forEach((card, index) => {
    gsap.from(card, {
      opacity: 0,
      y: 44,
      scale: 0.95,
      duration: 0.85,
      delay: index * 0.1,
      ease: "expo.out",
      scrollTrigger: {
        trigger: card,
        start: "top 88%",
        toggleActions: "play none none reverse",
      },
    });
  });

  // Live Server macOS window scroll reveal
  gsap.from("#community .spotlight-card", {
    opacity: 0,
    y: 52,
    scale: 0.96,
    duration: 1,
    ease: "expo.out",
    scrollTrigger: {
      trigger: "#community .spotlight-card",
      start: "top 86%",
      toggleActions: "play none none reverse",
    },
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.style.opacity = "0";
      setTimeout(() => loader.remove(), 400);
    }
  }, 400);

  configureDynamicLinks();
  initFluidHeader();
  renderWorkbench();
  syncDiscordWidget();
  initVisualEffects();
  initChristmasMotion();

  // Hero equalizer play/pause button
  const heroAudioBtn = document.getElementById("hero-audio-toggle");
  const heroAudioIcon = document.getElementById("hero-audio-icon");
  if (heroAudioBtn) {
    heroAudioBtn.addEventListener("click", () => {
      heroAudioPaused = !heroAudioPaused;
      document.querySelectorAll("#hero-eq .eq-bar").forEach((bar) => {
        if (heroAudioPaused) {
          bar.classList.add("paused");
        } else {
          bar.classList.remove("paused");
        }
      });
      if (heroAudioIcon) {
        if (heroAudioPaused) {
          heroAudioIcon.innerHTML = `<path d="M8 5v14l11-7z" />`;
        } else {
          heroAudioIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />`;
        }
      }
    });
  }

  // Bento mini player track skipper
  const nextTrackBtn = document.getElementById("bento-next-track");
  if (nextTrackBtn) {
    nextTrackBtn.addEventListener("click", () => {
      currentSongIndex = (currentSongIndex + 1) % BENTO_SONGS.length;
      const track = BENTO_SONGS[currentSongIndex];
      const titleEl = document.getElementById("bento-song-title");
      const artistEl = document.getElementById("bento-song-artist");
      const loopEl = document.getElementById("bento-loop-badge");
      if (track) {
        if (titleEl) {
          titleEl.textContent = track.title;
        }
        if (artistEl) {
          artistEl.textContent = track.artist;
        }
        if (loopEl) {
          loopEl.textContent = track.loop;
        }
      }
    });
  }

  // Workbench category switching
  document.querySelectorAll("[data-wb-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-wb-cat");
      if (cat) {
        activeCategory = cat;
        activeCommandIndex = 0;
        document.querySelectorAll("[data-wb-cat]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderWorkbench();
      }
    });
  });

  // Workbench chip selection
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

  // Workbench copy command button
  const copyBtn = document.getElementById("wb-copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const val = copyBtn.getAttribute("data-copy-value") || "/music play";
      if (navigator.clipboard) {
        navigator.clipboard.writeText(val).catch(() => null);
      }
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = `Copy ${val}`;
      }, 1400);
    });
  }

  // Mobile navigation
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

  const scrollTopBtn = document.getElementById("scroll-top-btn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});

/**
 * Interactive 60fps Christmas / Winter Snowfall and Festive Sparkle Engine.
 */
function initChristmasMotion() {
  const canvas = document.getElementById("christmas-snow-canvas");
  if (!canvas) {
    return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  let width = window.innerWidth;
  let height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;

  let holidayActive = true;
  let targetWind = 0.25;
  let currentWind = 0.25;
  let scrollBoost = 0;
  let lastScrollY = window.scrollY;

  const particles = [];
  const totalParticles = width < 768 ? 48 : 85;

  function createParticle(spawnAtTop) {
    const depth = Math.random();
    let kind = "soft";
    if (depth > 0.78) {
      kind = "crystal";
    } else if (depth < 0.14) {
      kind = "ember";
    }

    return {
      x: Math.random() * width,
      y: spawnAtTop ? -20 - Math.random() * 60 : Math.random() * height,
      radius: kind === "crystal" ? 4.2 + Math.random() * 2.8 : 1.3 + depth * 2.6,
      speedY: 0.45 + depth * 1.25,
      speedX: (Math.random() - 0.5) * 0.55,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.018,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      alpha: kind === "ember" ? 0.5 + Math.random() * 0.35 : 0.25 + depth * 0.65,
      kind,
    };
  }

  for (let i = 0; i < totalParticles; i = i + 1) {
    particles.push(createParticle(false));
  }

  function drawCrystalFlake(x, y, radius, angle, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = `rgba(248, 250, 252, ${alpha})`;
    ctx.lineWidth = 1.15;
    ctx.lineCap = "round";

    for (let branch = 0; branch < 6; branch = branch + 1) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -radius);

      const tickY = -radius * 0.58;
      const tickSize = radius * 0.32;
      ctx.moveTo(0, tickY);
      ctx.lineTo(-tickSize, tickY - tickSize * 0.6);
      ctx.moveTo(0, tickY);
      ctx.lineTo(tickSize, tickY - tickSize * 0.6);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }

    ctx.restore();
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    if (holidayActive) {
      currentWind += (targetWind - currentWind) * 0.04;
      scrollBoost *= 0.92;

      for (let i = 0; i < particles.length; i = i + 1) {
        const p = particles[i];
        p.swayPhase += p.swaySpeed;
        p.rotation += p.rotationSpeed;
        p.y += p.speedY + scrollBoost * 0.35;
        p.x += p.speedX + Math.sin(p.swayPhase) * 0.45 + currentWind;

        if (p.y > height + 24) {
          particles[i] = createParticle(true);
          continue;
        }
        if (p.x > width + 24) {
          p.x = -20;
        } else if (p.x < -24) {
          p.x = width + 20;
        }

        if (p.kind === "crystal") {
          drawCrystalFlake(p.x, p.y, p.radius, p.rotation, p.alpha);
        } else if (p.kind === "ember") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(239, 68, 68, ${p.alpha})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(248, 250, 252, ${p.alpha})`;
          ctx.fill();
        }
      }
    }

    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);

  window.addEventListener("resize", () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  });

  window.addEventListener("mousemove", (event) => {
    const ratio = event.clientX / Math.max(width, 1) - 0.5;
    targetWind = ratio * 0.9;
  });

  window.addEventListener("scroll", () => {
    const delta = Math.abs(window.scrollY - lastScrollY);
    lastScrollY = window.scrollY;
    scrollBoost = Math.min(delta * 0.08, 3.2);
  });

  const toggleBtns = document.querySelectorAll(".holiday-toggle-toggle-js");
  toggleBtns.forEach((toggleBtn) => {
    toggleBtn.addEventListener("click", () => {
      holidayActive = !holidayActive;
      if (holidayActive) {
        document.body.classList.remove("holiday-motion-off");
        toggleBtns.forEach((btn) => btn.classList.add("active"));
        for (let b = 0; b < 14; b = b + 1) {
          const burstFlake = createParticle(true);
          burstFlake.y = 70 + Math.random() * 40;
          burstFlake.kind = "crystal";
          burstFlake.speedY = 1.4 + Math.random() * 1.2;
          particles.push(burstFlake);
        }
        if (particles.length > totalParticles + 28) {
          particles.splice(0, 14);
        }
      } else {
        document.body.classList.add("holiday-motion-off");
        toggleBtns.forEach((btn) => btn.classList.remove("active"));
      }
    });
  });
}
