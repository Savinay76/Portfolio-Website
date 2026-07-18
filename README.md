# Personal Portfolio Website

A premium, fully responsive, and animated personal portfolio website built from scratch to showcase engineering skills, projects, and technical experience.

## Live Deployed Site
🔗 **Live Demo:** [savinay-sathi-portfolio.vercel.app](https://portfolio-website-livid-omega-26.vercel.app/)

---

## Author
* **Savinay Reddy Sathi** - *Full Stack React Developer* - [GitHub Profile](https://github.com/Savinay76)

---

## Tech Stack
* **Frontend Library:** React (v19.1.1)
* **Styling & Theme:** Vanilla CSS3 (Custom properties, CSS variables, glassmorphic styling, media queries)
* **Animations:** Custom Intersection Observer scroll reveals & scroll-driven parallax effects
* **Icons:** Custom vector inline SVGs

---

## Features & Implementation
1. **Fully Responsive Layout:** Optimized across mobile (375px), tablet (768px), and desktop (1280px) viewports with no horizontal overflows.
2. **Responsive Hamburger Navigation:** Accessible slide-out menu drawer on mobile viewports with smooth transition controls.
3. **Parallax Scrolling Effect:** Floating decorative background shapes in the Hero section translate at different speeds as the viewport scrolls, creating visual depth.
4. **On-Scroll Animations:** Section reveals, staggered project cards, and active navigation indicators trigger precisely as elements enter the viewport.
5. **Interactive Skill bars:** Visual category grids with progress indicators that animate to their target capacity when scrolled into view.
6. **Form Validation & Status feedback:** Handled email form submission states (sending/success/error feedback) with clean interactive triggers.
7. **Accessibility Features:** Includes semantic HTML5 tags, full keyboard focus/close controls (e.g., closing drawers with Escape key), high-contrast styling, ARIA descriptors, and support for the `prefers-reduced-motion` media query to disable animations for users with accessibility preferences.

---

## Local Development & Setup

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 1. Clone the Repository
```bash
git clone https://github.com/Savinay76/my-portfolio.git
cd my-portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm start
```
This runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### 4. Build for Production
```bash
npm run build
```
This builds the app for production in the `build` folder, optimization-minified for maximum performance.
