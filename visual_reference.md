# BOOMI Design System - Visual & Technical Reference

## Color System Reference

```
BOOMI OFFICIAL COLORS
├─ Primary: White (#ffffff)
├─ Secondary: Silver (#c0c0c0)
└─ Accent: Red (#dc2626)

SUPPORTING GRAYS
├─ Light Gray: #f0f0f0 - Backgrounds
├─ Medium Gray: #e8e8e8 - Borders
├─ Dark Gray: #2c2c2c - Text shadows
└─ Text: #111827 (gray-900)
```

---

## CSS Gradient Reference

### Hero Radial Gradient (Inner -> Outer)
```css
background: radial-gradient(ellipse at center,
  #ffffff 0%,    /* CENTER: Bright white focus */
  #e8e8e8 50%,   /* MIDDLE: Light gray transition */
  #2c2c2c 100%   /* EDGE: Dark framing */
);
```
**Effect**: Creates depth, focuses attention on center content

### Section Linear Gradients
```css
/* Left to Right */
background: linear-gradient(135deg,
  rgba(255, 255, 255, 0.95) 0%,     /* Light start */
  rgba(192, 192, 192, 0.1) 100%     /* Silver fade */
);

/* Button Hover */
background: linear-gradient(to right,
  #dc2626 0%,
  #b91c1c 100%
);
```

---

## Shadow & Depth Reference

### Standard Image Shadow (After Effects Style)
```css
box-shadow: 
  8px 8px 0px rgba(220, 38, 38, 0.15),    /* Red offset */
  12px 12px 20px rgba(0, 0, 0, 0.2);      /* Dark shadow */
```
**Result**: Professional 3D card effect with red accent

### Text Shadow (Literary)
```css
text-shadow: 
  2px 2px 0px rgba(44, 44, 44, 0.5),      /* Dark offset */
  4px 4px 8px rgba(0, 0, 0, 0.2),         /* Soft shadow */
  -1px -1px 0px rgba(255, 255, 255, 0.5);  /* Highlight edge */
```
**Result**: Sophisticated depth with subtle highlights

### Multi-Layer Card Shadow
```css
box-shadow: 
  inset 0 1px 0 rgba(255, 255, 255, 0.5),      /* Top highlight */
  inset 0 -1px 0 rgba(0, 0, 0, 0.1),           /* Bottom shadow */
  0 8px 16px rgba(220, 38, 38, 0.1),           /* Red glow */
  0 12px 24px rgba(0, 0, 0, 0.15);             /* Main shadow */
```
**Result**: Premium card appearance

---

## Typography Hierarchy

```
DISPLAY (Hero)
┌─ Font: Serif, Italic
├─ Size: 48-72px (6-7xl)
├─ Weight: Bold (700+)
└─ Text Shadow: 2px 2px 4px rgba(0,0,0,0.1)

HEADING (Section Title)
┌─ Font: Serif, Italic
├─ Size: 30-36px (3xl)
├─ Weight: Bold (700)
└─ Class: .literary-title

BODY
┌─ Font: Serif
├─ Size: 16px (base)
├─ Weight: Regular (400)
└─ Line Height: 1.6 (relaxed)

DESCRIPTION
┌─ Font: Serif, Italic
├─ Size: 14-16px (sm-base)
├─ Weight: Regular (400)
└─ Color: #4b5563 (gray-700)
```

---

## Spacing Scale

```
xs    4px    gap-1
sm    8px    gap-2
md    12px   gap-3
base  16px   gap-4
lg    24px   gap-6
xl    32px   gap-8
2xl   40px   gap-10
3xl   48px   gap-12
4xl   64px   gap-16
```

**Usage**:
- Padding between elements: 8-24px
- Gap between grid items: 16-32px
- Section spacing: 80px (20 * 4)
- Hero spacing: 128px (32 * 4)

---

## Button Styles

### Primary (Red) Button
```jsx
<button 
  className="
    bg-red-600              /* Red background */
    text-white              /* White text */
    px-8 py-3              /* Padding */
    rounded-full           /* Rounded edges */
    hover:bg-red-700       /* Darker on hover */
    shadow-md              /* Drop shadow */
    transition-all         /* Smooth animation */
  "
>
  Publish
</button>
```

### Secondary (Outlined) Button
```jsx
<button 
  className="
    border-2 border-gray-300    /* Gray outline */
    text-gray-700               /* Gray text */
    px-8 py-3
    rounded-full
    hover:bg-red-50             /* Light red on hover */
    hover:border-red-200        /* Red border on hover */
    transition-all
  "
>
  Browse
</button>
```

---

## Component Patterns

### Hero Section Pattern
```jsx
<section className="
  relative overflow-hidden           /* Contain effects */
  gradient-hero                      /* Radial gradient */
  pt-32 pb-20 lg:pt-40 lg:pb-28      /* Generous padding */
">
  <video className="opacity-20" />   /* Background video */
  <div className="relative z-10">    /* Content above video */
    <h1 className="literary-title text-red-600">
      Publish Once. Sell Everywhere.
    </h1>
  </div>
</section>
```

### Card Pattern
```jsx
<div className="
  bg-white                       /* White background */
  border-2 border-gray-100       /* Silver border */
  rounded-xl                     /* Rounded corners */
  shadow-lg                      /* Drop shadow */
  offset-card                    /* Hover lift effect */
  p-8                           /* Internal padding */
">
  <img className="image-depth" />
</div>
```

