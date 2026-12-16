# Design system

All brand values are CSS variables at the top of `courseware/css/main.css`. Change them there to rebrand; nothing else hard-codes a brand color. (The variables are still named `--blue`, `--gold`, and `--cyan` for historical reasons.)

| Token | Value | Use | Contrast |
|---|---|---|---|
| Primary teal (`--blue`) | `#1F6F66` | Header, buttons, links | 5.96:1 on white |
| Deep teal (`--blue-deep`) | `#134640` | Headings, XP pill, game bar | 10.62:1 on white |
| Amber (`--gold`) | `#F4B942` | Accents and focus; on teal or behind dark text only | 6.0:1 on deep teal; 3.37:1 on teal (non-text only); 1.77:1 on white (fails) |
| Sea (`--cyan`) | `#2A9D8F` | Reserved; dark text only | 3.32:1 on white (fails for text) |
| Ink | `#1A2433` | Body text | 8.83:1 on amber |
| Success | `#17663A` on `#E5F3EA` | Always with a check icon and text | |
| Error | `#A12A1C` on `#FBEAE7` | Always with an X icon and text | |

**Type:** Alegreya Sans for headings, Inter for body, Arial fallback. Fonts are bundled under the SIL Open Font License.

**Logo:** `courseware/assets/images/logo.svg`, a neutral network mark. Replace it with your own (about 52px square) to brand the course for your institution.

**Components:** primary, ghost, and gold buttons (44px minimum height); cards; callouts; memo; step-through; video with click-to-load; game frame; question; feedback box; network map; stepper; dialogs; toast.

**States:** focus is a 3px outline (amber on teal). Correct, incorrect, locked, and complete always use words or icons, never color alone.

**Responsive:** the sidebar collapses at 900px, and the map becomes a vertical path. Motion stops under `prefers-reduced-motion`.
