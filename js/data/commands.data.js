(function () {
  window.PdlApp = window.PdlApp || {};

  /**
   * Single source of truth for Slash Command categories, order, icons, and entries.
   * Edit categories or commands here to update the Slash Commands section automatically.
   */
  window.PdlApp.WORKBENCH_CATEGORIES = [
    {
      id: "moderation",
      label: "Moderation",
      dotClass: "bg-blue-400",
    },
    {
      id: "security",
      label: "Security",
      dotClass: "bg-red-500",
    },
    {
      id: "music",
      label: "Music",
      dotClass: "bg-purple-400",
    },
    {
      id: "ai",
      label: "AI",
      dotClass: "bg-cyan-400",
    },
    {
      id: "tickets",
      label: "Tickets",
      dotClass: "bg-emerald-400",
    },
    {
      id: "general",
      label: "General",
      dotClass: "bg-amber-400",
    },
  ];

  window.PdlApp.CATEGORY_ICONS = {
    security: `<span class="w-7 h-7 bg-red-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 2.5 4.8 5.5v5.5c0 5 3.1 9.6 7.2 11 4.1-1.4 7.2-6 7.2-11V5.5L12 2.5Z" fill="white" fill-opacity="0.32"/><path d="M12 4.8 6.6 7.05v4c0 3.85 2.32 7.4 5.4 8.58 3.08-1.18 5.4-4.73 5.4-8.58v-4L12 4.8Z" fill="white"/><path d="m9.7 12.1 1.55 1.55 3.25-3.4" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`,
    ai: `<span class="w-7 h-7 bg-cyan-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="6.5" height="6.5" rx="1.8" fill="white"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" fill="white" fill-opacity="0.45"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" fill="white" fill-opacity="0.45"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" fill="white"/></svg></span>`,
    moderation: `<span class="w-7 h-7 bg-blue-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M13.8 4.2 19.8 10.2a1.4 1.4 0 0 1 0 2l-2.1 2.1a1.4 1.4 0 0 1-2 0l-6-6a1.4 1.4 0 0 1 0-2l2.1-2.1a1.4 1.4 0 0 1 2 0Z" fill="white"/><path d="m11.5 11.5-6.8 6.8a1.5 1.5 0 0 0 2.1 2.1l6.8-6.8" stroke="white" stroke-width="2.1" stroke-linecap="round"/></svg></span>`,
    music: `<span class="w-7 h-7 bg-purple-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" fill="white" fill-opacity="0.22"/><path d="M9.8 15.8V8.2c0-.48.34-.9.81-1l6-1.3c.62-.13 1.2.34 1.2.98v6.62a2.5 2.5 0 1 1-1.6-2.33V8.42l-4.81 1.04v6.34a2.5 2.5 0 1 1-1.6-2.33Z" fill="white"/></svg></span>`,
    tickets: `<span class="w-7 h-7 bg-emerald-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M4.5 6.5h15A1.5 1.5 0 0 1 21 8v2.1a2 2 0 0 0 0 3.8V16a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16v-2.1a2 2 0 0 0 0-3.8V8a1.5 1.5 0 0 1 1.5-1.5Z" fill="white"/><path d="M9.5 6.5v11" stroke="#10b981" stroke-width="1.8" stroke-dasharray="2 2" stroke-linecap="round"/></svg></span>`,
    general: `<span class="w-7 h-7 bg-amber-500 macos-squircle-sm text-white flex items-center justify-center shrink-0"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg></span>`,
  };

  window.PdlApp.WORKBENCH_COMMANDS = {
    security: [
      {
        name: "/gatekeeper config",
        args: ["enabled", "channel"],
        botReply:
          "Enables or disables automatic Gatekeeper entry screening and sets the text <span class='discord-inline-code'>channel</span> for real-time security alerts.",
      },
      {
        name: "/gatekeeper status",
        args: [],
        botReply:
          "Displays the active Gatekeeper entry screening state and designated security alert channel for this server.",
      },
      {
        name: "/gatekeeper scan",
        args: [],
        botReply:
          "Audits all members currently in the server to uncover known scammers, spammers, and suspicious accounts.",
      },
      {
        name: "/automod setup",
        args: ["log-channel", "exempt-role"],
        botReply:
          "Deploys or updates six default native Discord AutoMod protection rules covering spam, mention raids, fake Discord and Steam links, IP grabbers, and webhook leaks. Optionally set a <span class='discord-inline-code'>log-channel</span> and an <span class='discord-inline-code'>exempt-role</span>.",
      },
      {
        name: "/automod status",
        args: [],
        botReply:
          "Displays all active native Discord AutoMod rules on your server along with live rule quota usage.",
      },
      {
        name: "/automod toggle",
        args: ["rule", "enabled"],
        botReply:
          "Enables or disables an individual server AutoMod <span class='discord-inline-code'>rule</span> chosen via live autocomplete using <span class='discord-inline-code'>enabled</span>.",
      },
      {
        name: "/automod delete",
        args: ["rule"],
        botReply:
          "Removes a specific native Discord AutoMod <span class='discord-inline-code'>rule</span> from your server using live autocomplete.",
      },
      {
        name: "/raidmode enable",
        args: ["duration", "dms", "reason"],
        botReply:
          "Activates emergency server raid lockdown by pausing invites, optionally pausing non-friend direct messages via <span class='discord-inline-code'>dms</span>, and elevating server verification for the chosen <span class='discord-inline-code'>duration</span>.",
      },
      {
        name: "/raidmode disable",
        args: ["reason"],
        botReply:
          "Lifts active emergency raid lockdown, reopens invites and direct messages, and automatically restores your previous verification level with an optional <span class='discord-inline-code'>reason</span>.",
      },
      {
        name: "/raidmode status",
        args: [],
        botReply:
          "Displays the current emergency raid lockdown state, active invite or DM pause timers, and server verification level.",
      },
      {
        name: "/checkurl",
        args: ["url"],
        botReply:
          "Scans any web address or domain passed in <span class='discord-inline-code'>url</span> on demand to detect phishing, malware, or scam threats.",
      },
      {
        name: "/settings",
        args: [],
        botReply:
          "Opens the server configuration panel for administrators to choose authorized AI chat channels, Anti-Scam monitored channels, alert logs, and automatic sanctions.",
      },
    ],
    ai: [
      {
        name: "/agentic config",
        args: [],
        botReply:
          "Opens the private administrator panel to configure your server Agentic copilot, authorized roles, provider settings, and safety controls.",
      },
      {
        name: "/agentic status",
        args: [],
        botReply:
          "Displays the current Agentic copilot configuration, access policy, and readiness status for your server.",
      },
      {
        name: "/agentic debug",
        args: [],
        botReply:
          "Runs a quick live health check on your configured Agentic copilot connection to confirm everything is ready for your staff.",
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
    ],
    moderation: [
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
        name: "/clear",
        args: ["amount", "target"],
        botReply:
          "Deletes up to 100 recent messages at once in the current channel. You can set <span class='discord-inline-code'>amount</span> and optionally filter by a specific <span class='discord-inline-code'>target</span> member.",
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
    music: [
      {
        name: "/music play",
        args: ["query", "source"],
        botReply:
          "Plays a song or a full playlist in your voice channel. Pass a track name or link in <span class='discord-inline-code'>query</span> and optionally pick YouTube or SoundCloud in <span class='discord-inline-code'>source</span>.",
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
        name: "/music skip",
        args: [],
        botReply:
          "Skips the song that is currently playing and immediately starts the next track in the queue.",
      },
      {
        name: "/music stop",
        args: [],
        botReply:
          "Stops active audio playback, clears the server queue, and cleanly leaves the voice channel.",
      },
      {
        name: "/music queue",
        args: [],
        botReply:
          "Displays the track currently playing along with the full list of upcoming songs waiting in your server queue.",
      },
      {
        name: "/music nowplaying",
        args: [],
        botReply:
          "Shows details about the active track including its title, artist, duration, current volume, and loop mode.",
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
        name: "/music playlist play",
        args: ["name"],
        botReply:
          "Loads and immediately starts playing your saved personal playlist matching <span class='discord-inline-code'>name</span> in your voice channel.",
      },
      {
        name: "/music playlist save",
        args: ["name"],
        botReply:
          "Saves the active server playback queue as a personal playlist under your chosen <span class='discord-inline-code'>name</span> so you can load it anytime.",
      },
      {
        name: "/music playlist import",
        args: ["name", "url"],
        botReply:
          "Imports an external public playlist from <span class='discord-inline-code'>url</span> directly into your personal library under your chosen <span class='discord-inline-code'>name</span>.",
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
    tickets: [
      {
        name: "/ticket setup",
        args: ["channel"],
        botReply:
          "Installs the interactive support ticket creation panel in the selected <span class='discord-inline-code'>channel</span> or the current channel while preserving your existing ticket settings.",
      },
      {
        name: "/ticket config",
        args: ["category", "role", "logs", "limit", "enabled"],
        botReply:
          "Views or updates your server support ticket settings, including the staff <span class='discord-inline-code'>role</span>, per-user ticket <span class='discord-inline-code'>limit</span>, and system status.",
      },
      {
        name: "/ticket open",
        args: [],
        botReply:
          "Reopens a closed support ticket channel and restores messaging access for the ticket creator.",
      },
      {
        name: "/ticket close",
        args: ["reason"],
        botReply:
          "Closes the current support ticket channel, locks member messaging, and dispatches a summary with your <span class='discord-inline-code'>reason</span> to the ticket log channel.",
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
    general: [
      {
        name: "/help",
        args: ["command"],
        botReply:
          "Opens the interactive six-category Help Center inside Discord, or pass a specific <span class='discord-inline-code'>command</span> with autocomplete to inspect its exact usage and required permissions.",
      },
      {
        name: "/profile",
        args: ["target"],
        botReply:
          "Displays a member server profile card showing roles, join dates, saved personal music playlists, and disciplinary record summaries.",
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
})();
