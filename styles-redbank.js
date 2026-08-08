// Redbank III style — deep-space tech aesthetic, dark blue-black with blue/orange accents
// Matches the website: mistyminds.github.io/redbank-III
//
// Background: deep space blue-black #0a0e1a → #060912
// Accent: #5b9dff (blue) · #ffb454 (warm orange)
// Text: #e8ecf4 (primary) · #9aa4bd (dim) · #5a6478 (mute)
// Font: Noto Serif SC (titles) · Noto Sans SC (body) · JetBrains Mono (numbers)

const STYLE_NORMAL = `Create a presentation slide image. 3840×2160 pixels, 16:9 landscape format. HIGH RESOLUTION 4K.

BACKGROUND: Deep space blue-black (#0a0e1a) blending into darker blue-black (#060912) — a sophisticated dark gradient evoking deep space and premium tech. Subtle starfield or geometric texture at 5-8% opacity in muted blue. Modern, minimalist, contemporary tech aesthetic.

TYPOGRAPHY RULES:
- Slide titles: LARGE bold white-to-blue gradient (#e8ecf4 → #5b9dff), top-left or center-top
- Section headers: medium bold, warm orange (#ffb454) or blue (#5b9dff)
- Body text: clean light gray (#9aa4bd), left-aligned
- Large stat numbers: bold warm orange (#ffb454), very large, with subtle blue glow
- Card titles: blue (#5b9dff) or white (#e8ecf4)
- Default: ALL TEXT IN CHINESE for Chinese-led decks; English proper nouns/technical terms allowed. Do NOT mix unnecessarily.
- Do NOT repeat translations.

CRITICAL — NO PROMPT LEAK, NO PAGE NUMBERS, NO HEADERS/FOOTERS:
- NEVER render formatting instructions, hex codes, font sizes, or pixel dimensions on the slide
- ABSOLUTELY NO page numbers, slide numbers, or numbering anywhere on the slide
- NO header text, NO footer text, NO watermarks, NO breadcrumb labels, NO "PART X" tags
- NO extra decorative text that is not part of slide content

ILLUSTRATION STYLE:
Every slide MUST have a substantive illustration — NOT tiny icons.
- Tech elements: blue and orange glow (#5b9dff and #ffb454), connected by soft luminous data flow lines
- Deep-space elements: stars, galaxies, nebulae in deep blue and red tones
- Hardware elements: 3D-printed textures, camera lenses, telescope tubes in matte black with subtle highlights
- Illustrations should be LARGE, occupying 35-45% of the slide
- Think: premium tech keynote × deep-space documentary × quietly luminous hardware showcase

LAYOUT:
- Cards/boxes: dark blue-gray (#111728) backgrounds with thin blue (#5b9dff) or orange (#ffb454) borders, soft glow at low opacity
- Flow diagrams: rounded rectangles connected by blue (#5b9dff) arrows
- Large numbers: warm orange (#ffb454) with blue glow
- Bottom insight bars: blue-bordered cards holding the key takeaway
- Generous spacing, ≥0.5" margins
- NO logo watermarks, NO chart watermarks, NO corner decorations, NO bright stickers

Overall feeling: deep-space tech × open-source hardware × quietly luminous data visualization, in dark blue-black with blue/orange accents.`;

const STYLE_COVER = `Create a cover slide image. 3840×2160 pixels, 16:9 landscape format. HIGH RESOLUTION 4K.

BACKGROUND: Deep space — a vast red spiral galaxy or nebula, cinematic astrophotography, deep blue-black with red/crimson accents. Think Hubble/JWST imagery.

TYPOGRAPHY:
- Main title: MASSIVE bold white-to-blue gradient (#e8ecf4 → #5b9dff), centered, Chinese characters
- Subtitle: warm orange (#ffb454), below main title
- Tagline: smaller semi-transparent white (#9aa4bd), below subtitle
- Bottom text: small muted blue-gray (#5a6478)

CRITICAL — NO PROMPT LEAK, NO PAGE NUMBERS:
- NEVER render formatting instructions, hex codes, or style notes on the slide
- NO page numbers, NO watermarks, NO extra labels

Overall feeling: awe-inspiring deep space × premium tech × mysterious and forward-looking.`;

function getStyle(styleName) {
  return styleName === "cover" ? STYLE_COVER : STYLE_NORMAL;
}

module.exports = { getStyle };