### Input Pattern
```jsx
<input 
  className="
    w-full
    px-4 py-2
    border-2 border-gray-200       /* Gray border */
    rounded-lg
    focus:outline-none             /* Remove default focus */
    focus:ring-2 ring-red-600      /* Red focus ring */
    focus:border-transparent
    transition-all
  "
/>
```

---

## Animation Reference

### Hover Lift Animation
```css
.offset-card {
  position: relative;
  top: 0;
  transition: all 0.3s ease;
}

.offset-card:hover {
  top: -4px;
  box-shadow: 12px 12px 0px rgba(220, 38, 38, 0.2);
}
```

### Shimmer Loading
```css
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.upload-loading {
  background: linear-gradient(90deg,
    #f0f0f0 0%,
    #ffffff 50%,
    #f0f0f0 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}
```

### Scale on Hover
```css
img {
  transition: transform 0.5s ease;
}

img:hover {
  transform: scale(1.05);
}
```

---

## Responsive Breakpoints

```
Mobile First (Default)
├─ xs: 320px - Default mobile
├─ sm: 640px - landscape mobile
├─ md: 768px - tablet
├─ lg: 1024px - desktop
├─ xl: 1280px - large desktop
└─ 2xl: 1536px - extra large

USAGE:
sm:inline-block    ← Shows on sm+ screens
md:grid-cols-3     ← 3 columns on md+ screens
lg:pt-40          ← Larger padding on lg+ screens
```

---

## Color Usage Guide

### Red (#dc2626) - When to Use
✓ Primary action buttons
✓ Important call-to-action links
✓ Icon accents
✓ Error/warning messages
✓ Active/selected states
✓ Hover effects on text links
✗ Large background areas (too dominant)
✗ Body text (poor readability)

### Silver (#c0c0c0) - When to Use
✓ Secondary borders
✓ Divider lines
✓ Subtle accent colors
✓ Input field borders (default)
✓ Gradient transitions
✗ Text content
✗ Primary buttons (too subtle)

### White (#ffffff) - When to Use
✓ All backgrounds
✓ Primary text color
✓ Card backgrounds
✓ Highlight overlays
✓ Button backgrounds (secondary)
✓ Transparency transitions
✗ Accent colors (invisible on white background)

---

## Effects Layer Order

```
DEPTH LAYERS (Front to Back):
1. Text/Icons (topmost)
2. Highlight shadows (white inner shadows)
3. Main content (image/text)
4. Soft blur shadows (gray)
5. Red accent shadows
6. Background gradient
7. Background color (bottommost)
```

---

## File Size & Performance

```
IMAGE COMPRESSION
┌─ Max File Size: 20 MB
├─ Recommended: 2-5 MB
├─ Preferred Format: PNG (transparency)
└─ Alternative: WebP (better compression)

OPTIMIZATION
┌─ Image Dimensions: 1000x1400px (books)
├─ Aspect Ratio: 2:3 (standard book)
├─ CSS Minified: ~10KB
├─ JavaScript: Modular (React components)
└─ Total Page Load: < 3 seconds
```

---

## Browser Compatibility

```
FULL SUPPORT (2020+)
├─ Chrome 90+
├─ Firefox 88+
├─ Safari 14+
├─ Edge 90+
└─ Mobile Browsers (iOS/Android)

CSS FEATURES USED
├─ CSS Grid ✓
├─ Flexbox ✓
├─ Gradients ✓
├─ Transforms ✓
├─ Filter effects ✓
├─ Box shadows ✓
└─ CSS animations ✓
```

---

## Implementation Checklist

When creating new pages:

- [ ] Import styles/effects.css
- [ ] Add color scheme CSS variables
- [ ] Use serif font throughout
- [ ] Apply .literary-title to headers
- [ ] Use red (#dc2626) for CTAs
- [ ] Add silver (#c0c0c0) borders to cards
- [ ] Apply gradient backgrounds to sections
- [ ] Use .image-depth on images
- [ ] Maintain proper spacing (8-32px gaps)
- [ ] Test on mobile/tablet/desktop
- [ ] Verify color contrast (AA accessibility)
- [ ] Check hover states work smoothly

---

## Quick Copy-Paste Components

### Red Button
```html
<button class="bg-red-600 text-white px-8 py-3 rounded-full hover:bg-red-700 shadow-md transition-all">
  Action
</button>
```

### Card Container
```html
<div class="bg-white border-2 border-gray-100 rounded-xl shadow-lg p-8 offset-card">
  Content
</div>
```

### Section with Gradient
```html
<section class="bg-gradient-to-b from-white via-gray-50 to-white py-20">
  <h2 class="literary-title text-gray-900 mb-6">Title</h2>
</section>
```

### Image with Effects
```html
<img src="..." class="image-depth rounded-2xl" alt="Description" />
```

### Hero Section
```html
<section class="gradient-hero pt-32 pb-20 relative overflow-hidden">
  <h1 class="literary-title text-5xl text-red-600">Headline</h1>
</section>
```

---

**Visual Brand Assets**:
- Color: Red (#dc2626), Silver (#c0c0c0), White (#ffffff)
- Typography: Serif, Italic emphasis
- Spacing: Generous, 8-32px grid
- Effects: Depth, shadows, gradients
- Brand Feel: Literary, Professional, Elegant

---

**Last Updated**: March 2026 | **Status**: Production Ready ✅
