# ✦ Vedika Yadav — Personal Portfolio Website

A creative, interactive, and fully responsive personal portfolio website for **Vedika Yadav**, Computer Science student and aspiring developer. Designed with an aesthetic **scrapbook-inspired theme** in a clean **pastel light blue + white** color palette.

---

## 🎨 Visual Identity & Color Palette

- **Primary Background:** White (`#FFFFFF`)
- **Soft Blue Background:** `#F0F7FF`
- **Pastel Blue:** `#D9EBFF`
- **Sky Blue Accents:** `#A9D1FF`
- **Medium Blue:** `#78B5F5`
- **Deep Navy Text:** `#19365B`
- **Soft Blue Borders:** `#D7E8FA`

### Scrapbook Features
- **Washi Tape & Pushpins:** Realistic CSS & SVG tape strips and pushpins with subtle drop shadows.
- **Polaroid Cards:** Slightly tilted frames with custom illustrations and interactive modals.
- **Handwritten Notes:** Styled using Google Font `Caveat` for annotations and thoughts.
- **Floating Ambient Doodles:** Paper airplanes, 4-point stars, fluffy clouds, and sparkles.
- **Reduced-Motion Friendly:** Fully adheres to `prefers-reduced-motion` accessibility standards.

---

## 📁 Project Structure

```
portfolio/
├── dist/                          # Production-ready build output
├── node_modules/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Sticky translucent navigation with active section indicator
│   │   ├── Hero.jsx               # Opening screen with paper airplane & scrapbook cards
│   │   ├── About.jsx              # "A Little About Me" story & 3 scrapbook characteristic cards
│   │   ├── Education.jsx          # Dashed timeline with editable university placeholders
│   │   ├── Skills.jsx             # Confirmed skills (HTML & CSS) + Future Learning Radar
│   │   ├── Projects.jsx           # Polaroid cards (StreetSignal, SIH 2026, WorldQuant BRAIN, etc.)
│   │   ├── Achievements.jsx       # Verified milestones & certificate placeholders
│   │   ├── FunFacts.jsx           # Personality cards & editable hobby slots
│   │   ├── Contact.jsx            # Social buttons (GitHub, LinkedIn, Email) & interactive note card
│   │   ├── Footer.jsx             # Dynamic year, scrapbook quote & Back-to-Top button
│   │   ├── Doodles.jsx            # Custom SVG doodles (paper airplane, clouds, stars, stamps)
│   │   ├── FloatingDecorations.jsx # Ambient background stars and clouds
│   │   ├── LoadingScreen.jsx      # Brief, elegant intro opening animation (~800ms)
│   │   └── ScrollReveal.jsx       # Smooth viewport-triggered fade & slide reveals
│   ├── App.css                    # Complete scrapbook & responsive CSS styling
│   ├── App.jsx                    # Root application component
│   ├── index.css                  # Global variables, typography, reset & scrapbook primitives
│   └── main.jsx                   # Vite React entry point
├── index.html                     # HTML5 shell with Google Fonts & metadata
├── package.json                   # Dependencies and npm scripts
├── vite.config.js                 # Vite bundler configuration
└── README.md                      # Documentation and guide
```

---

## 🚀 Quick Start Guide (VS Code / Terminal)

### 1. Open Project in VS Code
Open your terminal and navigate to the project directory:
```bash
cd /Users/vedikayadav/portfolio
code .
```

### 2. Start the Development Server
```bash
npm run dev
```
Open your browser and navigate to the local URL displayed (typically `http://localhost:5173`). Any edits you make in the files will update live on your screen via Hot Module Replacement (HMR)!

### 3. Build for Production
To create an optimized, deployable build:
```bash
npm run build
```
This produces an ultra-fast production bundle inside the `dist/` directory, ready to be deployed to GitHub Pages, Vercel, Netlify, or Firebase.

---

## ✏️ How to Personalise Your Portfolio

All placeholders are neatly organized and commented so you can customize them easily:

### 1. Education Details
Open `src/components/Education.jsx`:
- Replace `[Your University / College Name Here]` with your college name.
- Replace `[Your High School / Junior College Name Here]` with your school name.
- Adjust the dates e.g. `2023 – 2027`.

### 2. Contact & Social Profiles
Open `src/components/Contact.jsx`:
- Update `socialLinks.github` with your GitHub username: `https://github.com/your-username`
- Update `socialLinks.linkedin` with your LinkedIn profile URL: `https://linkedin.com/in/your-profile`
- Update `socialLinks.email` with your contact email: `yourname@example.com`

### 3. Adding More Skills
Open `src/components/Skills.jsx`:
- As you master **JavaScript**, **Python**, **React**, or **Git**, move them from the `learningRadar` array to the `confirmedSkills` array.

### 4. Project Links & Repositories
Open `src/components/Projects.jsx`:
- For `StreetSignal`, `SIH 2026`, or `WorldQuant BRAIN`, update `githubUrl` or `demoUrl` when your repository or live site is ready.

### 5. Adding Hobbies & Fun Facts
Open `src/components/FunFacts.jsx`:
- Replace `[Your Favorite Hobby or Interest]` with your real pastimes (e.g., Reading, sketching, badminton, podcasts).

---

## 📱 Testing Checklist

- [x] **Desktop (1200px+):** Left and right scrapbook cards float gracefully in the Hero section.
- [x] **Tablet (768px – 1024px):** Layout stacks gracefully into clean 2-column grids.
- [x] **Mobile Phone (< 480px):** Responsive hamburger menu opens smoothly, timeline stacks vertically with left alignment, buttons are touch-friendly.
- [x] **Interactive Modals:** Clicking "Explore Project" on project cards opens the detailed project modal.
- [x] **Reduced Motion:** When system prefers reduced motion, animations are disabled cleanly.
- [x] **Dynamic Year:** Footer updates the copyright year automatically.

