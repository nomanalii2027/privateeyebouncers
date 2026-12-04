# AGENTS.md — Private Eye Bouncers (PEB) Development & Design Standards

> **MANDATORY INSTRUCTIONS FOR ALL AI AGENTS & CODING ASSISTANTS**  
> Every agent operating in this repository **MUST** strictly adhere to the guidelines, constraints, and architecture outlined in this document. Never deviate from these standards without explicit user permission.

---

## 1. Project Overview & Brand Identity

* **Brand Name**: Private Eye Bouncers (PEB)
* **Industry**: Elite Celebrity Close Protection, VIP Bouncers, Stage Defense, Tactical Event Security.
* **Service Regions**: Islamabad, Rawalpindi, and Nationwide across Pakistan.
* **Tone & Aesthetics**: High-end luxury tactical, authoritative, modern editorial, tactile soft neumorphic.
* **Core Color Palette**:
  * **Neumorphic Base Surface** (`#E8ECF4`): Cool grey-lavender base for all home page sections below top bar.
  * **Deep Black** (`#07090E`): Top tactical status bar, video borders, contrast accents.
  * **PEB Crimson Red** (`#CE2327` / `#C41E24`): Primary brand accent, metallic shimmers, active indicators.
  * **Slate Navy** (`#0F172A` / `#1E293B`): Primary bold headlines and dark typography.
  * **Slate Muted** (`#94A3B8` / `#64748B`): Secondary labels, location tags, subtext.
* **Typography Stack**:
  * Primary Display / Headlines: `'Outfit'`, `-apple-system, sans-serif` (Weight: 800–900).
  * UI / Status / Body: `'Plus Jakarta Sans'`, `-apple-system, sans-serif` (Weight: 500–700).

---

## 2. The Golden Rules (Strict Non-Negotiables)

1. **Static First / Direct Local Load (`index.html`)**:
   * The user directly opens and edits `index.html` via `file:///` and refreshes with `Ctrl + S`.
   * **ALL asset paths in `index.html`, CSS, and JS MUST BE RELATIVE** (`./wp-content/...` never `/wp-content/...`). A leading slash breaks `file:///` loading!
   * **NEVER** launch or leave running single-threaded PHP servers that consume memory and cause browser hangs.

2. **Dual-Sync Rule**:
   * Any change made to layout, styles, or hero content must be kept in sync across both environments:
     1. Static file: `index.html`
     2. WordPress templates & DB:
        * `wp-content/themes/insighteye/assets/css/custom.css`
        * `wp-content/themes/insighteye/templates/header/default-header.php`
        * `wp-content/themes/insighteye/functions.php` (bump asset version, e.g. `'3.9'` &rarr; `'4.0'`)
        * `scratch_post34_content.txt` & SQLite DB (`wp_posts` ID: 34 in `wp-content/database/.ht.62f5de8078b97298c270eb40ea784071/.ht.sqlite`).

3. **Single Spartan Crest Logo Only**:
   * **NEVER** add a second logo or duplicate logo markup.
   * **NO artificial white box or card behind the logo**. The logo is the clean transparent crest (`./wp-content/uploads/peb-logo.png`) with a subtle drop shadow (`filter: drop-shadow(0 3px 10px rgba(0,0,0,0.25))`).
   * **Flush Top Placement at Rest**: The top edge of the crest is aligned flush with the top edge of the black header (`y = 0px`), hanging down across the top bar and navbar onto the hero gap.
   * **19.5px Clearance Gap**: `.peb-hero-body` has `margin-top: 18px !important;` to guarantee that the full shield and "BOUNCERS" banner are completely visible with a clean breathing gap and zero clipping.

4. **Zero-Icon Minimalist Top Header**:
   * Background: Deep Black (`#07090E`), height ~30px (`padding: 6px 0 !important; min-height: 28px !important;`).
   * **DO NOT** add phone icons, WhatsApp icons, Instagram camera icons, or blinking dots to the top header. Pure, minimalist white & slate typography only.
   * Right elements ("Operations: +92 316 5546622" and "@privateeyebouncer_") are grouped tightly on the right edge with a 16px gap (`gap: 16px !important; margin-left: auto !important;`).

