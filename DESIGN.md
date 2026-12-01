---
version: "1.0"
name: ParkirUB Campus Parking System
description: High-clarity campus parking monitor and prediction interface for Universitas Brawijaya students and guests.
colors:
  primary: "#0F2A4A"
  primary-elevated: "#1D3757"
  accent: "#1E5BD8"
  accent-hover: "#164CC0"
  accent-soft: "#EFF4FE"
  brand-gold: "#F2B601"
  canvas: "#F3F5F8"
  surface: "#FFFFFF"
  surface-subtle: "#F8FAFC"
  on-surface: "#0F172A"
  on-surface-secondary: "#475569"
  on-surface-muted: "#64748B"
  border: "#E2E8F0"
  border-hover: "#CBD5E1"
  status-lega: "#10B981"
  status-lega-text: "#15803D"
  status-lega-bg: "#DCFCE7"
  status-warning: "#F59E0B"
  status-warning-text: "#B45309"
  status-warning-bg: "#FEF3C7"
  status-penuh: "#DC2626"
  status-penuh-text: "#B91C1C"
  status-penuh-bg: "#FEE2E2"
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.015em
  section-title:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.01em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  kpi-display:
    fontFamily: JetBrains Mono
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.0
    fontFeature: tabular-nums
  data-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.4
    fontFeature: tabular-nums
rounded:
  sm: 6px
  md: 8px
  lg: 14px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
  sidebar-item-active:
    backgroundColor: "{colors.primary-elevated}"
    textColor: "{colors.surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
  status-badge:
    backgroundColor: "{colors.status-lega-bg}"
    textColor: "{colors.status-lega-text}"
    typography: "{typography.data-sm}"
    rounded: "{rounded.sm}"
    padding: 4px
---

# ParkirUB

## Overview
ParkirUB is an institutional campus utility web application for Universitas Brawijaya students and guests to check real-time parking slot availability, inspect area layouts, view hourly traffic predictions, and report incidents. Its visual language prioritizes fast scanning, calm reliability, and immediate status legibility over decorative flair.

## Colors
- **Primary (`#0F2A4A`) & Primary Elevated (`#1D3757`):** Deep Brawijaya Navy used for the persistent sidebar, login showcase panel, and high-emphasis summary cards.
- **Brand Gold (`#F2B601`):** Reserved strictly for the brand mark, active sidebar indicator bar, guest mode badge, and dark-surface highlight links.
- **Accent (`#1E5BD8`) & Accent Soft (`#EFF4FE`):** Cobalt Blue drives all primary interactive CTAs, active selection borders, and keyboard focus rings.
- **Canvas (`#F3F5F8`) & Surface (`#FFFFFF`):** Cool slate off-white canvas paired with crisp white cards separated by `1px` `#E2E8F0` hairlines.
- **Semantic Status Tokens:** Emerald (`#10B981`) for `Lega`, Amber (`#F59E0B`) for `Hampir penuh`, and Crimson (`#DC2626`) for `Penuh` / peak congestion bars, paired with high-contrast text/background tints.

## Typography
- **UI Sans (`Plus Jakarta Sans`):** Used across headings, navigation, labels, and body copy. Headings use tight negative tracking (`-0.025em`) and `text-wrap: balance`. Body copy stays within `65ch`.
- **Telemetry & Metrics (`JetBrains Mono`):** Used for slot counts, percentages, NIM identifiers, and hourly chart labels with `font-variant-numeric: tabular-nums` enforced on every numeric readout.

## Layout
- **Application Shell:** Sticky `220px` navy sidebar on desktop collapsing into an accessible off-canvas drawer below `992px`, paired with a fluid main stage capped at `max-width: 1300px`.
- **Login Split:** `55%` Navy visual parking matrix panel alongside a `45%` centered authentication card, stacking vertically below `992px`.
- **Grid Discipline:** 8pt spacing rhythm (`8px`, `12px`, `16px`, `24px`, `32px`) using CSS Grid and Bootstrap responsive columns with explicit mobile touch targets (`min-height: 44px`).

## Elevation & Depth
- **Flat-First Containment:** Cards rely on `1px solid #E2E8F0` borders and a restrained navy-tinted hairline shadow (`0 1px 2px rgba(15, 42, 74, 0.04)`).
- **Interactive Lift:** Clickable dashboard KPI cards and area cards elevate smoothly on hover with `--shadow-card-hover` (`0 6px 18px rgba(15, 42, 74, 0.07)`) and `-2px` Y-translation.
- **Overlays:** Toasts and modals use `--shadow-overlay` (`0 8px 24px rgba(15, 42, 74, 0.10)`).

## Shapes
- **Consistent Radius Scale:** Outer cards use `14px` (`--radius-lg`), interactive buttons, inputs, and sidebar items use `8px` (`--radius-md`), compact badges and grid slots use `6px` (`--radius-sm`), and pills/avatars use `999px`.
- **Nested Geometry:** Inner elements inside padded containers step down one radius tier (`14px` card → `8px` button/input; `8px` tab bar → `6px` tab button).

## Components
- **Interactive Dashboard KPI Cards:** Summary cards in `#favoriteCardsContainer` act as direct navigation links to area details (`detail-parkir.html` / `area-parkir.html`) with a 3px semantic top status border and clear action cue.
- **Sidebar Active State:** Active navigation items combine `--sidebar-active` surface fill with a `3px` left `--accent-yellow` vertical bar.
- **8-State Controls:** Every button, filter pill, tab, and form input defines clear `:hover`, `:focus-visible`, `:active` (`scale(0.97)`), and `:disabled` states. High-frequency filter pills and tabs switch active state instantaneously (`0ms` color transition).
- **Accessible Charts:** Clickable bars in both dashboard and prediction charts expose `role="button"`, `tabindex="0"`, `aria-label`, and `Enter`/`Space` keyboard activation.

## Do's and Don'ts
- **Do** maintain at least `4.5:1` WCAG AA contrast on all text, labels, and placeholders over light surfaces (`#64748B` or darker on `#FFFFFF`; never `#94A3B8` on white).
- **Do** preserve visible `:focus-visible` outlines and `--focus-ring` shadows on every input and interactive chart bar (`outline: none` without a visible replacement is forbidden).
- **Do** route all color, radius, and status styling through `css/base.css` custom properties.
- **Don't** introduce purple/indigo gradients, decorative blobs, raw emoji icons, or non-tabular metric numbers.
- **Don't** duplicate `:root` tokens across page-specific stylesheets when `css/base.css` already defines them.
