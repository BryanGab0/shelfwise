# Shelfwise Design

## Decision: Marquee

**Shelfwise uses direction 1, Marquee.** Its tokens and fonts are the global theme in `src/app/globals.css` and the home page at `/en` is built with it. Use the Marquee section below as the reference for every new page.

Three directions were explored, each built as a working home page and compared on phone and desktop in light and dark mode:

| Direction | One-line pitch | Status |
|---|---|---|
| 1. Marquee | Covers on a night-blue stage, lit like a cinema. | **Chosen** |
| 2. Zine | A loud, sticker-covered scrapbook made for sharing. | Not chosen |
| 3. Reading Room | A quiet room with real shelves, where you browse by mood. | Not chosen |

Marquee was chosen because it fits the cover-first principle best: the covers bring the color and the interface steps back. It also gives the product the clearest "Letterboxd for books" identity. The prototypes of all three directions are kept in the git history (commit `0cfeb03`, routes `/en/prototype/1`, `/2` and `/3`). Ideas from the other two can still be reused where they fit, for example Reading Room's mood picker on a discovery page or Zine's stickers on Year in Books share cards.

All three follow the same product principles from the [roadmap](ROADMAP.md): covers first, mobile-first, fast, discovery by feel, WCAG 2.1 AA. They differ in how loud the interface is, how it treats a book cover, and which part of the home page carries the identity.

---

## Current trends this draws on

- **Cover-first, media-app layouts.** Horizontal rails and full-bleed artwork, as in streaming and film-logging apps. Covers are the color; the interface steps back. (Direction 1)
- **Neo-brutalism, softened.** Thick outlines, hard offset shadows, saturated flat color and sticker shapes. It is popular with younger, social-first audiences because it screenshots well. (Direction 2)
- **Tactile, calm interfaces.** Physical metaphors such as paper, spines and shelves, a reading serif and muted natural color. A reaction against glossy, attention-farming feeds. (Direction 3)
- **Expressive variable type.** All three use variable Google Fonts with optical sizes or width axes, so headings can be dramatic without loading extra files.
- **OKLCH-friendly palettes with real dark modes.** Each dark theme is designed on its own, not produced by inverting the light one.

---

## 1. Marquee

**Status: chosen.** These are the global tokens.

**Mood:** cinematic, immersive, confident. Opening Shelfwise should feel like walking into a lit theater lobby where the posters are book covers. The interface is a dark velvet backdrop and covers get all the attention. This is the closest of the three to the "Letterboxd for books" positioning.

**Memorable element:** an oversized hero where a tilted wall of covers slides slowly behind the headline, followed by large horizontal rails (Trending, Top rated) that scroll by swipe on mobile.

### Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `background` | `#F3F4FA` cool paper | `#121534` night blue | Page |
| `card` | `#FFFFFF` | `#1B1F45` | Raised surfaces |
| `foreground` | `#141737` | `#ECEEFB` | Text |
| `muted-foreground` | `#5A5F84` | `#A3A8CF` | Secondary text |
| `primary` | `#2D3488` ink blue | `#F4C152` marquee gold | Buttons, links |
| `highlight` | `#A86F00` deep gold | `#F4C152` | Stars, gold icons, large gold text |
| `highlight-text` | `#8A5A00` dark gold | `#F4C152` | Small gold text (rating numbers) |
| `border` | `#DDE0EF` | `#2B3060` | Hairlines |

Dark mode is the flagship look. Light mode keeps the same ink blue and swaps the gold for a deeper shade.

**Gold contrast rule (light theme).** `highlight` (`#A86F00`) reaches about 3.9:1 on the page and 4.2:1 on cards. That meets the WCAG 2.1 AA minimum of 3:1 for stars, icons and large text (24 px, or 18.5 px bold), so use it there. Small gold text needs 4.5:1, so it uses `highlight-text` (`#8A5A00`, 5.4:1 on the page and 5.9:1 on cards). `StarRating` already applies `text-highlight-text` to its number. In the dark theme both tokens are the same gold, which passes everywhere.

### Typography

- **Display:** [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), 700–800, tight tracking (-0.03em), its width and optical axes used for poster-style headlines.
- **Body/UI:** [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans), 400–600.
- **Scale:** 14 / 16 / 20 / 28 / 44 / 72 px (about 1.5 ratio at large sizes). Hero headline is 44 px on mobile and 72 px on desktop.

### Book cards

- Cover only, 2:3, radius 6 px, with a subtle colored glow taken from the cover's own palette (on hover in dark mode).
- Title, author and a gold star average (1 decimal) sit below in small type, never on top of the cover.
- Trending cards add a large rank number cut out behind the cover, like a box-office chart. The rank is real information (order by 7-day activity), so the number is used there and only there.

### Spacing & layout

- 4 px base grid. Sections are separated by 64 px on mobile and 96 px on desktop.
- Full-bleed rails with a 16 px gutter on mobile and a 1200 px content column on desktop.
- Cover widths: 128 px on mobile rails, 168 px on desktop.

### Book page

- Route `/book/[slug]`. The hero shows the cover at 192 px on mobile and 256 px on desktop.
- A soft light in the cover's color sits behind the top of the page (`.cover-glow` in `globals.css`). It keeps the cover's hue with a fixed lightness per theme and capped chroma, so dark covers never turn into a gray smudge in light mode. When the cover background is close to gray, the accent color is used instead. The light is taller than the hero and fades out through a mask, so it never ends in a hard edge.

---

## 2. Zine

**Mood:** playful, social, loud. It is built for the reader who posts their shelves and wants their profile to look like their own. It feels like a photocopied fan zine covered in stickers, with chunky outlines, flat saturated color and things that look slightly hand-placed.