5. **Sticky Unified Header & Shrinking Logo on Scroll**:
   * `.main-header` is the unified container holding both `.peb-header-top` and `.peb-mock-navbar` (`position: sticky !important; top: 0 !important; z-index: 1000 !important;`).
   * Ancestor containers have `overflow: visible` (`.boxed_wrapper`) and `overflow-x: clip` (`body`) so native viewport sticky behavior is uninhibited.
   * On scroll past 50px (via `.is-scrolled`), header compacts: top bar padding reduces to `3px 0`, navbar stays at 48px with a soft bottom shadow, and the Spartan crest smoothly shrinks to 46px and centers vertically (`top: 50%; transform: translateY(-50%)`).

6. **Sub-Pixel Vertical Alignment**:
   * The menu left edge (navbar pill / "HOME" container: `.peb-mock-navbar .peb-nav-pills-wrap`) and the exposed video viewport left edge (right edge of the hero editorial card: `.peb-hero-left-content`) MUST line up on the exact same vertical line (`48%` card width, `48%` navbar pill left margin).
   * Verified mathematically down to 0.015px difference.

7. **Zero-Black-Screen Celebrity Video Engine**:
   * Video cross-fade engine uses dual video elements (`#pebHeroVideoA` and `#pebHeroVideoB`) managed by `peb-video-system.js`.
   * Video labels MUST match the celebrity shown (e.g. Atif Aslam, Shamoon Ismail, Talha Anjum). Never mix up artist names.
   * Overlays are pure text lower-thirds without heavy background blocks obstructing the video.

8. **Authentic Imagery Only**:
   * Only use authentic PEB event squad photos from Islamabad/Pakistan (located in `./wp-content/uploads/real-photos/`).
   * **NO** generic Reddit, stock-photo watermarks, or AI-generated bouncer images.

---

## 3. Header & Navigation Specifications

### Top Header Bar (`.peb-header-top`)
* **Background**: `#07090E !important`
* **Border Bottom**: `2px solid #CE2327 !important`
* **Height**: `min-height: 36px; padding: 5px 16px;` desktop; collapses below `768px` to ONE compact row (~34px) showing `"24/7 RAPID DEPLOYMENT"` on left and tap-to-call `+92 316 5546622` on right.
* **Left Content**:
  * Status Text: `24/7 RAPID TACTICAL DEPLOYMENT` (Pure `#FFFFFF`, Plus Jakarta Sans `700`, `12px`, `letter-spacing: 0.08em`, uppercase, no pill border), starting after the crest logo (`padding-left: 96px` on `>= 768px`).
  * Vertical Divider (`>= 1024px`): `1px`, `rgba(255, 255, 255, 0.18)`
  * Region (`>= 1024px`): `Islamabad • Rawalpindi • Nationwide Pakistan` (`#AAB4C3`, `12px`, weight `500`).
* **Right Content (Flush Far-Right, `gap: 18px`)**:
  * Phone: `Operations: +92 316 5546622` (`Operations:` in `#AAB4C3`, number in `#FFFFFF` weight `700` `tabular-nums`, hover `#CE2327` with `1px` underline offset `3px`).
  * Instagram: `@privateeyebouncer_` (`#FFFFFF` weight `600`, hover `#CE2327` with `1px` underline offset `3px`).
  * Zero icons, zero blinking dots, all text `>= 12px` and `>= 4.5:1` contrast.

### Menu Navbar (`.peb-mock-navbar`)
* **Background**: `#FFFFFF !important`
* **Padding**: Symmetrical `padding: 6px 14px !important;`
* **Height**: `min-height: 48px;`
* **Nav Links**: `Home`, `Services`, `VIP Clients`, `Equipment`, `Contact`.
* **CTA Button**: Pill button `Hire Bouncers ↗` (`background: #C41E24; color: #FFF; border-radius: 100px; box-shadow: 6px 6px 14px rgba(206,35,39,0.30), -4px -4px 10px rgba(255,255,255,0.8);`).

