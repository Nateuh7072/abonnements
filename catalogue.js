// Catalogue des services proposés dans la recherche de l'onglet « Ajouter ».
// icon : { si: "slug" } = logo officiel (logos.js, Simple Icons)
//        { custom: "clé" } = logo redessiné en version simplifiée (la marque n'est pas dans Simple Icons)
//        { letter: "X", bg: "#hex" } = initiale sur fond de couleur
// bg / fg facultatifs : couleurs de la tuile et du logo.

window.CATEGORIES = [
  { id: "video", name: "Streaming vidéo", color: "c2" },
  { id: "music", name: "Musique & audio", color: "c3" },
  { id: "ai", name: "Intelligence artificielle", color: "c5" },
  { id: "cloud", name: "Cloud & stockage", color: "c6" },
  { id: "games", name: "Jeux vidéo", color: "c9" },
  { id: "software", name: "Logiciels & productivité", color: "c1" },
  { id: "security", name: "Sécurité & VPN", color: "c11" },
  { id: "social", name: "Réseaux sociaux & rencontres", color: "c7" },
  { id: "reading", name: "Presse & lecture", color: "c10" },
  { id: "health", name: "Sport & bien-être", color: "c8" },
  { id: "learning", name: "Apprentissage", color: "c4" },
  { id: "services", name: "Livraison & services", color: "c12" },
  { id: "telecom", name: "Téléphone & internet", color: "c6" },
  { id: "other", name: "Autre", color: "c11" },
];

// Les 5 services les plus utilisés dans le monde, affichés en raccourci.
window.POPULAR = ["netflix", "spotify", "amazonprime", "youtubepremium", "disneyplus"];

