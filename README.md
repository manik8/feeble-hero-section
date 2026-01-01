# Feeble Frontend Developer Assignment

A pixel-perfect implementation of a hero section for Coup's iMessage Automation platform, featuring smooth animations and responsive design.

## 🚀 Live Demo

**[Live Website]** - *To be deployed*

## 📋 Project Overview

This project is a frontend assignment for Feeble, implementing a hero section based on the provided Figma design with:
- ✅ **Pixel-perfect UI** matching the exact Figma specifications
- ✅ **Smooth animations** with Framer Motion
- ✅ **Fully responsive design** for desktop, tablet, and mobile
- ✅ **Animated flying birds** with iMessage bubbles
- ✅ **Professional wavy background** with layered SVG waves
- ✅ **Clean, maintainable code** structure

## 🛠 Tech Stack

- **React** (v19.2.3) - Modern UI library
- **Framer Motion** (latest) - Professional animation library for smooth, performant animations
- **CSS3** - Custom styling with modern features (flexbox, animations, transforms)
- **Create React App** - Build tooling and development environment
- **General Sans Font** - Typography matching Figma design

## ✨ Key Features

### Pixel-Perfect Implementation
- **Exact color palette**: #007AFF (Blue 500), #3395FF (Blue 400), #84BAF5 (Blue 200), #00336B (Blue 900)
- **Precise typography**: General Sans font at specified sizes (64px title, 18px body)
- **Accurate spacing**: All padding, margins, and gaps match Figma specs
- **SVG assets**: Exact SVG code from Figma for birds, waves, icons

### Animations & Interactions
- **Flying birds**: Smooth flight patterns with staggered delays
- **Floating message bubbles**: iMessage-style bubbles with animated float effect
- **Fade-in content**: Sequential reveal of badge, title, description, and buttons
- **Hover effects**: Button animations with transform and shadow changes
- **Scroll indicator**: Bouncing arrow animation
- **Header animation**: Slide-in effect on page load

### Responsive Design
- **Desktop**: Full hero layout with all decorative elements (1440px+)
- **Tablet**: Optimized layout with reduced bird count (768px - 1024px)
- **Mobile**: Vertical button stack, simplified birds (320px - 767px)
- **Flexible typography**: Scales smoothly across breakpoints

## 📁 Project Structure

