<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/lockup-dark.png">
    <img src="docs/brand/lockup-light.png" alt="Snake" width="560">
  </picture>
</p>

<p align="center">
  <b>Classic Snake, rebuilt in 3D.</b> Endless generated levels, five camera views, a wardrobe of skins and hats, and synthesized 8-bit sound. Plays in the browser, on any screen.
</p>

<p align="center">
  <a href="https://jeancardierg.github.io/snake-game/"><img src="https://img.shields.io/badge/%E2%96%B6%20Play%20now-jeancardierg.github.io%2Fsnake--game-4ecca3?style=for-the-badge" alt="Play now"></a>
</p>

<p align="center">
  <a href="https://github.com/jeancardierg/snake-game/actions/workflows/ci.yml"><img src="https://github.com/jeancardierg/snake-game/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/jeancardierg/snake-game/actions/workflows/deploy.yml"><img src="https://github.com/jeancardierg/snake-game/actions/workflows/deploy.yml/badge.svg" alt="Deploy to GitHub Pages"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/jeancardierg/snake-game" alt="License: GPL-3.0"></a>
</p>

<p align="center">
  <img src="docs/media/hero.gif" alt="Gameplay: a Galaxy-skinned snake wearing a crown steers itself around pumpkins on the Harvest Field board, isometric view" width="600">
</p>

---

## How to Play

| Action | Keyboard | Mobile (touch) | Mobile (D-Pad) |
|--------|----------|----------------|----------------|
| Move | Arrow keys or WASD | Swipe in any direction | On-screen D-Pad buttons |
| Pause / Resume | `P` | Pause button | Pause button |
| Restart (after death) | `Enter` or `Space` | Play Again button | Play Again button |
| Mute / Unmute music | — | 🔊 Music button | 🔊 Music button |
| Mute / Unmute sound effects | — | 🔔 SFX button | 🔔 SFX button |
| Walls / Wrap mode (before a run or after game over) | — | 🧱 Walls / 🌀 Wrap button | 🧱 Walls / 🌀 Wrap button |
| Autopilot on / off (any time; steering takes over) | — | 🤖 Auto button | 🤖 Auto button |

The snake starts moving as soon as you press a direction key, swipe, or tap a D-Pad button.

---

## Five camera views

Pick a view in **Customize → View**. Every view works with keys, swipes and the D-Pad; Chase cam turns the snake left and right instead.

| Top-down | Tilted board |
|:---:|:---:|
| <img src="docs/media/view-top.webp" alt="Top-down view: Neon Viper snake with a halo on the Neon Grid board" width="380"> | <img src="docs/media/view-tilt.webp" alt="Tilted view: Molten Core snake among tombstones on the Graveyard board" width="380"> |
| **Chase cam** | **Low orbit** |
| <img src="docs/media/view-chase.webp" alt="Chase cam: 24K gold snake in a top hat heading for a donut" width="380"> | <img src="docs/media/view-orbit.webp" alt="Low orbit: rainbow Prism snake in a party cone among snowmen" width="380"> |

The hero animation above is the fifth, **Isometric**.

## Endless levels

Every level is generated from its number: speed, colour theme, mirrored wall layout and its own two-bar chiptune. Ten themes cycle with a hue shift, and there is no last level.

<img src="docs/media/themes.webp" alt="Five level themes side by side: EASY, GLACIER, NEBULA, CIRCUIT and EMBERFALL" width="100%">

## Dress up your snake

**Customize** (bottom bar or pause screen) has 15 skins, 10 hats, 8 tail decorations, 12 foods and 9 boards, with a live 3D preview. Themed boards swap the walls for their own models: tombstones, snowmen, pumpkins. **Shuffle** picks a random look.

| Customize menu | On a phone |
|:---:|:---:|
| <img src="docs/media/customize.webp" alt="Customize menu with the Watermelon skin previewed on the Beach Day board" width="380"> | <img src="docs/media/phone.webp" alt="Phone in portrait: Candy Cane snake in a Santa hat, with the on-screen D-Pad" width="220"> |

---

## Features

