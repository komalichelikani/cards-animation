# Obsidian Infinite — Cards Animation

A luxury digital wallet interface featuring a generative WebGL fluid shader background, liquid-metal card surfaces, spring-driven 3D card flips, and smooth transitions between single-card and fanned stack views.

## Features

- **Generative Fluid Background (`LiquidEther`)**: Full-screen domain-warped simplex noise GLSL shader built with React Three Fiber and Three.js (`#0f0c29`, `#302b63`, `#24243e`).
- **Liquid-Metal Card Surface (`CardSurface`)**: Custom WebGL fragment shader rendered on the active card, with a lightweight gradient and noise-texture fallback for stacked cards to keep animations smooth.
- **3D Card Flip**: Spring-animated flip (`framer-motion`) revealing the card's back face—magnetic strip, signature panel, CVV, support info, and hologram detail.
- **Single & Stack Views**: Scroll- and touch-driven transitions between a focused single-card view and a fanned 3D card stack.
- **5 Themed Banking Cards**: Configured in [types.ts](types.ts) with custom palettes, tiers, balances, masked/sample numbers, expiry dates, and Visa/Mastercard badges:
  - **Swiss Omega Vault** — Infinite Obsidian (Gold)
  - **Cayman Apex Trust** — Centurion Black (Cyan)
  - **Royal Dubai Reserve** — Sovereign Platinum (Silver)
  - **Tokyo Quantum Syndicate** — Crimson Dynasty (Red)
  - **Monaco Royal Treasury** — Amethyst Imperial (Violet)
- **Additional Shader Component**: Includes a standalone CPPN (Compositional Pattern Producing Network) shader in [components/ShaderBackground.tsx](components/ShaderBackground.tsx) using GSAP (`@gsap/react`).

## Interactions

| Action | Single View | Stack View |
| --- | --- | --- |
| **Click a card** | Flip front / back | Select card and return to single view |
| **Scroll down / Swipe up** | Open fanned stack view | — |
| **Scroll up / Swipe down** | Cycle to previous card | Collapse back to single view |

## Tech Stack

- **UI & State**: React 19, TypeScript
- **Build Tool**: Vite 6
- **3D & Shaders**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation**: Framer Motion, GSAP (`@gsap/react`)
- **Styling & Fonts**: Tailwind CSS (CDN), Google Fonts (`Cinzel`, `Inter`, `Space Mono`)

## Project Structure

```text
├── App.tsx                       # Root layout combining LiquidEther background and CardManager
├── index.html                    # HTML shell, Tailwind CDN, fonts, and import map
├── index.tsx                     # React entry point
├── types.ts                      # BankProfile interface and MOCK_BANKS data
├── metadata.json                 # App metadata
├── vite.config.ts                # Vite configuration (dev server on port 3000)
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and scripts
└── components/
    ├── CardManager.tsx           # Single/stack view state, wheel & touch navigation, HUD
    ├── CreditCard.tsx            # Flippable 3D card front/back UI
    ├── CardSurface.tsx           # Per-card WebGL liquid-metal shader
    ├── LiquidEther.tsx           # Full-screen fluid shader background
    └── ShaderBackground.tsx      # Standalone CPPN WebGL shader component
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Local Development

```bash
git clone https://github.com/komalichelikani/cards-animation.git
cd cards-animation
npm install
npm run dev
```

The dev server starts at `http://localhost:3000` (configured in `vite.config.ts`).

> **Note:** No API key is needed to run the app locally. `vite.config.ts` retains an unused `GEMINI_API_KEY` env mapping from the original template, which is not required by the UI.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server on port `3000` |
| `npm run build` | Build the production bundle with Vite |
| `npm run preview` | Preview the production build locally |

## Customization

- **Cards & Themes**: Edit `MOCK_BANKS` in [types.ts](types.ts) to add, remove, or restyle cards.
- **Card Holder Name**: Update the holder name in [components/CreditCard.tsx](components/CreditCard.tsx).
- **Background Palette**: Adjust the `colors` prop passed to `<LiquidEther />` in [App.tsx](App.tsx).
