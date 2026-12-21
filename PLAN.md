# PLAN.md — Sharda Boutique Residence website

> A one-page, image-centric website for **Sharda**, a boutique homestay in Bhubaneswar.
> Feel: quiet luxury, heritage Odisha, calm. Think "boutique hotel brochure", not "booking portal".

---

## 0. Ground rules for the agent

Read this section before every stage.

- **One stage per turn.** Don't run ahead.
- Plain **HTML + CSS + JavaScript**, no framework. Hosted on **GitHub Pages**.
- Libraries via CDN only: **Three.js**, **GSAP + ScrollTrigger**, **Lenis**.
- After each stage: open a **live preview** and check it at **375 px (phone)**, **768 px (tablet)** and **1440 px (desktop)**. Describe what is actually visible, not what was intended.
- **Images are the hero of every section.** Text stays short. 3D and animation support the photos; they never replace them.
- **Never invent content:** no fake reviews, prices, ratings, awards or amenities. Use clearly marked placeholders like `[[PHOTO: bedroom wide shot]]` or `[[TEXT: owner's welcome note]]`.
- The floor plan is **reference only**. Never display it on the site.

---

## 1. Brand system (from the logo)

### Colours

| Token | Use | Approx. value (sample exact values from the logo file) |
|---|---|---|
| `--cream` | Page background | `#F4EADB` |
| `--cream-deep` | Alternate section background, cards | `#EADCC6` |
| `--green` | Headings, primary text, buttons | `#1F3A2C` |
| `--gold` | Lines, ornaments, accents, hover states | `#B08D57` |
| `--gold-soft` | Thin dividers, subtle borders | `#CDB78F` |
| `--ink` | Body text | `#2B2B26` |

> Rule: cream dominates, green speaks, gold decorates. Gold is **never** used for body text (poor contrast).

