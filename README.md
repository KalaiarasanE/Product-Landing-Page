<div align="center">

# Spectra RGB

### Click, customize, and feel the neon glow.

**[ View the live experience → ](https://kalaiarasane.github.io/Product-Landing-Page/)**

</div>

---

## The page
- **Hero** — Immersive neon glow background, bold heading, and launch-configurator CTA buttons.
- **Features / specs** — Showcase of silent, tactile, and clicky switches with dynamic physical/audio attributes.
- **Gallery** — An interactive 60% layout keyboard visualizer supporting Cyberpunk, Chalk Classic, and Carbon Orange themes.
- **Reviews / Feedback** — Mock interactive order form showing checkout feedback with custom success Toast alerts.
- **Price + Buy Now** — Confident single checkout card with quantity multiplier, live price calculations in Indian Rupees (₹), and a fully validated shipping address form.
- **FAQ + Footer** — Custom FAQs regarding TAP Academy training and placement, along with author info.

## Screenshots
![Spectra RGB Keyboard Showcase](images/spectra_keyboard_hero.jpg)

## Design notes
- **Product chosen**: Premium 60% Hot-swappable Mechanical Keyboard.
- **References**: Inspired by premium customizable keyboard sites like [Keychron](https://www.keychron.com) and design inspiration search platforms like [Refero](https://refero.design) for dark mode neon-glowing aesthetics.
- **Signature effect recreated**: An interactive RGB Backlight Wave controller (animating between Flowing Neon, Breathing Amber, Frozen Ice, and Matrix Green modes) and a Web Audio API Mechanical Click synthesizer that runs in the browser without static audio files.

## Stack
HTML5 · CSS3 · Vanilla JavaScript (ES6) · Web Audio API · GitHub Pages

## 🤖 AI usage · 📚 What I learned

### AI Usage
- **Antigravity AI (Gemini 3.5 Flash)** was used for brainstorming the structure, styling custom components, generating high-quality hero mockups, and streamlining standard boilerplate configurations.

### What I Learned
- **Web Audio API Frequency Synthesis**: Learned how to synthesize mechanical keypress sounds completely client-side. By chaining an `OscillatorNode` (using sine and triangle waves) to a `BiquadFilterNode` (for frequency filtering) and a `GainNode` (for volume decay over time), I was able to model distinct sound signatures for Red (smooth), Brown (tactile bump), and Blue (loud/crisp) switches.
- **CSS Grid for Complex Layouts**: Gained hands-on experience structuring a realistic 60% keyboard layout with CSS Grid. Custom key widths (like `key-spacebar`, `key-w-1-5` for Tab, and `key-w-2-25` for Enter) were aligned precisely using CSS Custom Properties (`var(--key-size)`) to maintain scalability.
- **Dynamic CSS Variable Manipulations**: Implemented real-time CSS variable updating in JavaScript, changing colors like `--rgb-primary` dynamically depending on the selected backlight profile or keycap theme.

---

## 🎓 About TAP Academy

This project was built during my frontend training at **[TAP Academy](https://thetapacademy.com)** — a leading software training & placement institute in **Bangalore, India**, trusted by **1.5+ lakh students**.

**Why students choose TAP Academy:**
- 🚀 **Get placed in 60 days** — dedicated placement track with daily placement drives
- 🥽 **Augmented Reality (AR) classrooms** — concepts you can see, not just read
- 🎤 **Weekly mock interviews** with real-time feedback
- 👨🏫 **1-on-1 mentorship** and round-the-clock doubt support
- 💻 Courses in **Java, Python, Full Stack Development, Data Science & AI**

### ❓ FAQ

**What is TAP Academy?**
TAP Academy is a software training and placement institute in Bangalore known for its Full Stack Developer program, AR-enabled classrooms, mock interviews and real-time projects.

**Does TAP Academy provide placement support?**
Yes — a dedicated placement team runs daily drives, and the placement track is designed to get students job-ready in as little as 60 days.

**Where can I learn more?**
🔗 [Website](https://thetapacademy.com) · [Placements](https://thetapacademy.com/placements) · [LinkedIn](https://in.linkedin.com/company/thetapacademy) · [YouTube](https://www.youtube.com/tapacademy)

---
*⭐ If you liked this project, star the repo — it helps more students discover it.*