**Memorable element:** cover "stickers" scattered at slight angles across the hero, each with a round rating badge, plus a row of large mood buttons ("Pick a vibe") in different colors.

### Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `background` | `#EFEAFF` lavender | `#1E1932` aubergine | Page |
| `card` | `#FFFFFF` | `#2A2346` | Tiles |
| `foreground` | `#1C1830` ink | `#F5F1FF` | Text, outlines |
| `muted-foreground` | `#5B5476` | `#B8AFD6` | Secondary text |
| `primary` | `#5B3DF5` violet | `#A794FF` | Buttons, links |
| `highlight` | `#C6F36B` lime | `#C6F36B` | Rating badges, active state |
| `accent` | `#FF8DB8` bubblegum | `#FF8DB8` | Mood chips, stickers |
| `border` | `#1C1830` | `#F5F1FF` | 2 px outlines |

Outlines use the foreground color, so in dark mode they flip to light lines on aubergine, which keeps the cut-out sticker look.

### Typography

- **Display:** [Unbounded](https://fonts.google.com/specimen/Unbounded), 700–900, wide and rounded, used in short bursts.
- **Body/UI:** [DM Sans](https://fonts.google.com/specimen/DM+Sans), 400–700.
- **Scale:** 14 / 16 / 18 / 24 / 36 / 56 px. Headlines are kept short because Unbounded is very wide.

### Book cards

- Tile with a 2 px ink outline, radius 16 px and a hard 4 px offset shadow (no blur). It moves 2 px toward the shadow when pressed.
- Cover inside the tile with its own 2 px outline, and a round lime rating sticker overlapping the top-right corner.
- Up to two mood chips under the title, colored by mood.

### Spacing & layout

- 4 px base grid, but more compact than Marquee: 48 px between sections on mobile, 72 px on desktop.
- Content is grouped into big outlined panels with different background colors (genre panel, mood panel, CTA panel), not long rails.
- Two-column card grid on mobile, four to five columns on desktop.

---

## 3. Reading Room

**Mood:** quiet, literary, unhurried. It feels like a well-lit reading room: books standing on real shelves, generous margins and a serif you want to read. It does mood-based discovery calmly and makes it the heart of the home page.

**Memorable element:** the hero asks "What do you feel like reading?" and the mood selector below it fills the shelf in real time. Books are drawn as physical volumes with spine shading, standing on a shelf line.

### Palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `background` | `#F1F4EE` sage paper | `#172019` evening green | Page |
| `card` | `#FAFBF8` | `#1F2A22` | Panels |
| `foreground` | `#1D2A22` | `#E5EBE3` | Text |
| `muted-foreground` | `#56645A` | `#9DAA9F` | Secondary text |
| `primary` | `#2E5B45` forest | `#9CCBAE` sage light | Buttons, links |
| `highlight` | `#7A3B5C` plum | `#E3A6C3` | Stars, selected mood |
| `shelf` | `#C9B79C` oak | `#5A4A36` | Shelf line under covers |
| `border` | `#D8DED3` | `#2E3A31` | Hairlines |

Dark mode is meant for reading at night: low contrast between surfaces, no pure white, and the plum shifts to a soft pink to stay readable.

### Typography

- **Display and reading text:** [Newsreader](https://fonts.google.com/specimen/Newsreader), 400–600, with its optical size axis (display cut for headings, text cut for synopses and reviews). Line height 1.6 for serif body text.
- **UI:** [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk), 400–600, for buttons, chips and metadata.
- **Scale:** 14 / 16 / 19 / 24 / 34 / 52 px, a classical scale with a 1.4 ratio at large sizes.

### Book cards

- No card box. The cover is rendered as a physical book: a darker spine strip with a highlight on the left edge, soft drop shadow and radius 2–4 px on the right edge only.
- Covers stand on an oak shelf line. Title in serif and author in small sans below. The rating shows as plum stars with the average.
- Hover lifts the book slightly off the shelf (disabled for reduced motion).

### Spacing & layout

- 8 px base grid, the most generous of the three: 80 px between sections on mobile, 128 px on desktop.
- Narrow reading column (about 680 px) for text, wider shelves (1120 px) for books.
- Left-aligned text throughout. Moods are pill buttons with a small color dot, never full color blocks.

---

## Comparison

| | Marquee | Zine | Reading Room |
|---|---|---|---|
| Energy | Cinematic | Loud, playful | Calm |
| Best for | Cover browsing, logging | Social sharing, profiles | Mood discovery, reviews |
| Strongest theme | Dark | Light | Both |
| Risk | Can feel like a streaming clone | Can tire on dense pages (stats, settings) | Can feel too quiet for social features |

The directions can be mixed. For example, Reading Room's typography with Marquee's rails, or Zine's stickers kept only for Year in Books and share cards.

## How it is built

- `src/app/globals.css` holds the Marquee tokens as shadcn/ui CSS variables (`:root` for light, `.dark` for dark), plus `highlight` (stars and ratings) and `shelf`. Use the utilities (`bg-background`, `text-primary`, `text-highlight`, ...) instead of raw colors.
- Fonts are loaded in `src/app/[locale]/layout.tsx`: Instrument Sans is `font-sans` and Bricolage Grotesque is `font-display` (also `font-heading`).
- `data/books.ts` holds 20 mock books with fields that mirror Google Books (`industryIdentifiers`, `categories`, `pageCount`, `imageLinks`) plus Shelfwise fields (ratings, moods, pace, 7-day activity).
- Covers are placeholders drawn in the browser from each book's palette (`src/components/book-cover.tsx`), so the prototype works offline. `imageLinks.thumbnail` holds a placeholder URL where the real cover URL will go.
- The theme toggle switches the `dark` class on `<html>` and stores the choice in `localStorage`. An inline script applies it before the first paint.
