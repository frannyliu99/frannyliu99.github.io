---
name: Botanical Organic Serif
colors:
  surface: '#eefdf0'
  surface-dim: '#cfded1'
  surface-bright: '#eefdf0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#e8f8ea'
  surface-container: '#e3f2e4'
  surface-container-high: '#ddecdf'
  surface-container-highest: '#d7e6d9'
  on-surface: '#121e16'
  on-surface-variant: '#444841'
  inverse-surface: '#26332b'
  inverse-on-surface: '#e6f5e7'
  outline: '#757870'
  outline-variant: '#c5c8bf'
  surface-tint: '#55624f'
  primary: '#55624f'
  on-primary: '#ffffff'
  primary-container: '#8c9a84'
  on-primary-container: '#263221'
  inverse-primary: '#bccbb3'
  secondary: '#665d52'
  on-secondary: '#ffffff'
  secondary-container: '#ebddd0'
  on-secondary-container: '#6b6157'
  tertiary: '#8b4e3b'
  on-tertiary: '#ffffff'
  tertiary-container: '#cc846e'
  on-tertiary-container: '#512011'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e7ce'
  primary-fixed-dim: '#bccbb3'
  on-primary-fixed: '#131e0f'
  on-primary-fixed-variant: '#3e4a38'
  secondary-fixed: '#eee0d3'
  secondary-fixed-dim: '#d1c4b8'
  on-secondary-fixed: '#211a12'
  on-secondary-fixed-variant: '#4e453c'
  tertiary-fixed: '#ffdbd1'
  tertiary-fixed-dim: '#ffb59f'
  on-tertiary-fixed: '#380d02'
  on-tertiary-fixed-variant: '#6f3726'
  background: '#eefdf0'
  on-background: '#121e16'
  surface-variant: '#d7e6d9'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 96px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-md:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '600'
    lineHeight: '1.1'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 32px
  margin-mobile: 24px
  margin-desktop: 80px
  stagger-offset: 48px
---

## Brand & Style

This design system is a digital ode to the natural world—an intentional, sophisticated framework designed to evoke warmth and tactile serenity. It leans heavily into a **Minimalist-Tactile** aesthetic, prioritizing generous whitespace and organic forms over rigid geometric constraints. 

The target audience appreciates artisanal quality and quiet luxury. The UI should feel like a high-end editorial journal: breathable, calm, and deeply human. To achieve this, the design system employs a subtle paper grain texture overlay across all surfaces, moving away from "flat" digital perfection toward a more grounded, physical presence.

## Colors

The palette is rooted in earth tones, utilizing low-saturation hues to maintain a sophisticated atmosphere. 

- **Primary (Sage Green):** Used for structural accents and soft brand moments.
- **Secondary (Soft Clay):** Used for subtle containers and secondary background layers to add warmth.
- **Interactive (Terracotta):** Reserved for call-to-actions, links, and high-priority states.
- **Neutral (Deep Forest):** The primary color for typography and iconography, providing high legibility against the light background.
- **Background (Warm Alabaster):** A tinted off-white that prevents eye strain and reinforces the "paper" feel.

## Typography

The typography strategy relies on the high-contrast pairing of a sophisticated serif and a functional sans-serif. 

**Headings** utilize *Playfair Display* at massive scales to create editorial impact. Italicize key words within headings to emphasize the "intentional" and "bespoke" nature of the content. 

**Body Text** is set in *Source Sans 3* for maximum readability. Use a slightly tighter line-height for display sizes and a generous 1.6x height for body copy to ensure the "breathable" quality remains consistent. Labels should use increased letter spacing and uppercase styling to provide clear visual signposts without needing heavy weights.

## Layout & Spacing

This design system uses a **Fluid Staggered Grid**. The layout philosophy avoids perfect symmetry in favor of organic, rhythmic movement.

- **Staggered Rhythm:** In multi-column grids (such as portfolio galleries), every second card/element should be offset vertically by the `stagger-offset` (48px) to create a visual "flow" similar to natural growth.
- **Margins:** Large outer margins (80px on desktop) are required to frame the content like a book page.
- **Adaptive Reflow:** On mobile, the staggered offset is reduced to 24px or removed entirely for single-column layouts to preserve vertical space, while margins scale down to 24px.

## Elevation & Depth

Depth in this design system is achieved through **Tonal Layering** and **Soft Diffusion** rather than harsh shadows. 

- **Surface Tiers:** Use the *Soft Clay* color to lift elements visually from the *Warm Alabaster* base. 
- **Shadows:** When shadows are necessary for functional elevation (like cards or dropdowns), use "Ambient Shadows"—extremely low opacity (#2D3A31 at 5-8%), with a high blur radius (30px-50px) and no spread. This creates a soft glow rather than a hard lift.
- **Texture:** A global SVG noise overlay (opacity 0.03) should be applied to all surfaces to give the UI a tactile, paper-like feel.

## Shapes

The shape language is defined by **Organic Softness**. 

- **Cards:** Use a consistent `rounded-3xl` (24px) corner radius.
- **Buttons:** Always pill-shaped (full radius) to contrast against the more structured card shapes.
- **Image Containers:** Utilize "Arch" shapes. This is achieved by applying a massive radius to the top corners only (e.g., `rounded-t-full` or 200px) while keeping the bottom corners consistent with card roundedness (24px).

## Components

### Buttons & Interaction
Buttons are pill-shaped and use the *Terracotta* interactive color for primary actions. Text inside buttons should use the *Label-md* typography style. Hover states should involve a slow (500ms) transition where the background color shifts slightly deeper or the element subtly lifts.

### Cards
Portfolio and blog cards use the `rounded-3xl` radius. They should feature the paper grain texture and ambient shadows. When used in a grid, apply the staggered Y-axis offset.

### Arch Image Placeholders
Images are the primary visual driver. All featured imagery should be encased in "Arch" containers (rounded top, slightly rounded bottom) to reinforce the botanical, architectural theme.

### Navigation
The navigation is fixed to the **top-right** of the viewport. It should be minimal, using *Source Sans 3* in uppercase with wide tracking. The background for the nav container should be semi-transparent *Warm Alabaster* with a backdrop blur to maintain legibility over content.

### Animation Motif
- **Initial Load:** A "CRT Power-on" animation—a horizontal line that expands vertically—should reveal the site.
- **Transitions:** All state changes must be fluid and slow (500ms-700ms). Use "Ease-in-out" curves to mimic natural movement.