### Logo Straddle Positioning (`.peb-straddle-brand`)
* **Rest State**: `position: absolute !important; left: 14px !important; top: -30.5px !important; z-index: 1050 !important;`
* **Image Rest**: `height: 90px !important; max-height: 94px !important; width: auto; object-fit: contain; filter: drop-shadow(0 3px 10px rgba(0,0,0,0.25));`
* **Scrolled State (`.main-header.is-scrolled`)**: `top: 50% !important; transform: translateY(-50%) !important;`
* **Image Scrolled**: `height: 46px !important; max-height: 48px !important;`
* **Stacking**: Renders strictly IN FRONT of `.main-header` and `.peb-header-top`.
* **Top Flush Alignment**: Top edge of crest is flush with top edge of black header (`y = 0px`).
* **Hero Clearance**: `.peb-hero-body { margin-top: 8px !important; }` provides a tight 9px clearance gap between navbar and video viewport with crest hanging cleanly in front.

---

## 4. Entire Home Page Neumorphic UI Design System (`.peb-neu`)

All surfaces on the home page follow a cohesive, tactile **Neumorphic Design System**:

```
+-----------------------------------------------------------------------------------+
| PEB HEADER TOP (Deep Black #07090E, 30px, Text only, No icons, z-index: 1)         |
+-----------------------------------------------------------------------------------+
| [LOGO]       PEB NAVBAR (White #FFFFFF, 6px V-Padding, Links + Hire Bouncers CTA) |
| (z: 1050)                                                                         |
+-----------------------------------------------------------------------------------+
| +------------------------------------+------------------------------------------+ |
| | TOP-LEFT EDITORIAL CARD (48% Width)| PANORAMIC CELEBRITY VIDEO VIEWPORT       | |
| | Surface #E8ECF4, Raised Shadow     | - Continuous Cross-Fade Dual-Video       | |
| | - Animated Rotating Headline:      | - Zero Black Screen Transitions          | |
| |   CLOSE PROTECTION (Navy Slate)    | - Minimalist Text Lower-Third Badge      | |
| |   VIP BOUNCERS (Red Shimmer)       |   (e.g., ATIF ASLAM, SHAMOON ISMAIL)     | |
| | - VIP Bouncer Squad Badge (Pressed)| - Sub-pixel vertical alignment with menu | |
| | - Authentic Squad Photo Slideshow  |   left edge at 48%                       | |
| | - Neumorphic CTAs (Raised/Pressed) |                                          | |
| +------------------------------------+------------------------------------------+ |
+-----------------------------------------------------------------------------------+
| STATS BAR: Soft #E8ECF4 surface, Raised Cards, Navy bold numbers, Slate labels    |
+-----------------------------------------------------------------------------------+
| MISSION: Soft surface, Pressed Inset Mission Card with Crimson accent, Raised Pillars |
+-----------------------------------------------------------------------------------+
| 5 CORE PILLARS: Soft surface, Raised Services Cards, Pressed Icon Wells           |
+-----------------------------------------------------------------------------------+
| EQUIPMENT: Soft surface, Raised Gear Cards, Pressed Tags & Spec Badges            |
+-----------------------------------------------------------------------------------+
| ACTION VIDEOS: Soft surface, Raised Video Cards, Dark contrast video viewports    |
+-----------------------------------------------------------------------------------+
| CELEBRITY & SPORTS: Soft surface, Raised VIP Badges (100px radius), Raised Escorts|
+-----------------------------------------------------------------------------------+
| PORTFOLIO: Soft surface, Raised Client Cards                                      |
+-----------------------------------------------------------------------------------+
| CTA BANNER: Soft surface, Raised 28px Container, Crimson Pill CTAs                |
+-----------------------------------------------------------------------------------+
| FOOTER: Luxury Deep Black #07090E, Compact Tactical Height, White/Slate Typography|
+-----------------------------------------------------------------------------------+
```

