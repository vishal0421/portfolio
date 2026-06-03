# Vishal Kanzariya — Premium Portfolio Website

A world-class, premium animated portfolio built with React.js, Vite, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Add your photo
# Place your photo at: src/assets/vishal.jpg

# 3. Start dev server
npm run dev

# 4. Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── assets/           → Place vishal.jpg here
├── components/
│   ├── layout/       → Navbar, Footer
│   └── ui/           → AuroraBackground, CustomCursor, LoadingScreen, etc.
├── pages/            → Home, About, Skills, Experience, Projects, Contact
├── data/             → All portfolio data (personalInfo, skills, projects...)
└── index.css         → Global styles, glassmorphism, animations
```

## 🎨 Customization

All your data is in `src/data/index.js`:
- **personalInfo** — name, email, phone, social links
- **skillCategories** — all skills with levels
- **experiences** — work experience
- **projects** — your projects
- **education** — academic background

## 📸 Adding Your Photo

1. Rename your photo to `vishal.jpg`
2. Place it in `src/assets/vishal.jpg`
3. Recommended: 400×400px or larger, face clearly visible, any background

## ✨ Features

- ✅ Animated Loading Screen
- ✅ Custom Glow Cursor
- ✅ Scroll Progress Bar
- ✅ Aurora Background with floating orbs
- ✅ Glass Morphism throughout
- ✅ Framer Motion page transitions
- ✅ Typing text animation (Hero)
- ✅ Rotating gradient border around photo
- ✅ Floating tech icons
- ✅ Skill bars with animation
- ✅ Project cards with modal
- ✅ Contact form with validation
- ✅ Mobile drawer menu
- ✅ Back to top button
- ✅ SEO meta tags
- ✅ Fully responsive

## 🛠️ Tech Stack

- **React.js** + **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **React Router DOM**
- **React Icons**

## 📦 Deployment

```bash
npm run build
# Deploy the `dist/` folder to Vercel, Netlify, or any static host
```

For Vercel deployment, just connect your GitHub repo — zero config needed.
