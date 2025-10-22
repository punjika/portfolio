# Shivansh Shukla - Portfolio Website

A modern, interactive portfolio website built with Next.js, featuring particle effects, smooth animations, and dark/light mode support.

## ✨ Features

- 🎨 **Interactive Particle Background**: Soft white particle network with mouse parallax effects
- 🌓 **Dark/Light Mode**: Seamless theme switching with smooth transitions
- ✨ **Framer Motion Animations**: Smooth, engaging animations throughout
- 📱 **Fully Responsive**: Optimized for all device sizes
- 🎯 **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- 🚀 **Performance Optimized**: Lightweight particle effects with 60 FPS target
- 🗂️ **Multi-Page Navigation**: Separate pages for Certifications, Internships, and Projects
- 🎓 **Certificate Viewer**: Click on certificates to view in popup modal
- 💼 **Professional Gradients**: Custom gradients on all cards matching tech stack colors

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Card, Button, Dialog)
- **Animations**: Framer Motion
- **Particles**: tsparticles (with slim engine)
- **Icons**: Lucide React + React Icons (tech stack icons)

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Home page
│   ├── certifications/
│   │   └── page.tsx            # Certifications page
│   ├── internships/
│   │   └── page.tsx            # Internships page
│   ├── projects/
│   │   └── page.tsx            # Projects page
│   └── globals.css             # Global styles
├── components/
│   ├── Portfolio.tsx           # Main portfolio component (home)
│   ├── ParticlesBackground.tsx # Particle effects
│   └── ui/                     # shadcn/ui components
│       ├── card.tsx
│       ├── button.tsx
│       └── dialog.tsx
└── lib/
    └── utils.ts                # Utility functions
```

## 🌐 Pages

### **Home (`/`)**
- Hero section with animated heading
- About section
- Education cards
- Skills grid with tech icons
- Quick links to other sections

### **Certifications (`/certifications`)**
- Grid layout of all certifications
- Click to view certificate in modal popup
- Professional gradient cards

### **Internships (`/internships`)**
- Detailed internship experience cards
- Company, role, duration, and description
- Hover animations

### **Projects (`/projects`)**
- Grid showcase of development projects
- Tech stack tags
- Project links

## 🎨 Particle Configuration
└── lib/
    └── utils.ts          # Utility functions
```

## 🎨 Particle Configuration

The particle background features:
- **Network Effect**: Connected particles creating a web pattern
- **Mouse Parallax**: Gentle drift following cursor movement (20px force, 30px smooth)
- **Lightweight**: Only 60 particles with optimized settings
- **Adaptive**: Changes color based on dark/light mode
- **Performance**: 60 FPS limit with retina detection

## 📱 Sections

1. **Hero**: Introduction with animated heading
2. **About**: Professional summary
3. **Skills**: Tech stack showcase with hover effects
4. **Internships**: Work experience cards
5. **Projects**: Featured projects with details
6. **Contact**: Get in touch section with social links

## 🎯 Customization

Edit `src/components/Portfolio.tsx` to customize:
- Projects, internships, and skills data
- Social media links
- Color schemes and gradients

Edit `src/components/ParticlesBackground.tsx` to adjust:
- Particle count and density
- Parallax sensitivity
- Network distance and opacity

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
