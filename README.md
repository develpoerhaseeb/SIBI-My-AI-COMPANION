# SIBI AI Companion

A futuristic desktop AI companion built with **Electron**, **React**, and **Node.js**. Pure black UI with JARVIS-style **cyan** (`#00BFFF`) and **orange** (`#FF6B00`) accents, holographic animations, military targeting HUD, and a neural-link chat interface.

![SIBI](public/assets/sibi-avatar.png)

## Features

- **Startup screen** — Password gate, scan lines, "INITIALIZING SIBI..." effect
- **Main HUD** — Live clock, weather widget, SIBI ONLINE indicator
- **JARVIS targeting** — Orange corner brackets, scale ticks on all four edges with numbers
- **Center avatar** — Holographic SIBI (shifted right), eye blink animation, arc reactor, rings
- **Neural Link chat** — Typing effect on SIBI responses, scrollable history
- **Bottom bar** — Mic (cyan) + send (orange), message input
- **JARVIS logo** — Large dual-ring SIBI emblem below avatar (always rotating)
- **Hidden shortcuts**
  - `Ctrl+Shift+S` — Admin portal (password, API keys, settings)
  - `Ctrl+C` — Calculator popup (when not in a text field)

## Requirements

- **Node.js** 18+ and **npm** 9+

## Quick Start

```bash
# Install dependencies
npm install

# Development (React + Electron hot reload)
npm run dev

# Production build + launch
npm run build
npm start

# Package installer (Windows NSIS)
npm run dist
```

## Default Login

| Field    | Value  |
|----------|--------|
| Password | `sibi` |

Change the password in the **Admin Portal** (`Ctrl+Shift+S`).

## Project Structure

```
SIBI AI COMPANION/
├── electron/           # Main process & preload
│   ├── main.js
│   └── preload.js
├── src/
│   ├── components/     # UI modules
│   ├── hooks/          # useStorage, useClock, useSystemStats
│   ├── styles/         # Pure CSS animations
│   └── utils/          # Chat response engine
├── data/               # Default JSON templates
├── public/assets/      # SIBI avatar image
└── package.json
```

## Data Storage

All data is stored as **local JSON** in the app user data folder:

- Windows: `%APPDATA%/sibi-ai-companion/sibi-data/`
- Files: `config.json`, `chat.json`, `systems.json`

Default templates are copied from `/data` on first launch.

## Groq AI Chat (Neural Link)

SIBI uses **Groq** with model `llama3-8b-8192` for live conversation.

**Setup (choose one):**

1. **Admin Portal** — `Ctrl+Shift+S` → paste Groq API key → **SAVE CONFIG**
2. **Environment file** — copy `.env.example` to `.env` and set:
   ```
   VITE_GROQ_API_KEY=gsk_your_key_here
   ```
   Restart `npm run dev` after changing `.env`.

**Behavior:**
- Replies in the same language you write (Urdu, English, etc.)
- Full session history sent with each message
- Friendly, natural SIBI personality
- Typing effect in Neural Link panel

Get a key at [console.groq.com/keys](https://console.groq.com/keys).

## Other API Keys

Admin Portal also stores optional keys for `openai`, `weather`, and `custom` integrations.

## Customization

| Setting        | Location                          |
|----------------|-----------------------------------|
| Theme colors   | `src/styles/global.css` (`--cyan`, `--orange`) |
| Typing speed   | Admin → Settings                  |
| Groq chat      | `src/utils/groqClient.js`         |
| System modules | `data/systems.json`               |

## Scripts

| Command        | Description                    |
|----------------|--------------------------------|
| `npm run dev`  | Vite dev server + Electron     |
| `npm run build`| Build React to `dist/`         |
| `npm start`    | Build and run Electron         |
| `npm run dist` | Create distributable installer |

## Tech Stack

- Electron 33
- React 18 (functional components + hooks)
- Vite 6
- Pure CSS animations (no animation libraries)

## License

MIT
