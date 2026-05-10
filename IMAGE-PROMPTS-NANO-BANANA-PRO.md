# Image Generation Prompts — Nano Banana Pro
## Clinic Growth Department · Strategic Image Brief
**Owner:** Abderahmane Sabil
**Generation tool:** Nano Banana Pro (Gemini 3 Pro Image) via [Gemini app](https://gemini.google.com) or [Google AI Studio](https://aistudio.google.com)
**Date:** 2026-05-10

---

## ✋ How to use this file

For each image below:

1. Open Gemini → New chat → ensure **Nano Banana Pro / Image generation** mode is active
2. **Copy the full prompt** (including style anchors) → paste
3. **Generate 4 variants** (default behavior)
4. Pick the best 1-2 → download
5. Save to `cgd-web/public/images/` using the suggested filename
6. Tell me when ready → I update site code to use the new image

⚠ **Critical:** Always paste the **full prompt + style anchors** — don't paraphrase. Nano Banana Pro responds to specific compositional language. Vague prompts → generic outputs.

---

## 🎨 Brand Style Bible (apply to every prompt)

All 10 images must feel like ONE coherent visual system. The Style Bible is the consistency layer.

**Palette (memorize these hex codes):**
- Deep navy: `#0a1f2e`
- Editorial gold: `#b8935a`
- Cream: `#f8f6f0`
- Warm beige: `#ede5d3`
- Slate accent: `#6a7785`

**Mood references (cite by name in prompts where useful):**
- *Cabana Magazine* — for object compositions
- *T: The New York Times Style Magazine* — for editorial restraint
- *Vogue Arabia* — for Khaleeji cultural elegance
- *Apartamento* — for lived-in luxury aesthetic
- *Wallpaper\** — for minimal architectural clarity

**Photographic style:**
- Phase One medium format aesthetic — sharp, rich tonal range, soft shadows
- Lighting: directional warm window light, "golden hour Riyadh quality"
- Color grading: muted warm, never saturated, slight desaturation in shadows

**Material vocabulary (ONLY use these — never plastic, never digital-cliché):**
- Polished marble (Carrara, Calacatta, or Travertine)
- Brushed brass
- Aged leather (cognac brown or oxblood)
- Linen (natural, cream)
- Walnut wood (dark, oiled)
- Hand-thrown ceramic
- Smoked glass

**Composition rules:**
- Generous negative space — never crowded
- Rule-of-thirds offset — never centered (except OG image)
- One hero element + 2-3 supporting objects max

**Cultural cues (use sparingly, never stereotypically):**
- ✅ Cardamom in tea, dates on ceramic plate, palm leaf silhouettes through window, Arabic calligraphy as decorative texture
- ❌ Camels, deserts, falcons, mosques, traditional dress, "Arabian Nights" aesthetic

**What to ABSOLUTELY AVOID across all prompts:**
- ❌ Stock photo feel
- ❌ Patient faces / before-after framings (SFDA compliance)
- ❌ Doctor portraits (we don't manufacture credentials)
- ❌ Generic gradient backgrounds
- ❌ Canva-template aesthetic
- ❌ "Doctor with stethoscope" cliché
- ❌ Corporate handshake imagery
- ❌ Watermarks, text overlays (we add text in code)

---

## 📦 Master Prompt Anchor (paste at end of every generation)

Add this **at the bottom of every prompt** to enforce brand consistency:

```
STYLE ANCHORS: Phase One medium-format photography aesthetic. 
Vogue Arabia × Cabana Magazine editorial mood. Premium materials 
only (marble, brushed brass, walnut, linen, aged leather). 
Color palette: deep navy #0a1f2e, editorial gold #b8935a, 
cream #f8f6f0, warm beige #ede5d3. Soft directional Riyadh 
golden-hour light. Generous negative space. Muted warm color 
grading, slight shadow desaturation. NO people. NO text. 
NO patient imagery. NO stock-photo cliches. NO digital gradients. 
Museum-quality lighting. Rule-of-thirds offset composition. 
Subtle paper grain / film texture.
```

I'll abbreviate this as `[STYLE_ANCHORS]` in each prompt below.

---

# 🖼️ The 10 Strategic Images

## Image 01 — Homepage Hero Background ⭐⭐⭐⭐⭐

**Where it goes:** Replaces current `assets/hero-clinic.jpg`. First thing every visitor (and Manea El Manea) sees.

**Strategic value:** Sets entire brand tone in 0.3 seconds. Most important image.

**File name:** `hero-cgd-1.jpg`

**Aspect ratio:** **21:9** (cinematic widescreen) — generate at 2400 × 1029 px

**Prompt (paste full block):**

```
A close-up architectural still life: a polished Calacatta marble 
surface dominating the bottom two-thirds of the frame, with 
visible gold-leaf inlay tracing subtle geometric lines through 
the natural veining. Resting on the marble, slightly off-center 
to the right: a single brushed brass key (long, modern, minimalist 
design — like a hotel suite key from a Roman luxury hotel) and 
beneath it a single sheet of cream-colored handmade paper with 
a faint embossed seal in the corner. Top third of frame: soft 
shadow gradient transitioning to deep navy, allowing for white 
text overlay. Soft directional Riyadh late-afternoon light entering 
from upper right, casting elongated shadow of the key. Atmosphere: 
private members club meeting an aesthetic clinic anteroom — quiet, 
considered, premium without ostentation.

[STYLE_ANCHORS]
```

**Why hadi hero kheddam:**
- Marble + brass + handmade paper = signals "institution, not vendor"
- Key symbolism = subtle "access / invitation" frame (matches our cohort positioning)
- Top-third dark gradient = ensures headline text remains legible
- NO clinic clichés = differentiates from every competitor instantly

---

## Image 02 — About Page Hero ⭐⭐⭐⭐

**Where it goes:** New visual element for `app/[locale]/about/page.tsx` hero section

**Strategic value:** Reinforces "operator at work" positioning when Manea reads founder section

**File name:** `about-operator.jpg`

**Aspect ratio:** **3:2** — generate at 1800 × 1200 px

**Prompt:**

```
A premium minimal workspace, photographed at eye level from a 
40-degree angle. A solid dark walnut desk surface (oiled, with 
subtle wood grain). On the desk, arranged with editorial discipline: 
(1) a slim 16-inch laptop, lid half-open, screen glow showing 
abstract dashboard lines in editorial gold against dark navy 
background — no recognizable software, just suggestion of data, 
(2) a leather notebook bound in oxblood leather, slightly worn, 
closed with a single brass clasp, (3) a Caran d'Ache 849 fountain 
pen in brushed brass finish resting diagonally, (4) a small 
hand-thrown ceramic cup of cardamom-tinted coffee, steam rising 
faintly, (5) a small folded napkin with a single date fruit. 
Background: out-of-focus floor-to-ceiling window with soft 
Riyadh morning light, palm leaf silhouettes barely visible. 
Composition leaves upper-right negative space for text overlay. 
Atmosphere: pre-meeting moment in a private office, 7:30 AM, 
the city still quiet.

[STYLE_ANCHORS]
```

**Why hadi:** Communicates "operator-led, intelligence-grade" without saying it. Manea will register the cardamom/dates as cultural respect, not stereotype.

---

## Image 03 — AI Orchestration / Inside Systems Visual ⭐⭐⭐⭐

**Where it goes:** Section divider between "Inside Systems" accordion and Why section on homepage

**Strategic value:** Visualizes "the orchestration layer" Manea has never seen visualized before

**File name:** `orchestration-layer.jpg`

**Aspect ratio:** **21:9** cinematic strip — 2400 × 1029 px

**Prompt:**

```
An abstract architectural drawing photographed as a museum artifact: 
a large sheet of cream-colored handmade paper, lit by soft directional 
light, showing intricate technical schematic lines drawn in editorial 
gold ink. The schematic resembles a fusion of (a) an 18th-century 
architect's blueprint and (b) a modern data flow diagram. Visible 
elements: precise gold geometric lines connecting numbered nodes 
(roman numerals I through VIII subtly marked), faint orbital arcs, 
small annotation marks in fine handwriting. NO recognizable letters 
or words — just the IMPRESSION of dense, intelligent annotation. 
Faint coffee ring stain on lower right corner (only 30% visible at 
edge). Single brushed brass ruler resting horizontally across upper 
quarter of paper. Surface beneath the paper: deep navy linen tablecloth, 
slight texture visible at edges. Atmosphere: a thinker's working 
document, captured at the moment of completion.

[STYLE_ANCHORS]
```

**Why hadi:** Manea will linger on this image. Looks like a CIA briefing × architect's plan. Signals "intelligence-grade thinking we'll bring to your clinic."

---

## Image 04 — Service 01 · Search Growth Accent ⭐⭐⭐

**Where it goes:** Service section card 01 background (currently no image, just SVG icon)

**Strategic value:** Elevates basic service grid to editorial moodboard

**File name:** `service-search.jpg`

**Aspect ratio:** **1:1** square — 1200 × 1200 px

**Prompt:**

```
A premium minimal still life: a brushed brass magnifying glass 
(with intricate handle detail) resting on a textured cream linen 
surface. Through the lens of the magnifying glass, just barely 
visible, the suggestion of abstract Arabic calligraphic strokes 
(purely decorative, not legible words) in subtle gold ink. The 
magnifying glass casts a soft elongated shadow to the left. 
Upper right of frame: a small pressed dried palm leaf, dark green 
fading to gold at edges. Lower left: a folded corner of a vellum 
envelope with a wax seal in deep navy, the seal showing only 
abstract geometric impression. Composition: rule-of-thirds, 
magnifying glass anchoring center-right, generous negative space 
upper left for potential icon overlay. Atmosphere: a private 
archive, late afternoon discovery moment.

[STYLE_ANCHORS]
```

---

## Image 05 — Service 02 · Digital Trust Accent ⭐⭐⭐

**Where it goes:** Service section card 02 background

**File name:** `service-trust.jpg`

**Aspect ratio:** **1:1** square — 1200 × 1200 px

**Prompt:**

```
Architectural close-up detail: the base of a single fluted Corinthian 
column carved from cream Calacatta marble, where it meets a polished 
travertine floor. Visible in the marble veining: a subtle gold-leaf 
inlay tracing a geometric pattern (inspired by Islamic geometric 
tessellation but abstracted, never literal). Lighting: soft museum-quality 
directional light from upper left, creating gentle shadow falloff to 
the right. Background: deeply out-of-focus warm beige wall, suggestion 
of more architecture in soft bokeh. Atmosphere: a private library or 
embassy reception, captured mid-morning, the kind of space that 
communicates institutional permanence without exhibition.

[STYLE_ANCHORS]
```

---

## Image 06 — Service 03 · Booking Conversion Accent ⭐⭐⭐

**Where it goes:** Service section card 03 background

**File name:** `service-booking.jpg`

**Aspect ratio:** **1:1** square — 1200 × 1200 px

**Prompt:**

```
Premium editorial flat-lay, photographed from directly overhead: 
a thin charcoal-grey tablet (iPad Pro aesthetic, no logos visible) 
resting on a dark navy aged-leather portfolio cover. The tablet 
screen shows an abstract messaging interface — three speech bubbles 
in cream and gold, no readable text, just compositional suggestion 
of dialogue. Beside the tablet: (1) a single brushed brass fountain 
pen, uncapped, lying diagonally, (2) a small ceramic espresso cup, 
empty, on a saucer with a single date pit beside it, (3) a folded 
cream napkin with embroidered gold edge. Lighting: soft directional 
from above-right, casting gentle shadows. Composition: leaves upper 
left clear for icon overlay. Atmosphere: an executive's morning 
moment between meetings.

[STYLE_ANCHORS]
```

---

## Image 07 — Case Study Cover / Transformation Visual ⭐⭐⭐

**Where it goes:** Case studies page hero, OR can replace the mock UI diptych on homepage Proof section

**Strategic value:** Replaces the cheap "old vs new" mock UI with elegant editorial symbolism

**File name:** `case-transformation.jpg`

**Aspect ratio:** **16:9** — 1920 × 1080 px

**Prompt:**

```
A diptych composition within one frame, divided by a clean vertical 
line at center: LEFT SIDE — a piece of aged, slightly yellowed paper 
(visibly old, 1980s-era texture), torn at the right edge revealing 
what's beneath. The paper shows faint suggestions of old typography 
in pale grey, completely illegible, suggesting "outdated documentation." 
RIGHT SIDE — beneath the tear, revealed: a polished brushed brass 
surface engraved with a single minimal geometric mark in editorial 
gold (abstract, not a logo). The brass surface catches soft directional 
light. The transition between the two halves is not jarring — both 
sit on the same cream linen base. Atmosphere: a careful unveiling, 
captured at the precise moment of revealing what was always beneath 
the surface. Editorial fashion-photography composition.

[STYLE_ANCHORS]
```

**Why hadi:** Tells the entire transformation story without using literal "before/after" — which would violate SFDA compliance if applied to clinic imagery anyway.

---

## Image 08 — Methodology · 4-Step Visual ⭐⭐⭐

**Where it goes:** Methodology section on About page and Homepage

**File name:** `methodology-4steps.jpg`

**Aspect ratio:** **16:9** — 1920 × 1080 px

**Prompt:**

```
A precision editorial flat-lay arranging four objects in a single 
horizontal row across a cream linen tablecloth surface, each spaced 
with mathematical generosity. From left to right: (I) a brushed brass 
magnifying glass with intricate handle detail (representing AUDIT), 
(II) a folded architectural drawing tied with cream silk ribbon, 
with a brass nibbed fountain pen resting across it (representing 
STRATEGY), (III) a precision Swiss watchmaker's screwdriver set 
nested in dark walnut wood (representing BUILD), (IV) a small 
antique brass barometer with subtle dial markings, glass face 
catching light (representing OPTIMIZE). Each object has a tiny 
roman numeral (I, II, III, IV) etched in faint gold on the surface 
beside it. Lighting: soft directional from upper left, museum-quality. 
Atmosphere: an artisan's workshop, captured during the methodical 
preparation phase, every tool considered and placed.

[STYLE_ANCHORS]
```

---

## Image 09 — Open Graph / Social Share Image ⭐⭐⭐⭐

**Where it goes:** `app/layout.tsx` OG metadata. When ANYONE shares your site link (WhatsApp, LinkedIn, Twitter, iMessage), this is what shows up.

**Strategic value:** When you DM Manea your site link, this preview image is his first impression — BEFORE he clicks.

**File name:** `og-cgd-share.jpg`

**Aspect ratio:** **1200 × 630 px exact** (Open Graph standard — DO NOT vary this size)

**Prompt:**

```
A centered, masthead-style composition: the words "Clinic Growth 
Department" rendered as if embossed in editorial gold leaf on a 
deep navy linen-textured background. Subtle paper grain texture 
overlay. The typography style: serif, elegant, restrained — 
similar to The New York Times Style Magazine masthead. Beneath 
the wordmark, in much smaller scale: a single horizontal gold rule, 
and below it three small wordmarks in cream: "Search · Trust · 
Booking." Generous negative space all around. Atmosphere: a premium 
publication cover, restrained and confident, no flourishes.

NOTE: Generate the typography as part of the image — Nano Banana 
Pro should handle text in this case.

[STYLE_ANCHORS]
```

**Critical:** This is the ONE prompt where we WANT text in the image. Nano Banana Pro's typography rendering is excellent in 2026.

---

## Image 10 — Founder Card Placeholder (until your real photo) ⭐⭐⭐

**Where it goes:** About page founder section card — placeholder until you upload real photo of yourself

**Strategic value:** Anonymous founder kills trust. AI-faked face = compliance + ethics issue. Solution: elegant abstract silhouette placeholder.

**File name:** `founder-silhouette.jpg`

**Aspect ratio:** **3:4 portrait** — 900 × 1200 px

**Prompt:**

```
A profile silhouette study: a figure photographed from behind, 
standing at a floor-to-ceiling window, looking out. The figure 
wears a perfectly tailored deep navy blazer (visible fabric texture, 
high-end wool), no other identifying details — no face visible, 
hair barely visible, neutral hairstyle. Through the window beyond 
the figure: the Riyadh skyline at golden hour, soft and slightly 
out-of-focus, distant low-rise modern architecture, hint of palm 
silhouettes far below. Inside the room around the figure: minimal, 
suggested by soft shadow only — perhaps the edge of a walnut desk 
in the foreground at lower right. Lighting: backlit by the window, 
creating a clean silhouette. Composition: the figure occupies the 
center-left third, the window expanse fills the rest. Atmosphere: 
a private moment of decision, a founder before a meeting, mid-morning.

NOTE: NO face. NO recognizable features. The figure is purely 
compositional — a placeholder for an actual founder photo.

[STYLE_ANCHORS]
```

⚠️ **Replace this with your real photo as soon as possible.** This placeholder is the SECOND-best option. Real founder photo = first-best.

---

# 🚀 Execution Order (do them in this sequence)

| Order | Image | Why first |
|---|---|---|
| 1 | **Image 09 — OG share image** | Because the moment you send Manea any link, this is his first impression. Highest leverage. |
| 2 | **Image 01 — Hero background** | Second visual after OG. Sets entire homepage tone. |
| 3 | **Image 02 — About operator workspace** | Manea WILL visit About page after homepage. This is the founder card visual. |
| 4 | **Image 10 — Founder silhouette** | Placeholder until you upload your real photo. |
| 5 | **Image 03 — Orchestration layer** | The "wow" mid-page visual that makes Manea linger. |
| 6 | **Image 07 — Transformation diptych** | Replaces the cheap mock UI on homepage Proof section. |
| 7 | **Image 08 — Methodology 4-step** | Reinforces depth on About page. |
| 8-10 | **Images 04, 05, 06 — Service accents** | Polish layer. Lower priority but completes the system. |

**Total Gemini Nano Banana Pro generations needed:** 10 prompts × 4 variants each = 40 generations.

At Gemini Advanced rate (free for 1 month per Google AI Pro trial): **$0 cost** if done within trial window.

At standard rate post-trial: ~$2-4 per high-quality image generation = ~$80-160 total. Cheaper than ANY stock photo subscription.

---

# 📁 File Organization

Save all generated images to:
```
cgd-web/public/images/
```

If folder doesn't exist, create it. Use the **exact filenames** I suggested — I'll wire them into the code after you confirm they're ready.

Recommended file format: **JPEG quality 85** for photographs (smaller file size, web-optimized). Use PNG only if image has transparent areas.

---

# 🔧 What I'll do AFTER you generate

Once you tell me images are in `cgd-web/public/images/`:

1. Update `app/[locale]/page.tsx` to reference hero image
2. Update `app/[locale]/about/page.tsx` to add operator workspace + founder silhouette
3. Update service section cards to use accent images as backgrounds
4. Add Methodology image to About page
5. Update OG metadata in `app/layout.tsx`
6. Replace mock UI diptych in Proof section with transformation image
7. Optimize image loading (Next.js Image component, blur placeholder, lazy loading)
8. Test on localhost → show you
9. Push only after you approve

**Total integration work: ~90 min coding after images ready.**

---

# ⚠️ Quality Filter Before Saving

For each generation, before saving, check:

- ✅ Brand palette matches (navy, gold, cream, beige)
- ✅ No people / faces (except silhouette image 10)
- ✅ No text (except OG image 09)
- ✅ Premium material vocabulary (marble, brass, leather, linen, walnut)
- ✅ Generous negative space
- ✅ Composition feels editorial, not stock
- ✅ No cultural stereotypes (camels, deserts, falcons)
- ✅ Soft directional lighting, not flat
- ❌ If image looks "AI-generated" (smooth, plasticky, dreamlike) → regenerate
- ❌ If anyone could mistake it for a Shutterstock result → regenerate

---

# 💎 Bonus: The "Wow Multiplier" Tip

After generating each image, run it through Nano Banana Pro AGAIN with this refinement prompt:

```
Refine this image: increase the natural film grain by 15%, deepen 
the shadow tones by 10%, add subtle vignette darkening at edges 
(very subtle, museum-print quality), enhance the warmth of the 
gold tones slightly. The goal is to push it from "AI-generated" 
toward "shot on Mamiya 7 medium format film, scanned by hand."
```

This second pass transforms 80% generations into 95% generations. Trust me on this.

---

# 📞 When images are ready

Just message me:

> *"Images ready f public/images/. Generated: [list which ones]."*

Ana ndor integration automatic. Local host kayban lik f 30 min ba3da.

---

**Khoya, hadi 10 prompts = full visual system dyal site dyalek. Editorial-grade, brand-coherent, compliance-safe, KSA-context. Nta tnejjem tbda b Image 09 (OG) + Image 01 (hero) — hadou jouj kollchi kay shofhom Manea f first 5 seconds.**

**Gemini app: https://gemini.google.com**
**Google AI Studio (alternative): https://aistudio.google.com**

Yallah, bda generation. Gol liya mli wjedt l first batch.
