# 🚀 Odyssey — Interactive Storytelling Website

> An Awwwards-style scroll-driven narrative experience built with vanilla HTML, CSS, and JavaScript.

**Live Demo →** [odyssey on GitHub Pages](https://priyanshuBhatt29.github.io/odyssey)

---

## 📖 Project Description

**Odyssey** is an immersive, scroll-driven storytelling website that takes users on a cinematic journey through four narrative chapters — *Departure*, *The Void*, *Revelation*, and *Return*. The project was built for a frontend storytelling challenge with the goal of replacing static content with rich, interactive experiences that react to the user's presence and scroll behaviour.

The design concept draws from deep-space aesthetics: a void-black canvas, aurora-teal accents, and typographic contrast between the sharp geometric **Unbounded** display font and the classical italic grace of **Cormorant Garamond**. Every visual decision — from the glowing planet that reacts to mouse movement, to the shooting stars that fire across a live canvas background — was made to reinforce the sensation of moving through uncharted space.

The build process started with narrative structure first: four acts with a clear emotional arc, each section getting its own visual language (hero parallax, nebula cards, timeline, stat counter). Interactivity was then layered in through eight independent JavaScript modules — Starfield, Cursor, ScrollReveal, Parallax, Counter, PlanetTilt, GlowWords, and ScrollProgress — each self-contained and initialised on `DOMContentLoaded`. CSS animations handle entrance sequences and ambient motion (floating planet, pulsing nebula blobs, infinite marquee), while the Intersection Observer API drives contextual scroll-reveals without any external dependencies.

The result is a zero-dependency, single-folder project that opens directly in any browser.

---

## ✨ Features

- 🌟 Live canvas starfield with twinkling stars and shooting stars
- 🖱️ Custom magnetic cursor with lagging ring
- 📜 Scroll progress bar with gradient glow
- 🌍 3D-shaded planet with mouse-reactive lighting
- 🪐 Parallax depth layers at variable scroll speeds
- ✨ Scroll-reveal system (fade up / slide in / scale)
- 🔢 Animated number counter triggered on scroll
- 🎞️ Infinite marquee strip (pauses on hover)
- 💬 Hover glow words on chapter titles
- 📱 Fully responsive down to 480px

---

## 🗂️ Project Structure

```
odyssey/
├── index.html      # All HTML — structure, sections, content
├── style.css       # Design system, animations, responsive rules
├── main.js         # 8 modular JS controllers
└── README.md
```

### JavaScript Modules (`main.js`)

| Module | Responsibility |
|---|---|
| `Starfield` | Canvas star field + shooting stars |
| `Cursor` | Magnetic cursor with lerp-lagged ring |
| `ScrollProgress` | Progress bar + live chapter label |
| `ScrollReveal` | IntersectionObserver reveal animations |
| `Parallax` | Orb drift + hero fade on scroll |
| `Counter` | Scroll-triggered animated count-up |
| `PlanetTilt` | Mouse-reactive dynamic planet shadow |
| `GlowWords` | Word-split hover glow on headings |

---

## 🛠️ Tech Stack

| Layer | Choice |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, keyframes, grid, clamp) |
| Scripting | Vanilla JavaScript ES6+ (IIFE modules) |
| Fonts | Google Fonts — Unbounded, Cormorant Garamond, Space Mono |
| Animation | Native CSS animations + Canvas API |
| Dependencies | **Zero** |

---

## 🚀 Run Locally

No build step. No npm install. Just:

```bash
git clone https://github.com/PriyanshuBhatt29/odyssey.git
cd odyssey
# Open index.html in your browser
```

Or with a local server (recommended for best performance):

```bash
npx serve .
# Visit http://localhost:3000
```

---

## 🌐 Deploy

### GitHub Pages (free, automatic)
```bash
# Push to main branch — GitHub Pages serves index.html automatically
git push origin main
# Enable at: Settings → Pages → Source: main / root
```

### Netlify (drag & drop)
1. Go to [netlify.com](https://netlify.com) → **Add new site → Deploy manually**
2. Drag your project folder into the deploy zone
3. Done — live in seconds

### Vercel
```bash
npx vercel
# Follow the prompts — zero config needed
```

---

## 👤 Author

**Priyanshu Bhatt** — [github.com/PriyanshuBhatt29](https://github.com/PriyanshuBhatt29)

Team: **Code Rovers**
