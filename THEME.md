# Theme System Documentation

## Overview

The portfolio uses a centralized CSS variable-based theme system that automatically adapts to light and dark modes. All colors are defined as CSS variables in `app/globals.css`, making it easy to customize the entire theme.

## Theme Structure

### Primary Colors

- `--background`: Background color of the page
- `--foreground`: Main text and primary element color
- `--secondary`: Secondary/accent elements (black in light mode, white in dark mode)

### Accent Colors

- `--accent`: Primary accent color (#ef4444 - red)
- `--accent-light`: Lighter accent shade
- `--accent-dark`: Darker accent shade

### Text Colors

- `--text-primary`: Primary text color
- `--text-secondary`: Secondary text color (muted)
- `--text-muted`: Heavily muted text
- `--text-light`: Light colored text (used in dark backgrounds)

### Border Colors

- `--border-default`: Default border color
- `--border-muted`: Subtle borders
- `--border-accent`: Accent-colored borders

### Background Variants

- `--bg-hover`: Background color on hover states
- `--bg-active`: Background color on active/selected states
- `--bg-subtle`: Subtle background color

## Light Theme (Default)

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
  --accent: #ef4444;
  --secondary: #000000;
  --text-primary: #171717;
  --text-secondary: #52525b;
  --text-light: #d4d4d8;
  --border-default: #e4e4e7;
  --bg-hover: #f5f5f5;
}
```

## Dark Theme

Automatically applied when `prefers-color-scheme: dark` is detected:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
    --secondary: #ffffff;
    --text-primary: #ededed;
    --text-secondary: #a1a1aa;
    --text-light: #52525b;
    --border-default: #27272a;
    --bg-hover: #18181b;
  }
}
```

## Usage

### Using CSS Variables in Inline Styles

```tsx
<div style={{ color: 'var(--text-secondary)' }}>Text</div>
<div style={{ borderBottom: '1px solid var(--border-default)' }}>Border</div>
<a style={{ backgroundColor: 'var(--accent)' }}>Button</a>
```

### Using CSS Variables in GSAP Animations

```tsx
gsap.to(element, {
  color: "var(--accent)",
  backgroundColor: "var(--background)",
});
```

### Using color-mix for Transparency

```tsx
<div style={{
  backgroundColor: 'color-mix(in srgb, var(--secondary) 5%, var(--background))'
}}>
```

## Customizing the Theme

To change the theme colors, edit the CSS variables in `app/globals.css`:

1. **Change accent color**: Update `--accent`, `--accent-light`, and `--accent-dark`
2. **Change text colors**: Update the `--text-*` variables
3. **Change border colors**: Update the `--border-*` variables
4. **Add new colors**: Define new CSS variables in the `:root` selector and both light/dark theme blocks

## Components Using Theme

- **[SiteHeader.tsx](components/layout/SiteHeader.tsx)** - Border and text colors
- **[SiteFooter.tsx](components/layout/SiteFooter.tsx)** - Border and text colors
- **[Bubble.tsx](components/ui/Bubble.tsx)** - Background, border, and text colors
- **[BoxReveal.tsx](components/animation/BoxReveal.tsx)** - Accent color for reveal box
- **[TitleScrollReveal.tsx](components/animation/TitleScrollReveal.tsx)** - Accent color animation
- **[HeroSection.tsx](components/sections/HeroSection.tsx)** - Text colors
- **[AboutSection.tsx](components/sections/AboutSection.tsx)** - Border and text colors
- **[SkillSection.tsx](components/sections/SkillSection.tsx)** - Border colors
- **[ProjectsSection.tsx](components/sections/ProjectsSection.tsx)** - Border, hover, and text colors
- **[ContactSection.tsx](components/sections/ContactSection.tsx)** - Button and text colors

## Benefits

✅ **Centralized**: All colors defined in one place  
✅ **Maintainable**: Change colors globally without touching components  
✅ **Flexible**: Easy to add new color variables  
✅ **Dark Mode Ready**: Automatically supports light and dark modes  
✅ **Accessible**: Uses proper contrast ratios for readability