- **3D WebGL board** (three.js): one continuous tapered body with a slither wave, real-time shadows and per-level lighting
- **Endless generated levels** with stable ids (`L07 · NEBULA`), 4-way mirrored wall layouts that are always reachable, and walls that wait until their cell is clear on a mid-run level-up
- **Five camera views**, eased between: Top-down, Tilted board, Isometric, Chase cam, Low orbit
- **Customize menu**: skins, hats, tails, foods and boards, saved on the device
- **8-bit music and sound effects**, synthesized live with the Web Audio API; mute each separately
- **Human-paced speed curve** toward a 100 ms floor, tuned against reaction time ([details](docs/ARCHITECTURE.md#speed-and-human-limits))
- **Autopilot**: the 🤖 Auto button lets the snake steer itself; steer by hand to take back control. Autopilot runs never set a best score
- **Wrap-around mode**: board edges become portals
- **Plays anywhere**: the board is the largest square that fits, from small phones (portrait or landscape) to desktop; keyboard, swipe (turns mid-gesture) or on-screen D-Pad
- **Installable web app** with full screen, and the screen stays awake while the snake moves
- **Best score** per mode and board size, saved in `localStorage`
- **Content Security Policy** and accessible controls (ARIA labels, focus styles)

---

## Install on your phone

Open the [game](https://jeancardierg.github.io/snake-game/) and use **Add to Home Screen** in the browser menu. On Android it then opens full screen; on iPhone, which has no full screen for web pages, this is the way to get it. On iPhone the game shows the steps for your browser: tap the 📲 tip on the start screen or under ⚙ More.

---

## Running Locally

**Requirements:** Node.js `^22.12.0 || >=24.0.0` and npm. (Vitest 5 requires it; Node 20
is end-of-life and will not run the test suite. CI runs Node 22.)

```bash
git clone https://github.com/jeancardierg/snake-game.git
cd snake-game
npm install
npm run dev
```

Open http://localhost:5173/snake-game/ in your browser.

**Other commands:**

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot module reload |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest suite once (313 tests across 20 files) |
| `npm run test:watch` | Run Vitest in watch mode |

**Jumping to a level.** Append `?level=N` (0-based) to the URL to start on that
level — e.g. http://localhost:5173/snake-game/?level=12. Reaching a late level
by playing takes hundreds of foods, so this is the practical way to check a
theme, layout or track. The value is parsed defensively; anything that is not a
finite non-negative integer is ignored. The run starts at the score that reaches that level,
so level-ups and the progress bar work as in a normal run, and it never saves a
best score.

---

## Deployment

Deployment is fully automatic. Every push to `master` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which lints, tests, audits, builds the project, and pushes it to the `github-pages` environment. If a deploy fails on a GitHub glitch, redeploy with **Actions → Deploy to GitHub Pages → Run workflow** on `master`; re-running the failed run doesn't work, because it uploads a second Pages artifact.

```bash
git add .
git commit -m "your change"
git push origin master
```

The site updates in ~30 seconds.

---

## Tech Stack

| Tool | Version | Role |
|------|---------|------|
| React | 19 | UI component model |
| Vite | 8 | Dev server + build tool |
| three.js | 0.187 | WebGL 3D renderer |
| Web Audio API | — | Synthesized 8-bit sound effects + background music |
| Vitest | 5 | Unit + hook testing (jsdom 31, Testing Library) |
| GitHub Actions | — | CI/CD (build + audit + deploy) |
| GitHub Pages | — | Static hosting |

**Docs:** [Architecture and code reference](docs/ARCHITECTURE.md) · [Security model](SECURITY.md)

---

## License

Copyright © 2026 jeancardierg

This program is free software: you can redistribute it and/or modify it under the
terms of the GNU General Public License as published by the Free Software
Foundation, version 3.

This program is distributed in the hope that it will be useful, but WITHOUT ANY
WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
PARTICULAR PURPOSE. See the [GNU General Public License](LICENSE) for more details.

GPL-3.0 is a copyleft license: anyone distributing this project or a derivative
must release their version under GPL-3.0 as well, with source available.