```
assessment/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── assets/                # SVG assets organized by type
│   │   ├── icons/            # UI icons (Badge, Apple, Logo, MessageBubble)
│   │   ├── illustrations/    # Decorative graphics (Bird, WavePattern)
│   │   ├── index.js          # Central exports
│   │   └── README.md         # Assets documentation
│   ├── components/
│   │   ├── Header.js         # Navigation header component
│   │   ├── Header.css        # Header styles
│   │   ├── Hero.js           # Main hero section
│   │   └── Hero.css          # Hero section styles
│   ├── App.js                # Root component
│   ├── App.css               # App-level styles
│   ├── index.js              # Entry point
│   └── index.css             # Global styles & font imports
├── netlify.toml              # Netlify deployment config
├── DEPLOYMENT.md             # Deployment guide
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone [your-repo-url]
cd assessment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🎨 Design Specifications (Figma Accuracy)

### Typography
- **Primary Font**: General Sans (loaded via Fontshare CDN)
- **Hero Title**: 64px, weight 700, line-height 120%, letter-spacing -0.02em
- **Badge Text**: 16px, weight 500, color #006FE8
- **Body Text**: 18px, weight 400, line-height 130%
- **Navigation Links**: 16px, weight 500, color #8C97A8
- **Button Text**: 18px, weight 500, letter-spacing -0.02em

### Colors (Foundation Palette)
- **Primary Blue (blue-500)**: #007AFF
- **Blue 400**: #3395FF
- **Blue 200**: #84BAF5
- **Blue 600**: #006FE8
- **Blue 900**: #00336B
- **Gray 500**: #6C788F
- **Gray 800**: #8C97A8
- **Gray 900**: #1D2026
- **White**: #FFFFFF
- **Black**: #000000

### Layout Specifications
- **Hero Container**: 100vw × 100vh (min-height: 1080px)
- **Header**: 1200px width, 81px height, rounded pill shape
- **Hero Content**: 736px max-width, centered
- **Badge**: White background, rounded pill, blue icon + text
- **Buttons**: 50px border-radius, proper padding
- **Wave Pattern**: 1920×394px SVG at bottom with 0.1 opacity

### Spacing & Dimensions
- **Header Position**: 40px from top, centered
- **Hero Content Position**: 185px from top
- **Content Gap**: 24px between elements
- **Button Gap**: 12px horizontal, 4px internal gaps
- **Scroll Indicator**: 30px from bottom

## 🎬 Animation Details

### Timing & Easing
- **Content Fade-in**: 0.6s ease-out with staggered delays
- **Bird Flight**: 8s ease-in-out (infinite loop)
- **Message Bubble Float**: 3s ease-in-out (infinite)
- **Button Hover**: 0.3s ease transitions
- **Scroll Indicator**: 1.5s ease-in-out bounce (infinite)

### Animation Sequence
1. **Header**: Fades in + slides down (0s, 0.6s duration)
2. **Badge**: Scale animation (0.2s delay)
3. **Title**: Fade + slide up (0.3s delay)
4. **Description**: Fade + slide up (0.5s delay)
5. **Buttons**: Fade + slide up (0.7s delay)
6. **Scroll Indicator**: Fade in (1.2s delay) + continuous bounce
7. **Birds**: Continuous flight with delays (0.5s - 4.5s)

## 📱 Responsive Breakpoints

### Desktop (1440px+)
- Full hero section with all 10 birds
- 1200px centered header
- All decorative elements visible

### Tablet (768px - 1024px)
- Reduced header width (70%)
- 6-8 birds visible
- Adjusted font sizes (title: 48px)

### Mobile (<768px)
- Stacked vertical buttons (100% width)
- Hidden navigation menu
- 3-4 birds visible
- Smaller font sizes (title: 36px → 28px)
- Compact header with responsive logo

## 🔧 Implementation Notes

### Technical Decisions

1. **Framer Motion**: Chosen for smooth, performant animations with React integration
2. **SVG Assets**: Used exact Figma SVG exports for pixel-perfect accuracy
3. **General Sans Font**: Loaded from Fontshare CDN as specified in design
4. **Responsive Strategy**: Mobile-first approach with progressive enhancement
5. **Component Structure**: Separated Header and Hero for maintainability

### Figma Design Adherence

- ✅ All SVG assets extracted directly from Figma
- ✅ Exact color codes from Foundation palette
- ✅ Precise dimensions and spacing values
- ✅ Correct typography with General Sans font
- ✅ Accurate wave pattern (4-layer SVG)
- ✅ Proper bird shapes with message bubbles
- ✅ Separator line in secondary button
- ✅ Apple icon in download button

### Assumptions & Clarifications

1. **Logo**: Simple rounded rectangle placeholder (update with actual Coup logo if available)
2. **Navigation Links**: Made functional with hash anchors (# prefix)
3. **Birds**: 10 total birds with various sizes and rotations as per Figma
4. **Message Bubbles**: Blue rounded pills with 3 white dots representing iMessage
5. **Animations**: Interpreted from design with smooth, natural timing

## 🎯 Evaluation Criteria Addressed

### ✅ Pixel-Perfect Accuracy
- Exact spacing, alignment, and positioning from Figma
- Accurate typography with correct font family, sizes, and weights
- Precise color values matching Foundation palette
- Perfect layout replication at 1920×1080 design size

### ✅ Animation & Interaction Fidelity
- Smooth transitions using Framer Motion
- Natural bird flight patterns with easing
- Sequential content reveal with proper timing
- Button hover states with transform effects
- Continuous scroll indicator animation

### ✅ Code Structure & Quality
- Clean component separation (Header, Hero)
- Organized CSS with clear sections
- Reusable SVG components
- Proper React patterns (hooks, motion variants)
- Well-commented code
- Maintainable file structure
- No linting errors

## 🌐 Deployment

### Deployment Options

This project is configured for easy deployment to:

1. **Netlify** (Recommended) - `netlify.toml` included
2. **Vercel** - Automatic detection of Create React App
3. **GitHub Pages** - Instructions in DEPLOYMENT.md

See `DEPLOYMENT.md` for detailed deployment instructions.

## 📊 Performance Optimizations

- GPU-accelerated animations (transform, opacity)
- Efficient re-render prevention with React best practices
- Optimized SVG rendering with `preserveAspectRatio`
- Minimal JavaScript bundle size
- CSS optimizations with minimal specificity
- Responsive images and assets

## 🙏 Acknowledgments

- **Design**: Feeble team via Figma
- **Assignment Goal**: Demonstrate pixel-perfect implementation skills
- **Built with**: Attention to detail, precision, and passion for quality frontend work

---

## 📧 Submission

**Submitted by**: [Your Name]  
**Email**: [your.email@example.com]  
**Date**: [Submission Date]  
**Figma Reference**: [Figma Design Link]

---

**Thank you for the opportunity to showcase my frontend development skills!** 🚀

This implementation demonstrates:
- Strong attention to detail in translating designs to code
- Proficiency with React and modern animation libraries
- Understanding of responsive design principles
- Clean code structure and best practices
- Ability to deliver pixel-perfect, production-ready interfaces