### Neumorphic Design Tokens (Home Page: `.peb-neu`)      
```css
.peb-neu {
    --neu-bg:        #E8ECF4;   /* soft cool grey-lavender base surface */
    --neu-light:     #FFFFFF;   /* highlight shadow */
    --neu-dark:      #C5CCDA;   /* dark shadow */
    --neu-raised:    8px 8px 18px var(--neu-dark), -8px -8px 18px var(--neu-light);
    --neu-raised-sm: 4px 4px 10px var(--neu-dark), -4px -4px 10px var(--neu-light);
    --neu-pressed:   inset 5px 5px 10px var(--neu-dark), inset -5px -5px 10px var(--neu-light);
    --neu-radius:    20px;
    --peb-red:       #CE2327;
    --peb-navy:      #0F172A;
    --peb-slate:     #64748B;
}
```

* **Surface Rules**:
  * Sections between hero and footer (`.sec-pad.bg-dark-1`, `.sec-pad.bg-dark-2`, `.peb-stats-bar`, `.peb-cta-banner`) use `background: var(--neu-bg) !important;`.
  * Cards / Tiles: Raised `box-shadow: var(--neu-raised); border-radius: 20px; border: none !important;`.
  * Wells / Badges: Pressed `box-shadow: var(--neu-pressed); border: none !important;`.
  * Headings: `#0F172A` (Navy Slate, 13.5:1 AAA contrast).
  * Body & Secondary Text: `#334155` / `#64748B` (4.7:1 AA contrast).
  * CTA Buttons: Crimson `#C41E24` pill with red-tinted raised shadow `box-shadow: 6px 6px 14px rgba(206,35,39,0.30), -4px -4px 10px rgba(255,255,255,0.8);`, `:active` pressed.
  * Active Nav State: Pressed inset pill on `--neu-bg` with `#CE2327` crimson text.
  * Footer: Retains theme luxury Deep Black (`#07090E`), compact tactical height (`padding-top: 42px; padding-bottom: 20px;`), `#FFFFFF` headers, `#94A3B8` links, `#11151F` circular social pills with hover red, and transparent logo without white box.

* **Single-Row Layout Standards**:
  * **Stats Bar**: All 4 stat boxes (`150+ Events`, `50+ Celebrities`, `500+ Bouncers`, `100% Incident-Free`) are strictly arranged in ONE single horizontal row across desktop (`flex: 1 1 0; gap: 16px; margin: 0;`).
  * **Section 3 Pillars**: All 4 Pillar Cards (`01 Professionalism`, `02 Integrity`, `03 Vigilance`, `04 Tactical Tech`) are arranged in ONE single horizontal row (`col-lg-3 col-md-6 col-sm-6 mb-3`) directly below the Agency Overview and Inset Mission Card.

* **Section 6 Compact Operational Video Showcase (Authentic Instagram Reels)**:
  * Curated 2-row grid of 8 prime authentic reels (Atif Aslam, Talha Anjum, Shamoon Ismail, Hasan Raheem, Mustafa Zahid, Sajjad Ali, Goher Mumtaz, PUBG Mobile Championship).
  * Reduced vertical space by >50%: thumbnail height strictly `165px` (`padding-top: 0 !important; overflow: hidden;`), info padding `10px 14px 12px`, section vertical padding `38px 0 30px`.
  * Soft Neumorphic surface (`#E8ECF4`), raised cards (`box-shadow: var(--neu-raised); border-radius: 18px;`), Navy Slate `#0F172A` titles, Slate `#64748B` descriptions, and crimson `#CE2327` play buttons.
  * Direct video playback via `#pebVideoModal` playing full HD reels with audio and zero dummy clips.

