# 🚀 SNIB Space Hero

SNIB Space Hero is a visually stunning, highly interactive landing page built for the next generation of spatial computing and aerospace digital experiences. 

This project demonstrates the power of modern web technologies by seamlessly blending 3D environments with premium 2D UI elements, featuring micro-interactions, magnetic buttons, and cinematic animations.

## ✨ Features

- **Interactive 3D Elements**: Features a 3D Astronaut model that floats in space and dynamically tracks the user's cursor using `React Three Fiber` and `Three.js`.
- **Premium Micro-Interactions**: 
  - **Custom Cursor**: A glowing, physics-based cursor that smoothly follows the mouse and intelligently reacts to interactive elements.
  - **Magnetic Buttons**: Call-to-action buttons feature a magnetic pull effect when approached by the cursor.
  - **3D Tilt Cards**: Feature and Technology cards gracefully tilt in 3D space with a dynamic glare effect on hover.
- **Cinematic Styling**: Deep space aesthetic utilizing glassmorphism, high-contrast neon gradients (cyan/violet), and smooth scroll-reveal animations.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **3D Rendering**: [Three.js](https://threejs.org/) & [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## 🚀 Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

- `app/` - Next.js App Router pages and global CSS.
- `components/` - React components, including standard UI sections (`Hero.tsx`, `Features.tsx`) and interaction wrappers (`CustomCursor.tsx`, `MagneticElement.tsx`, `TiltCard.tsx`).
- `public/models/` - 3D assets (`astronaut.glb`).
