# Assets guide — drop files in, nothing else to change

## public/assets/layers/  (Act I hero — export all four on the SAME artboard size)
| File | Layer |
|---|---|
| `damask-bg.jpg` | Terracotta damask ground (its aspect ratio locks the hero stage) |
| `matchbox-tray.png` | Inner tray with the matches (transparent PNG) — slides up |
| `matchbox-sleeve.png` | Outer sleeve with the artwork (transparent PNG) — sits above the tray |
| `matchstick-single.png` | The one stick that is pulled and struck (transparent PNG) |

Tune motion in the `CHOREO` block at the top of `src/components/Hero.tsx`.

## public/assets/  (project covers)
`project-1.jpg` … `project-4.jpg` (~1600×1100). Missing files show a hatched "Cover slot".

## public/pdfs/  (documents)
`project-1.pdf` … `project-4.pdf` (case studies) and `resume.pdf`.

## Text & links
- `src/data/projects.ts` — titles, summaries, roles, years, Figma URLs, paper colours, rotations.
- `src/data/content.ts` — name, email, LinkedIn/Figma/Behance, About copy, events ledger, skills, closing line.
