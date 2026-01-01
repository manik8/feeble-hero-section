# Assets

This folder contains all SVG assets used in the Feeble frontend assignment.

## Structure

```
assets/
├── icons/              # UI icons and small graphics
│   ├── AppleIcon.js    # Apple logo for Mac app download button
│   ├── BadgeIcon.js    # iMessage badge icon with 3 dots
│   ├── LogoIcon.js     # Coup logo placeholder
│   └── MessageBubble.js # iMessage bubble component (3 sizes)
├── illustrations/      # Larger decorative graphics
│   ├── BirdSVG.js      # Flying bird illustration
│   └── WavePatternSVG.js # Bottom wave pattern (4 layers)
└── index.js           # Central export file

```

## Usage

Import assets from the central index file:

```jsx
import { BirdSVG, BadgeIcon, AppleIcon } from '../assets';

// Use in components
<BirdSVG color="#00336B" width="100%" height="100%" />
<BadgeIcon />
<AppleIcon />
```

## Components

### Icons

#### BadgeIcon
- **Size**: 32×17px
- **Colors**: Blue (#007AFF) with white dots
- **Usage**: Badge icon in hero section

#### AppleIcon
- **Size**: 19×22px
- **Color**: Gray (#1D2026)
- **Usage**: Download Mac app button

#### LogoIcon
- **Size**: 26×34px
- **Color**: Dark (#1D2026)
- **Usage**: Header logo

#### MessageBubble
- **Sizes**: Small, Medium, Large
- **Color**: Blue (#007AFF) with white dots
- **Usage**: Flying bird message bubbles
- **Props**: `size="large|medium|small"`

### Illustrations

#### BirdSVG
- **ViewBox**: 104×62
- **Color**: Customizable (default: #00336B)
- **Usage**: Flying birds decoration
- **Props**: `color`, `width`, `height`, `className`

#### WavePatternSVG
- **ViewBox**: 1920×394
- **Colors**: 4-layer gradient (blue to white)
- **Usage**: Hero section bottom pattern
- **Props**: `className`

## Design Source

All SVG assets are extracted directly from the Figma design file:
- Exact paths and shapes preserved
- Colors match Foundation palette
- Dimensions match design specifications

## Notes

- All SVGs are React components for easy integration
- Props allow for customization where needed
- Preserves aspect ratios with proper viewBox
- Optimized for performance

