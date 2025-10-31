# ZeaCRM - AI-Powered CRM Landing Page

A modern, interactive landing page for ZeaCRM, featuring 3D animations, orbital AI assistants showcase, and responsive design built with Next.js 14, React Three Fiber, and Tailwind CSS.

## 🚀 Features

### 3D Interactive Elements
- **Interactive Robot Playground** - Large 3D GLTF model with built-in animations and textures
- **Fox Woman Model** - Custom 3D character with floating animations
- **3D Spheres & Rings** - Rotating golden spheres with orbital rings
- **Interactive Features Slider** - 3D objects showcasing CRM capabilities
- **Orbital AI Assistants** - 8 orbiting CRM features around central AI character

### Modern UI/UX
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Smooth Animations** - CSS keyframes and React Three Fiber animations
- **Gradient Backgrounds** - Beautiful color schemes and overlays
- **Interactive Cards** - Hover effects and transitions

### Sections
1. **Hero Section** - 3D spheres with main CTA
2. **Value Proposition** - Statistics and benefits
3. **3D Dancing Robots** - Animated robot team showcase
4. **AI Assistants Showcase** - Orbital animation system
5. **AI Assistants Cards** - Interactive AI bot cards
6. **Personal AI Guide** - Feature explanations
7. **Multiple Workspaces** - Business profiles management
8. **Mobile CRM Experience** - 24/7 availability features
9. **Enhanced Features** - Comprehensive feature grid
10. **3D Features Slider** - Interactive 3D objects
11. **CTA Section** - Final call-to-action

## 🛠️ Tech Stack

- **Framework:** Next.js 14.2.16
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4.1.9
- **3D Graphics:** React Three Fiber 8.15.19, React Three Drei 9.88.13, Three.js 0.158.0
- **UI Components:** Radix UI, Lucide React
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Package Manager:** npm

## 📦 Dependencies

### Core Dependencies
- `next@14.2.16` - React framework
- `react@^18` - UI library
- `react-dom@^18` - DOM rendering
- `typescript@^5` - Type safety

### 3D Graphics
- `@react-three/fiber@8.15.19` - React renderer for Three.js
- `@react-three/drei@9.88.13` - Useful helpers for React Three Fiber
- `three@0.158.0` - 3D graphics library
- `@types/three@latest` - TypeScript definitions for Three.js

### UI & Styling
- `tailwindcss@^4.1.9` - Utility-first CSS framework
- `@radix-ui/react-*` - Accessible UI components
- `lucide-react@^0.454.0` - Icon library
- `framer-motion@latest` - Animation library

### Development
- `@types/node@^22` - Node.js types
- `@types/react@^18` - React types
- `@types/react-dom@^18` - React DOM types
- `@types/three@latest` - Three.js types

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd our-site
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```
   *Note: Using --legacy-peer-deps to resolve React version conflicts*

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
our-site/
├── app/                          # Next.js app directory
│   ├── page.tsx                  # Main landing page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── contact-us/               # Contact page
│   ├── features/                 # Features page
│   ├── industries/               # Industries page
│   ├── pricing/                  # Pricing page
│   ├── why-us/                   # About page
│   └── playbook/                 # Playbook pages
├── components/                   # Reusable components
│   ├── features-slider-3d.tsx    # 3D features slider
│   ├── header.tsx               # Site header
│   ├── footer.tsx               # Site footer
│   └── ui/                      # UI components
├── public/                      # Static assets
│   ├── images/                  # Image assets
│   └── *.jpg                    # Background images
├── styles/                      # Additional styles
├── lib/                         # Utility functions
├── hooks/                       # Custom React hooks
└── package.json                 # Dependencies
```

## 🎨 3D Components

### Interactive Robot Playground
- **Location:** `app/page.tsx` (lines 153-227)
- **Features:** GLTF model with built-in animations, textures, hover effects, 3D navigation
- **Credits:** Hadrien59 - CC-BY-4.0 license
- **Usage:** Main center showcase model

### Fox Woman Model
- **Location:** `app/page.tsx` (lines 132-151)
- **Features:** Custom 3D character with floating animations
- **Usage:** Left side model (when multiple models are shown)

### Dancing Robot Component
- **Location:** `app/page.tsx` (lines 14-129)
- **Features:** Animated arms, head bobbing, floating movement
- **Usage:** Hero section and AI team showcase

### Working Robot Component  
- **Location:** `app/page.tsx` (lines 229-307)
- **Features:** Laptop integration, subtle animations
- **Usage:** Side robots in team section

### 3D Spheres & Rings
- **Location:** `app/page.tsx` (lines 309-375)
- **Features:** Multiple rotating spheres with orbital rings
- **Usage:** Hero section background

### Orbital AI Assistants
- **Location:** `app/page.tsx` (lines 584-746)
- **Features:** 8 orbiting CRM features with 45° spacing
- **Radius:** 420px orbital path
- **Animation:** 20s linear infinite rotation

## 🎯 Key Features

### 3D Model Integration
- **GLTF Support** - Interactive 3D models with animations and textures
- **External Model Hosting** - Models loaded from GitHub repositories
- **Animation System** - Built-in animations from GLTF files with fallback custom animations
- **Interactive Controls** - Orbit controls for 3D navigation (rotate, zoom, pan)
- **Hover Effects** - Dynamic scaling and interaction feedback

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Optimized for all screen sizes

### Performance
- Next.js 14 with App Router
- Image optimization
- Code splitting
- 3D graphics optimization

### Accessibility
- Radix UI components
- Semantic HTML
- Keyboard navigation
- Screen reader support

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `.next`
3. Deploy automatically on push

### Other Platforms
- **Netlify:** Use Next.js build command
- **AWS Amplify:** Configure for Next.js
- **Docker:** Use Next.js official image

## 🔧 Configuration

### Environment Variables
Create `.env.local` for local development:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Tailwind Configuration
- Custom colors defined in `tailwind.config.js`
- Primary: Yellow/amber theme
- Dark mode support

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 📄 3D Model Credits

### Robot Playground Model
- **Creator:** Hadrien59
- **License:** CC-BY-4.0 (Creative Commons Attribution 4.0 International)
- **Source:** [Sketchfab - Robot Playground](https://sketchfab.com/3d-models/robot-playground-59fc99d8dcb146f3a6c16dbbcc4680da)
- **Attribution:** This work is based on "Robot Playground" by Hadrien59 licensed under CC-BY-4.0

### A Windy Day Model
- **Source:** Custom model from GitHub repository
- **Repository:** [3dmodel repository - a_windy_day](https://github.com/sherlyangel15/3dmodel/tree/main/a_windy_day)
- **Usage:** Hero section 3D model with built-in animations
- **License:** Check LICENSE file in the repository for specific attribution requirements

### Fox Woman Model
- **Source:** Custom model from GitHub repository
- **Repository:** [3dmodel repository](https://github.com/sherlyangel15/3dmodel)
- **Usage:** Custom 3D character with floating animations

## 🎉 Acknowledgments

- React Three Fiber community
- Tailwind CSS team
- Next.js team
- Radix UI for accessible components
- Hadrien59 for the Robot Playground 3D model

---

**Built with ❤️ using Next.js, React Three Fiber, and Tailwind CSS**
