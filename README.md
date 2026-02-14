# AASHRAY

Safe Student Housing Platform - Premium Landing Experience

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Features

- **Premium Hero Section** with 3D building construction animation
- **Scroll-Triggered Zoom** effect using GSAP ScrollTrigger
- **Custom Cursor** with dual-ring design
- **Glassmorphism Navigation** that blurs on scroll
- **Fully Responsive** design for mobile and desktop
- **Accessibility Support** with `prefers-reduced-motion`

## 🛠️ Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- GSAP + ScrollTrigger
- React Router DOM
- Zustand (state management)

## 📁 Project Structure

```
src/
├── animations/         # GSAP animation logic
├── components/         # Reusable UI components
│   ├── Hero/          # Hero section components
│   ├── layout/        # Layout components (Navbar)
│   └── ui/            # UI primitives (Button, Container)
├── pages/             # Route-level pages
├── styles/            # Global CSS
└── utils/             # Helper functions and constants
```

## 🎯 Design Principles

- **Control**: Smooth scroll with `scrub: 0.5` for premium feel
- **Forgiveness**: Accessibility-first with reduced motion support
- **Aesthetic**: Warm color palette with brutalist architecture
- **Consistency**: All interactions use `cubic-bezier(0.4, 0, 0.2, 1)`

## 🎨 Color Palette

- `#fffcf7` - Warm Background
- `#c3d8b9` - Primary Green
- `#e5f0d0` - Secondary Green
- `#a1b5d8` - Accent Blue
- `#728291` - Neutral Dark

## 📝 License

MIT