**Interior accents (sampled from the architect's renders, used sparingly so the site and the rooms feel like one place):**

| Token | Use | Value (render colours lifted slightly for screen) |
|---|---|---|
| `--sage` | Soft panels, image-frame mats, hover tints | `#7E9A72` |
| `--terracotta` | **Arch shapes only**, echoing the peach arch niches painted in the bedroom | `#D2A170` |
| `--walnut` | Tiny details: thin rules, icons | `#7B4E33` |

> The logo's deep green stays the voice. Sage and terracotta are the rooms "showing through".

### Typography

| Role | Font (Google Fonts) | Style |
|---|---|---|
| Display / logo-style caps | **Cormorant Garamond** or **Cinzel** | Wide letter-spacing, like "S H A R D A" |
| Small caps labels | **Jost** | Uppercase, letter-spacing 0.3em, like "BOUTIQUE RESIDENCE" |
| Body | **Jost** or **Lato** | 16–18 px, generous line height |
| Odia | **Noto Serif Oriya** | For "ଶାରଦା" and any Odia phrases |

### Motifs to reuse everywhere

- **The arched window** from the logo, used as an **image mask**. Key photos sit inside arch-shaped frames.
- **The balcony grille filigree**, used as an SVG section divider and as a loader.
- **The thin gold line with a small ornament** (— ✦ —), used between headings and subheadings.
- **The leaf sprig**, a tiny accent that sways gently.

### Logo blending

The logo has a cream background. To blend it in:
1. **Best:** export a transparent PNG/SVG version of the logo.
2. **Fallback:** keep the cream version and use `mix-blend-mode: multiply` on a matching cream background, so the box edge disappears.

---

## 1b. The subtle French accent

> Odisha is the soul; France is the tailoring. A guest should feel "elegant" before they consciously think "French".
> **The rule: about 10% French. If you can name more than three French touches in one screen, remove one.**

### Already in the logo (lean on these first)

- **Wrought-iron balcony grille with a fleur-de-lis**: classic Parisian balcony
- **Tall arched window**: French door / Haussmann window

### Visual touches

| Touch | How it's used | Odisha twist |
|---|---|---|
| **Boiserie panels** (Parisian wall mouldings) | Thin gold rectangular frames with inset corners around photos and text blocks | — |
| **Toile de Jouy pattern** | Very faint, single-colour pattern on `--cream-deep` section backgrounds | Draw the toile scenes with **Odisha motifs**: the Konark wheel, temple spires, palm trees, a boat on the Mahanadi |
| **Ironwork** | Balcony grille as dividers, loader and footer border | — |
| **French-door reveal** | One signature transition: two arched doors open to reveal the Suite gallery | — |
| **Didone typography** | High-contrast serif for big headings (**Cormorant Garamond** works; **Playfair Display** is the bolder option) | — |
| **Scalloped edges** | Only on small elements: buttons, tags, the booking card | — |

### Language touches

French appears as **small labels above English headings**, never as the main text:

| Section | Small French label | English heading |
|---|---|---|
| Welcome | *Bienvenue* | Welcome to Sharda |
| The Suite | *La Suite* | Your home in Bhubaneswar |
| Drawing room | *Le Salon* | — |
| Bedroom | *La Chambre* | — |
| Bath | *La Salle de Bain* | — |
| Explore | *Les Environs* | Explore Bhubaneswar |
| Booking | *Réservez* | Stay with us |
| Footer | *À bientôt* | — |

Style: small italic serif in gold, with letter-spacing. Odia stays as the **cultural signature** (logo name, footer). **Never stack all three languages on one heading.**

### Avoid (instant kitsch)

- ❌ Eiffel Tower, berets, baguettes, accordion music, the French flag
- ❌ Full French paragraphs: guests must never need a translator
- ❌ Script "café" fonts
- ❌ Pink-and-gold "Paris boutique" colours that fight the green

---

## 2. Mascot: the Odissi dancer

### Design brief (for the illustrator or image generator)

- **Line-art style matching the logo:** deep green outlines, gold details, no heavy shading.
- **Authentic Odissi elements:** **tribhanga** pose (three bends), **tahia** headpiece (shola-pith crown), **silver filigree (tarakasi)** jewellery, **alta** on hands and feet, a pleated silk costume (Sambalpuri/Bomkai-inspired), and a correct **mudra** in each pose.
- **Respectful, graceful, never cartoonish or exaggerated.** Elegant, not "cute mascot".
- Delivered as **SVG** (preferred) or transparent PNGs, one per pose.

### Poses & where she appears

| Section | Pose | Behaviour |
|---|---|---|
| Hero | **Chauka** or **tribhanga**, still and serene | Line draws itself in on load |
| Welcome | **Namaskar** (welcome) | Fades in beside the welcome text |
| The Suite | **Pointing / presenting** mudra | Gestures toward the gallery |
| Explore Bhubaneswar | Dance pose facing the temples | Subtle parallax |
| Contact | **Namaskar** again (farewell) | Small, near the booking button |

**Animation:** gentle and minimal: line-drawing reveal, slight float, a pose swap on scroll. No bouncing or spinning.

> ⚠️ The agent should NOT try to draw her as code. Use supplied artwork; until then, use a placeholder silhouette labelled `[[MASCOT: pose name]]`.

---

## 3. Page structure

| # | Section | Image-centric content | Motion |
|---|---|---|---|
| 1 | **Hero** | Full-screen photo (exterior or best interior), logo blended on top | Logo fades in; gold line draws; mascot line-draw; slow Ken Burns zoom on the photo |
| 2 | **Welcome** | One large arch-framed photo + 2–3 lines of text | Arch mask "opens" upward on scroll |
| 3 | **The Suite** | Large photo gallery: drawing room, bedroom, bath | Horizontal scroll gallery on desktop; swipe on mobile |
| 4 | **Suite in 3D** *(optional, see section 4)* | Interactive cut-away model of the suite | Assembles itself as you scroll |
| 5 | **Comforts** | Small photos/icons: bathtub, study corner, pantry, wardrobe, phone, etc. | Staggered fade-up |
| 6 | **Explore Bhubaneswar** | Photo cards: nearby temples, markets, food, day trips (Puri, Konark) | Parallax depth |
| 7 | **Gallery** | Masonry grid of details: textures, decor, light, mornings | Images reveal through arch masks |
| 8 | **Guest words** | **Only real reviews**, with source (e.g. Airbnb) | Gentle crossfade |
| 9 | **Stay with us** | Booking button (Airbnb link / WhatsApp), map, address | Mascot namaskar, gold button glow |
| 10 | **Footer** | Logo, Odia name, contact, socials | — |

### Suite facts from the floor plan (for text and 3D only)

- **Drawing room** (8′1″ × 12′9″): two armchairs and a round table
- **Bedroom** (23′7″ × 12′9″): sofa, coffee table, queen bed on a rug, bedside telephone, wardrobe, TV unit, **study unit**, **pantry unit**
- **Toilet** (8′1″ × 8′8″): bathtub, WC; washbasin outside the toilet
- Multiple windows along one long wall, with separate entrances to the drawing room and bedroom

---

## 4. 3D elements

### ✅ DECISION: Two phases (rooms are still under construction)

| Phase | Images used | Site status |
|---|---|---|
| **1. Pre-opening** | The architect's 3D mockup renders | Labelled *"Design visualisation"*; framed as "opening soon" |
| **2. Open** | Real photos of the finished rooms | Labels removed; bookings live |

**Build rules so the swap is a file replacement, not a rebuild:**
- All room images are listed in **one file** (`content/rooms.json`): room name, image path, alt text, `type: "render" | "photo"`.
- Every animation reads from that file. **No image paths hard-coded** in HTML, CSS or JS.
- Phase 2 photos must use the **same aspect ratio** as the renders they replace (e.g. 3:2 landscape), or the layout will jump.
- Keep a `/renders` and a `/photos` folder; switching phases = updating `rooms.json`.
- Anything with `type: "render"` automatically shows a small *"Design visualisation"* tag.

**Shot list for the photographer:** record each architect render's camera angle (position, height, direction). Shooting the real rooms from the same angles makes the Phase 2 swap seamless and the 3D → photo match cut line up.

### Architect's renders (Phase 1 images): inventory

Source: STHIRA Studio drawing set (INT002, Rev 00, 18/08/2026). Six 3842×2161 (16:9) renders, extracted without title blocks into `/renders`:

| File | Room | View | Best use |
|---|---|---|---|
| `salon-a.webp` | Drawing room (*Le Salon*) | Through the double sage doors: armchairs, round table, jute rug | **Hero of the French-door reveal**, since the render already frames the room between two panelled doors |
| `salon-b.webp` | Drawing room | Angled, single door on the right | Gallery |
| `chambre-a.webp` | Bedroom (*La Chambre*) | Wide: green sofa, bed, striped wall, study corner | **Site hero / Welcome** (widest, most complete view) |
| `chambre-b.webp` | Bedroom | Front-on: sofa, bed, striped wall, peach arch niche | Suite gallery |
| `chambre-c.webp` | Bedroom | From the bed toward the TV and arches | Suite gallery |
| `chambre-d.webp` | Bedroom | TV wall with peach arch, pantry and study beyond | **Comforts** (pantry, study, TV) |

**Gaps:** no render of the toilet/bath, and no exterior. Use a tasteful placeholder for the bath (or skip it in Phase 1) and an exterior photo when available.

**Design echoes already in the rooms (use them):**
- **Painted peach arches** in the bedroom match the logo's arched window. Use the arch mask in `--terracotta` here.
- **Sage panelled doors** read as French doors. This makes the French-door reveal literal, not decorative.
- **Vertical green stripes running up the wall onto the ceiling** can become a subtle striped divider or scroll-progress bar.
- **Terrazzo floor, jute rugs, walnut window pelmets:** textures for close-up gallery crops.

**Rules:**
- The drawing set also contains elevations, electrical plans and the client's name. **Only the six renders go on the site**, never the drawings or title blocks.
- Credit in the footer: *"Interiors by STHIRA Studio"*, with permission confirmed.
- Every render carries `type: "render"` in `rooms.json` (so the "Design visualisation" tag shows).

### ✅ DECISION: Option A (suite dollhouse) is chosen.

### Room mockups → real photos (the "match cut")

- Build **one** detailed suite model, not separate models per room. Every room view is a camera inside the same model.
- From that model, render **still images of each room** (drawing room, bedroom, bath, study/pantry corner) at **the exact angles the real photos will be taken from**. These are placeholders in the galleries until real photos arrive.
- **Signature moment:** the dollhouse camera flies into a room → the 3D view **crossfades into the real photo** taken from the same angle. The model becomes reality.
- To make the crossfade line up: either (a) shoot the real photos to match the render angles (save a shot list with camera height, position and lens), or (b) shoot first, then match the Blender camera to each photo (e.g. with the fSpy add-on).
- **Accuracy rule:** furniture, colours and layout in the model must match the real rooms. Guests compare the website with reality, so a prettier-than-real model breaks trust.
- Every render placeholder is tagged `data-placeholder="render"` so it's easy to find and swap later.

### A. Suite dollhouse

- Built in **Blender via MCP** from the floor plan dimensions: low-poly, stylised, warm materials in the brand palette.
- A **cut-away "dollhouse" view** (no ceiling). On scroll: walls rise → furniture drops in → camera glides drawing room → bedroom → bath.
- Exported as `models/suite.glb`, Draco-compressed, **under 3 MB**.

> ⚠️ This *does* reveal the layout in 3D, just not as a technical drawing. If the floor plan is meant to stay private, skip this and use a **3D arched window / balcony grille** in the hero instead.

### B. Hero accent (safe alternative)

- The **arched window + balcony grille** from the logo as a 3D object, slowly rotating, tilting toward the cursor (desktop) or device tilt (mobile). Petals or leaves drift past.

### 3D rules

- On phones: lower pixel ratio, fewer effects, or a **static image fallback**.
- Pause rendering when the canvas is off-screen.
- Respect `prefers-reduced-motion`: show still images instead.

---

## 5. Build stages (one prompt each)

1. **Foundation:** folder structure, CSS tokens, fonts, Lenis + GSAP setup, empty sections with placeholders. Check all three screen sizes.
2. **Hero:** full-screen image, blended logo, gold line animation, mascot placeholder.
3. **Welcome + arch-mask reveal component** (reused later).
4. **The Suite gallery:** horizontal scroll on desktop, swipe on mobile.
5. **Comforts + Explore Bhubaneswar** sections.
6. **Gallery + Guest words + Stay with us + Footer.**
7. **3D:** either the suite dollhouse or the hero accent (built in Blender first).
8. **Mascot integration:** swap placeholders for real artwork, add pose animations.
9. **Performance & polish:** compress images (WebP/AVIF, lazy loading), Lighthouse check, mobile pass, reduced-motion pass.
10. **Deploy** to GitHub Pages; test on a real phone.

---

## 6. Assets needed from the owner

| Asset | Notes |
|---|---|
| **Photos** (most important) | 15–30 good photos: exterior, each room, bathroom, details, morning light. Landscape, high resolution |
| Logo | Transparent PNG or SVG if possible |
| Mascot artwork | Per section 2 |
| Text | Welcome note, house rules, check-in times, address |
| Booking link | Airbnb listing URL and/or WhatsApp number |
| Real reviews | With permission and source |
| Nearby places | The owner's own recommendations |