window.CATALOG = [
  // ---- Streaming vidéo
  { id: "netflix", name: "Netflix", cat: "video", color: "c12", icon: { si: "netflix", bg: "#000000", fg: "#E50914" } },
  { id: "amazonprime", name: "Amazon Prime", cat: "video", color: "c6", icon: { custom: "amazonprime" }, aliases: ["prime", "amazon"] },
  { id: "primevideo", name: "Prime Video", cat: "video", color: "c6", icon: { custom: "primevideo" }, aliases: ["amazon video"] },
  { id: "disneyplus", name: "Disney+", cat: "video", color: "c1", icon: { custom: "disneyplus" }, aliases: ["disney plus"] },
  { id: "canalplus", name: "Canal+", cat: "video", color: "c11", icon: { custom: "canalplus" }, aliases: ["canal plus", "mycanal"] },
  { id: "youtubepremium", name: "YouTube Premium", cat: "video", color: "c2", icon: { si: "youtube", bg: "#FFFFFF", fg: "#FF0000" }, aliases: ["youtube"] },
  { id: "appletv", name: "Apple TV+", cat: "video", color: "c11", icon: { si: "appletv" }, aliases: ["apple tv"] },
  { id: "hbomax", name: "HBO Max", cat: "video", color: "c5", icon: { si: "hbomax" }, aliases: ["max", "hbo"] },
  { id: "paramountplus", name: "Paramount+", cat: "video", color: "c1", icon: { si: "paramountplus" }, aliases: ["paramount"] },
  { id: "crunchyroll", name: "Crunchyroll", cat: "video", color: "c2", icon: { si: "crunchyroll" }, aliases: ["anime"] },
  { id: "dazn", name: "DAZN", cat: "video", color: "c11", icon: { si: "dazn", bg: "#000000", fg: "#F8F8F5" } },
  { id: "mubi", name: "MUBI", cat: "video", color: "c11", icon: { si: "mubi" } },
  { id: "twitch", name: "Twitch", cat: "video", color: "c5", icon: { si: "twitch" }, aliases: ["twitch turbo"] },
  { id: "plex", name: "Plex Pass", cat: "video", color: "c4", icon: { si: "plex", bg: "#1F1F1F", fg: "#EBAF00" }, aliases: ["plex"] },
  { id: "molotov", name: "Molotov", cat: "video", color: "c12", icon: { letter: "M", bg: "#E4002B" } },
  { id: "ligue1plus", name: "Ligue 1+", cat: "video", color: "c1", icon: { custom: "ligue1plus" }, aliases: ["ligue 1", "ligue1", "l1 plus", "football", "foot"] },
  { id: "beinsports", name: "beIN Sports", cat: "video", color: "c5", icon: { letter: "b", bg: "#5C2D91" }, aliases: ["bein"] },
  { id: "rmcsport", name: "RMC Sport", cat: "video", color: "c12", icon: { letter: "R", bg: "#D2001E" } },

  // ---- Musique & audio
  { id: "spotify", name: "Spotify", cat: "music", color: "c3", icon: { si: "spotify", bg: "#121212", fg: "#1ED760" } },
  { id: "applemusic", name: "Apple Music", cat: "music", color: "c7", icon: { si: "applemusic" } },
  { id: "deezer", name: "Deezer", cat: "music", color: "c5", icon: { si: "deezer" } },
  { id: "youtubemusic", name: "YouTube Music", cat: "music", color: "c2", icon: { si: "youtubemusic", bg: "#FFFFFF", fg: "#FF0000" } },
  { id: "tidal", name: "TIDAL", cat: "music", color: "c11", icon: { si: "tidal" } },
  { id: "soundcloud", name: "SoundCloud Go", cat: "music", color: "c2", icon: { si: "soundcloud" }, aliases: ["soundcloud"] },
  { id: "amazonmusic", name: "Amazon Music Unlimited", cat: "music", color: "c8", icon: { custom: "amazonmusic" }, aliases: ["amazon music"] },
  { id: "qobuz", name: "Qobuz", cat: "music", color: "c11", icon: { letter: "Q", bg: "#000000" } },

  // ---- Intelligence artificielle
  { id: "chatgpt", name: "ChatGPT Plus", cat: "ai", color: "c3", icon: { custom: "chatgpt" }, aliases: ["openai", "gpt"] },
  { id: "chatgptpro", name: "ChatGPT Pro", cat: "ai", color: "c3", icon: { custom: "chatgpt" }, aliases: ["openai", "gpt"] },
  { id: "claude", name: "Claude Pro", cat: "ai", color: "c4", icon: { si: "claude", bg: "#F4EFE6", fg: "#D97757" }, aliases: ["anthropic"] },
  { id: "claudemax", name: "Claude Max", cat: "ai", color: "c4", icon: { si: "claude", bg: "#F4EFE6", fg: "#D97757" }, aliases: ["anthropic"] },
  { id: "gemini", name: "Google AI Pro (Gemini)", cat: "ai", color: "c5", icon: { si: "googlegemini", bg: "#FFFFFF", fg: "#8E75B2" }, aliases: ["gemini", "google one ai", "bard"] },
  { id: "lechat", name: "Le Chat Pro (Mistral)", cat: "ai", color: "c2", icon: { si: "mistralai", bg: "#FFFFFF", fg: "#FA520F" }, aliases: ["mistral", "le chat"] },
  { id: "perplexity", name: "Perplexity Pro", cat: "ai", color: "c8", icon: { si: "perplexity", bg: "#091717", fg: "#1FB8CD" }, aliases: ["perplexity"] },
  { id: "copilotgithub", name: "GitHub Copilot", cat: "ai", color: "c11", icon: { si: "githubcopilot" }, aliases: ["copilot"] },
  { id: "copilotpro", name: "Microsoft Copilot Pro", cat: "ai", color: "c6", icon: { custom: "microsoft" }, aliases: ["copilot", "microsoft copilot"] },
  { id: "grok", name: "SuperGrok (xAI)", cat: "ai", color: "c11", icon: { si: "x" }, aliases: ["grok", "xai", "x premium"] },
  { id: "cursor", name: "Cursor Pro", cat: "ai", color: "c11", icon: { si: "cursor" }, aliases: ["cursor"] },
  { id: "midjourney", name: "Midjourney", cat: "ai", color: "c11", icon: { letter: "M", bg: "#0B0B0B" } },
  { id: "deepl", name: "DeepL Pro", cat: "ai", color: "c1", icon: { si: "deepl" }, aliases: ["deepl"] },
  { id: "elevenlabs", name: "ElevenLabs", cat: "ai", color: "c11", icon: { si: "elevenlabs" } },
  { id: "poe", name: "Poe", cat: "ai", color: "c5", icon: { si: "poe" } },

  // ---- Cloud & stockage
  { id: "icloud", name: "iCloud+", cat: "cloud", color: "c6", icon: { si: "apple", neutral: true }, aliases: ["icloud", "apple"] },
  { id: "googleone", name: "Google One", cat: "cloud", color: "c6", icon: { si: "google", bg: "#FFFFFF", fg: "#4285F4" }, aliases: ["google drive", "google"] },
  { id: "dropbox", name: "Dropbox", cat: "cloud", color: "c1", icon: { si: "dropbox" } },
  { id: "onedrive", name: "Microsoft OneDrive", cat: "cloud", color: "c6", icon: { custom: "microsoft" }, aliases: ["onedrive"] },
  { id: "protondrive", name: "Proton Drive", cat: "cloud", color: "c7", icon: { si: "protondrive" } },
  { id: "mega", name: "MEGA", cat: "cloud", color: "c12", icon: { si: "mega" } },

  // ---- Jeux vidéo
  { id: "psplus", name: "PlayStation Plus", cat: "games", color: "c1", icon: { si: "playstation" }, aliases: ["ps plus", "playstation", "psn"] },
  { id: "gamepass", name: "Xbox Game Pass", cat: "games", color: "c9", icon: { custom: "xbox" }, aliases: ["xbox", "game pass"] },
  { id: "switchonline", name: "Nintendo Switch Online", cat: "games", color: "c12", icon: { letter: "N", bg: "#E60012" }, aliases: ["nintendo", "switch"] },
  { id: "applearcade", name: "Apple Arcade", cat: "games", color: "c11", icon: { si: "applearcade" } },
  { id: "playpass", name: "Google Play Pass", cat: "games", color: "c3", icon: { si: "googleplay" }, aliases: ["google play"] },
  { id: "ubisoftplus", name: "Ubisoft+", cat: "games", color: "c11", icon: { si: "ubisoft" }, aliases: ["ubisoft"] },
  { id: "eaplay", name: "EA Play", cat: "games", color: "c11", icon: { si: "ea" }, aliases: ["ea", "electronic arts"] },
  { id: "steam", name: "Steam", cat: "games", color: "c11", icon: { si: "steam" } },

  // ---- Logiciels & productivité
  { id: "microsoft365", name: "Microsoft 365", cat: "software", color: "c2", icon: { custom: "microsoft" }, aliases: ["office", "word", "excel"] },
  { id: "adobecc", name: "Adobe Creative Cloud", cat: "software", color: "c12", icon: { custom: "adobe" }, aliases: ["adobe", "photoshop", "lightroom", "premiere"] },
  { id: "canva", name: "Canva Pro", cat: "software", color: "c8", icon: { custom: "canva" }, aliases: ["canva"] },
  { id: "notion", name: "Notion", cat: "software", color: "c11", icon: { si: "notion" }, aliases: ["notion ai"] },
  { id: "figma", name: "Figma", cat: "software", color: "c2", icon: { si: "figma" } },
  { id: "appleone", name: "Apple One", cat: "software", color: "c11", icon: { si: "apple", neutral: true } },
  { id: "githubpro", name: "GitHub Pro", cat: "software", color: "c11", icon: { si: "github" } },

  // ---- Sécurité & VPN
  { id: "nordvpn", name: "NordVPN", cat: "security", color: "c1", icon: { si: "nordvpn" } },
  { id: "expressvpn", name: "ExpressVPN", cat: "security", color: "c12", icon: { si: "expressvpn" } },
  { id: "protonvpn", name: "Proton VPN", cat: "security", color: "c3", icon: { si: "protonvpn" } },
  { id: "protonmail", name: "Proton Mail", cat: "security", color: "c5", icon: { si: "protonmail" }, aliases: ["proton"] },
  { id: "1password", name: "1Password", cat: "security", color: "c6", icon: { si: "1password" } },
  { id: "bitwarden", name: "Bitwarden", cat: "security", color: "c1", icon: { si: "bitwarden" } },

  // ---- Réseaux sociaux & rencontres
  { id: "xpremium", name: "X Premium", cat: "social", color: "c11", icon: { si: "x" }, aliases: ["twitter"] },
  { id: "discordnitro", name: "Discord Nitro", cat: "social", color: "c5", icon: { si: "discord" }, aliases: ["discord"] },
  { id: "linkedin", name: "LinkedIn Premium", cat: "social", color: "c6", icon: { custom: "linkedin" }, aliases: ["linkedin"] },
  { id: "tinder", name: "Tinder", cat: "social", color: "c7", icon: { si: "tinder" } },

  // ---- Presse & lecture
  { id: "audible", name: "Audible", cat: "reading", color: "c4", icon: { si: "audible" } },
  { id: "kobo", name: "Kobo Plus", cat: "reading", color: "c12", icon: { si: "rakutenkobo" }, aliases: ["kobo", "rakuten"] },
  { id: "kindle", name: "Kindle Unlimited", cat: "reading", color: "c11", icon: { letter: "K", bg: "#232F3E" }, aliases: ["kindle", "amazon kindle"] },
  { id: "medium", name: "Medium", cat: "reading", color: "c11", icon: { si: "medium" } },

  // ---- Sport & bien-être
  { id: "strava", name: "Strava", cat: "health", color: "c2", icon: { si: "strava" } },
  { id: "fitbit", name: "Fitbit Premium", cat: "health", color: "c8", icon: { si: "fitbit" }, aliases: ["fitbit"] },
  { id: "headspace", name: "Headspace", cat: "health", color: "c2", icon: { si: "headspace" } },
  { id: "peloton", name: "Peloton", cat: "health", color: "c11", icon: { si: "peloton" } },
  { id: "basicfit", name: "Basic-Fit", cat: "health", color: "c2", icon: { letter: "B", bg: "#F57E20" }, aliases: ["salle de sport", "basic fit"] },

  // ---- Apprentissage
  { id: "duolingo", name: "Duolingo Super", cat: "learning", color: "c9", icon: { si: "duolingo" }, aliases: ["duolingo"] },
  { id: "babbel", name: "Babbel", cat: "learning", color: "c2", icon: { letter: "B", bg: "#FF6600" } },

  // ---- Livraison & services
  { id: "uberone", name: "Uber One", cat: "services", color: "c11", icon: { si: "uber" }, aliases: ["uber", "uber eats"] },
  { id: "deliveroo", name: "Deliveroo Plus", cat: "services", color: "c8", icon: { si: "deliveroo" }, aliases: ["deliveroo"] },
  { id: "revolut", name: "Revolut", cat: "services", color: "c11", icon: { si: "revolut" } },

  // ---- Téléphone & internet
  { id: "orange", name: "Orange", cat: "telecom", color: "c4", icon: { si: "orange" }, aliases: ["sosh"] },
  { id: "free", name: "Free", cat: "telecom", color: "c12", icon: { letter: "F", bg: "#CD1E25" }, aliases: ["free mobile", "freebox"] },
  { id: "sfr", name: "SFR", cat: "telecom", color: "c12", icon: { letter: "S", bg: "#E2001A" }, aliases: ["red by sfr"] },
  { id: "bouygues", name: "Bouygues Telecom", cat: "telecom", color: "c6", icon: { letter: "B", bg: "#0055A4" }, aliases: ["bouygues", "b&you"] },
];

