# CLA Global redesign: full prototype (version 2)

Interactive HTML prototype of every claglobal.com page layout, component and page furniture item, redesigned with CLA's design system (Connect mode) and the CLA Global logo. Version 2 follows the agreed component mapping and uses the component designs prepared for internal review, including CLA Global's crossing-lines motif.

## Publishing on GitHub Pages
1. Upload everything in this folder to the root of the repository: all the `.html` files, `css/`, `js/`, `img/`, `.nojekyll` and this README. This is the full set of files, so it can replace the repository's contents.
2. In Settings › Pages, set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**.
3. The site will be at `https://<account>.github.io/<repo>/`.

## What's in it
| File | What it shows |
|---|---|
| `index.html` | ClerksWell-branded overview, with links to everything below (styles in `css/clerkswell.css`, logo in `img/`) |
| `home.html` | L1 Homepage |
| `why-cla-global.html` | L2 Modular landing page (Why CLA Global?) |
| `advisory.html` | L3 Service page (Advisory) |
| `contact.html` | L4 Form page (Contact Us and Join CLA Global) |
| `insights.html` | L5 Article listing (Insights; Media is the same) |
| `article.html` | L6 Article detail |
| `leadership.html` | L7 Team listing |
| `firms.html` | L9 Firm directory |
| `firm-detail.html` | L10 Member firm detail |
| `legal.html` | L11 Legal and utility pages (Privacy Policy), plus the 404 page |
| `search.html` | L12 Search results |
| `campaign.html` | L13 Campaign landing page |
| `components.html` | Every component, in the component mapping's order and numbering (F1–F5, C1–C30, N1–N3), with its variants, mapping status and design system module. Each variant has its own anchor (e.g. `components.html#c9-2`) |
| `furniture.html` | Page furniture open states: dropdown menus, search, mobile navigation, breadcrumb, cookie banner and footers |

## Reviewing
Every page has a page picker, a Desktop/Mobile toggle (1440px and 390px) and a **Show component labels** toggle. Pages that include components still awaiting a decision have an **Options to compare** button, which switches those components between their options in place (for example the C1 video hero options, the dark or white footer, and the C18 light or dark insight cards). The component library shows every option as its own variant.

## What changed in version 2
- Component numbers and names now match the component mapping.
- F1: conventional dropdown navigation styled with the design system's menu panel blocks; the white navigation sits above every hero. F3: the design system footer without the sign-up bar, dark blue or white.
- C1 video hero (two options), C7 campaign hero, C9 Key Highlights (Option B), C13 stats counter, C15 quote, C30 campaign video carousel, F4 breadcrumb and F5 cookie banner use the new designs.
- C3/C4 title bands and C8 call-to-action blocks use the promo banner; C12 full-width video, C14 three-card row, C19–C22 and C24–C27 follow their new mappings.
- CLA Global's crossing-lines motif (two lines crossing to form two shades of triangle, from today's quote module) is used where appropriate.

## Imagery
Photos and the YouTube videos load live from claglobal.com and YouTube, and the homepage video from CLA Global's video CDN. If any of them fails to load, a labelled tinted block takes its place.
Local images in `img/`: `skyline.jpg` (the homepage video's poster frame), `films/` (campaign film stills) and `cutouts/` (people cut out from existing campaign stills for N1–N3; production would need properly prepared images).

## Font limitation
The design system specifies **Museo Sans**, a licensed Adobe font. **Nunito Sans** (Google Fonts) stands in for it, so letter shapes and widths differ slightly. To use the real font, add the CLA Adobe Fonts kit to the `<head>` of every `.html` file. The font stack in `css/styles.css` already lists `museo-sans` first.

## Version 2.1 (review feedback)
- Header dropdowns open on hover (click still works for keyboard and touch), with a tighter, redesigned panel.
- C19, C21, C25 and C26/C27 restyled to match their Figma references; LinkedIn shown as a white "in" on a navy square.
- L9: the Network firms / Alliance firms tabs switch the list (and the banner) in place; all 34 alliance firms from the live site are listed. `firms.html#alliance` opens on the Alliance tab.
- L9 and L10: C2 is in Options to compare (full or reduced height).
- The Show component labels setting is remembered across pages.

## Version 2.3 (9 Dec review)
- C6 Profile hero is out of scope: individual profile pages aren't used on CLA Global or the demonstration site, so `profile.html` (L8) has been removed and the team grid no longer links to profiles. Delete `profile.html` from the repository.
- C9 Key Highlights has a third option to compare: C, cards with a coloured key line in the dark version (a light variant can be added), alongside A outlined cards and B today's layout restyled, plus D: the reversed page cards from the listing components (Connect or Digital highlight on hover).
- C11 is image and text only. The videos that sat beside text (homepage, Why CLA Global?) now use C12 Full-width video with an optional heading and introduction.
- C13 Stats counter has three options to compare: A today's layout restyled, B content-stats, C content-stats with a statement on the gradient.