* **Inner Pages Architecture & Compact Header Banners**:
  * **Static & Local Compatibility**: All inner pages (`services`, `portfolio-vip-clients`, `security-equipment`, `contact-us`, `about-us`) exist in dual structure: subfolders (`services/index.html`) and root files (`services.html`) with relative paths (`./` and `../`), ensuring flawless navigation on `file:///` and across any WordPress or static hosting.
  * **Unified Sticky Header**: All inner pages share the identical `.main-header` (Spartan crest flush at y=0, shrinking to 46px on scroll, text-only top header, dynamic active nav pill, and `Hire Bouncers ↗` CTA).
  * **Compact Tactical Page Title Banner**: Height ~180px (`padding: 38px 0 !important; min-height: 140px !important; background: #07090E !important; border-bottom: 2px solid #C41E24 !important;`), bold white `'Outfit'` H1, Plus Jakarta Sans slate subtitle, and breadcrumb trail.
  * **Inner Content Surface**: Soft Neumorphic surface (`var(--neu-bg)`) with raised cards (`var(--neu-raised)`), dark Navy headings (`#0F172A`), and dark body text (`#334155`).

* **SEO Standards**:
  * **Single H1 Rule**: Exactly ONE `<h1>` per page, anchored on the hero rotating services group (`<h1 class="peb-title-brand-group peb-title-rotator" id="pebHeroTitleRotator">`).
  * **Meta Description & Keywords**: Fully configured in `<head>` for Islamabad, Rawalpindi, and Nationwide Pakistan close protection searches.
  * **Image Semantics**: All `<img>` tags MUST have non-empty, descriptive `alt` attributes.

---

## 5. Directory Structure & Key Files

```
Private Eye Bouncers/
├── AGENTS.md                                   <-- This master rules document
├── index.html                                  <-- Master standalone static site (Ctrl+S test file)
├── wp-content/
│   ├── database/
│   │   └── .ht.../.ht.sqlite                   <-- Local SQLite WordPress database
│   ├── themes/insighteye/
│   │   ├── style.css                           <-- Theme stylesheet
│   │   ├── functions.php                       <-- Enqueues styles & scripts with version bumps (currently '7.2')
│   │   ├── header.php                          <-- WP Header wrapper
│   │   ├── templates/header/
│   │   │   └── default-header.php              <-- PHP Header top bar & navigation template
│   │   └── assets/
│   │       ├── css/
│   │       │   └── custom.css                  <-- Master custom styling (Hero, Navbar, Badges, Neumorphic)
│   │       └── js/
│   │           └── peb-video-system.js         <-- Dual-video seamless looping engine
│   └── uploads/
│       ├── peb-logo.png                        <-- Official transparent Spartan Crest logo
│       ├── real-photos/                        <-- Authentic squad photographs
│       └── videos/                             <-- Celebrity close protection clips
└── scratch_post34_content.txt                  <-- Raw Elementor/WordPress post 34 content backup
```

---

## 6. Verification & Quality Assurance Protocol

Before reporting any task complete, agents **MUST**:
1. Run Playwright verification (`python verify_final_phase2.py` with Microsoft Edge headless) on `index.html`.
2. Inspect screenshots to verify:
   * Header top is deep black (`#07090E`) with white text, ~30px height, 16px right grouping, and **NO icons**.
   * Menu has 6px symmetrical vertical padding.
   * Logo is aligned flush with the top of the header (`y = 0`) with zero clipping and >=14px clearance above the hero card.
   * Menu left edge (pill) and exposed video viewport left edge line up on the exact same vertical line (sub-pixel alignment).
   * Sticky header stays pinned at top on scroll with logo shrinking smoothly to 46px.
   * All sections below hero use soft `#E8ECF4` neumorphic surfaces with raised cards and dark typography.
   * All asset paths remain relative (`./wp-content/...`).

---

## 7. Anti-Slop Standard (Sitewide Editorial, Responsive & Visual Discipline)

All pages under `.peb-neu` (home and inner pages, plus `404`, `single`, `archive`, `search`) must adhere to these rules so the site reads like an authentic Islamabad close-protection firm rather than a generic template:

* **Sitewide Responsive & Mobile-First System**: Base styles target `360px` with `min-width` breakpoints at `480px`, `768px`, `1024px`, and `1280px` (`< 900px` switches to the accessible `#pebMobileDrawer`; `< 768px` shows the `.peb-mobile-bottom-bar` with `Call Operations` + `Request a quote` and safe-area insets). Minimum body/input size `16px`, minimum label size `12px`, minimum tap target `44x44px`, hover transforms wrapped in `@media (hover: hover)`, and `0px` horizontal overflow (`scrollWidth === clientWidth`).
* **Radius Scale**: One consistent scale — cards, photo frames, and containers `12–16px` (`--neu-radius: 14px`), inner wells/inputs/badges `10–12px`, and `100px` pill **only** for primary CTAs. Never use `24–32px` bubbly corners or mix radii inside one component.
* **Allowed Gradients & Zero Glow**: Solid brand colors only (`#FFFFFF`, `#07090E`, `#CE2327`/`#C41E24`, `#0F172A`, slate). The single allowed gradient accent is the metallic shimmer on `"VIP BOUNCERS"`. No solid black content sections outside the top header bar, hero video frame, and footer. No purple/indigo gradients, no glowing halos, no neon borders, no `backdrop-filter` glassmorphism (except lightbox backdrop), and no floating/blinking decorative dots.
* **Card-Grid Limit**: At most **one** section on the home page may use a card grid (Operational Footage reels). Other sections must use editorial layouts: full-width numbered ledger rows with thin dividers, photo/text split blocks, border-top column indexes, or typographic lists. Keep raised/pressed neumorphic shadows limited to the hero card, slideshow frame, buttons, form inputs, and active states.
* **Banned Copy Phrases**: Never use generic filler (`"elite"`, `"premier"`, `"unparalleled"`, `"cutting-edge"`, `"world-class"`, `"seamless"`, `"next-level"`, `"revolutionize"`, `"tailored solutions"`, `"peace of mind"`, `"your trusted partner"`, `"above and beyond"`, `"second to none"`, `"bespoke"`, `"top-notch"`, `"state-of-the-art"`). Write plain, specific operational sentences without em-dash rhythms, adjective triplets, rhetorical question headings, or exclamation marks.
* **No-Invented-Facts Rule & Placeholder Process**: Never invent event counts, guard counts, years in business, percentages, height benchmarks, client quotes, licenses, or unverified venue/brand claims. Any metric or claim not confirmed in the repo or by the owner must be hidden on the page and logged in `./PLACEHOLDERS.md` for owner confirmation.
* **Motion Limits**: Keep only the hero cross-fade video, headline/tagline rotation, slideshow crossfade, and simple `0.2s` hover/press transitions. No scroll-reveal animations, bouncing/pulsing loops, Ken Burns zoom, or counter animations. Always respect `prefers-reduced-motion`.
* **Minimal Color (Phase 4)**: Red (`#CE2327` / `#C41E24`) is allowed ONLY for primary CTA button backgrounds, the crest logo, the `2px` bottom line on `.peb-header-top`, and the short `3px` accent bar under the hero headline. No red text, no red shimmer, and no red glows anywhere; headings, links, active nav underlines (`2px` desktop / `3px` drawer left bar), and badges use `#0F172A` / `#64748B`.
* **Mobile Header (`< 900px`)**: Fixed `96px` + `safe-area-inset-top` (`32px` top bar + `64px` navbar) with `padding-top` and `scroll-padding-top` reserved so there is zero scroll shift. Logo stays `54px` inside the navbar row on scroll (no shrinking below `900px`).
* **Sitewide Contact Block & Team Page**: Every page includes the shared `.peb-contact-block` (`Contact Operations` + WhatsApp-prefill form) immediately before `<footer>`. `team.html` / `team/index.html` (WP post ID `42`, nav item `Team`) uses circular avatars in Leadership, Supervisors, and Bouncers Team groups; do not deploy `team.html` live until placeholder entries in `./PLACEHOLDERS.md` are replaced with real names, photos, and consent.
* **Plain Writing**: Use short sentences (`8–16` words), grade 6–8 reading level, plain words (`"guards"`, `"we protect"`), and zero marketing filler.