// Logos redessinés (versions simplifiées, les fichiers officiels ne sont pas libres).
window.CUSTOM_LOGOS = {
  amazonprime: `<rect width="40" height="40" fill="#232F3E"/><text x="20" y="21" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="10.5" fill="#fff">prime</text><path d="M11 25.5c5 3 13 3 18 0" stroke="#FF9900" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M27 23.6l2.6 1.7-2.9 1" stroke="#FF9900" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  primevideo: `<rect width="40" height="40" fill="#00A8E1"/><text x="20" y="19" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="10" fill="#fff">prime</text><text x="20" y="28" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="400" font-size="7" fill="#fff">video</text><path d="M12 21.5c5 2.4 11 2.4 16 0" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>`,
  amazonmusic: `<rect width="40" height="40" fill="#25D1DA"/><text x="20" y="19" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="9" fill="#0B1F2A">amazon</text><text x="20" y="28" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="7.5" fill="#0B1F2A">music</text>`,
  disneyplus: `<rect width="40" height="40" fill="#0B1A4D"/><path d="M8 25c6-9 18-11 26-4" stroke="#5AD2FF" stroke-width="1.6" fill="none" stroke-linecap="round"/><text x="17" y="26" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="15" fill="#fff">D</text><text x="27.5" y="25.5" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#fff">+</text>`,
  ligue1plus: `<rect width="40" height="40" fill="#0A1A3C"/><text x="18.5" y="31" text-anchor="middle" font-family="Arial Black, Helvetica, sans-serif" font-weight="900" font-style="italic" font-size="27" fill="#fff">1</text><text x="29" y="17" text-anchor="middle" font-family="Arial Black, Helvetica, sans-serif" font-weight="900" font-size="13" fill="#fff">+</text>`,
  canalplus: `<rect width="40" height="40" fill="#000"/><text x="20" y="24.5" text-anchor="middle" font-family="Arial Black, Helvetica, sans-serif" font-weight="900" font-size="10" fill="#fff" letter-spacing="-.4">CANAL+</text>`,
  chatgpt: `<rect width="40" height="40" fill="#000"/><g fill="none" stroke="#fff" stroke-width="2"><ellipse cx="20" cy="14.5" rx="4.4" ry="7.2"/><ellipse cx="20" cy="14.5" rx="4.4" ry="7.2" transform="rotate(60 20 20)"/><ellipse cx="20" cy="14.5" rx="4.4" ry="7.2" transform="rotate(120 20 20)"/><ellipse cx="20" cy="14.5" rx="4.4" ry="7.2" transform="rotate(180 20 20)"/><ellipse cx="20" cy="14.5" rx="4.4" ry="7.2" transform="rotate(240 20 20)"/><ellipse cx="20" cy="14.5" rx="4.4" ry="7.2" transform="rotate(300 20 20)"/></g>`,
  xbox: `<rect width="40" height="40" fill="#107C10"/><circle cx="20" cy="20" r="12" fill="#fff"/><path d="M12.5 12.5c4 2 6.2 4.7 7.5 7.5 1.3-2.8 3.5-5.5 7.5-7.5M12.5 28c2.8-3.6 5-6 7.5-8 2.5 2 4.7 4.4 7.5 8" stroke="#107C10" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  microsoft: `<rect width="40" height="40" fill="#fff"/><rect x="10" y="10" width="9.5" height="9.5" fill="#F25022"/><rect x="20.5" y="10" width="9.5" height="9.5" fill="#7FBA00"/><rect x="10" y="20.5" width="9.5" height="9.5" fill="#00A4EF"/><rect x="20.5" y="20.5" width="9.5" height="9.5" fill="#FFB900"/>`,
  adobe: `<rect width="40" height="40" fill="#FA0F00"/><path d="M22.6 9H31v22zM17.4 9H9v22zM20 16.5l5.6 14.5h-3.7l-1.6-4.3h-4.1z" fill="#fff"/>`,
  canva: `<defs><linearGradient id="cvg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><rect width="40" height="40" fill="url(#cvg)"/><text x="20" y="27" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="20" fill="#fff">C</text>`,
  linkedin: `<rect width="40" height="40" fill="#0A66C2"/><text x="20.5" y="27.5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="19" fill="#fff">in</text>`,
};
