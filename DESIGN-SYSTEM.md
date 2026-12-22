# Portfolio design system

Updated 2026-09-13. Shared palette source: portfolio-tokens.css, loaded by portfolio-2027.js after page styles.

| Role | Color |
|---|---|
| Page | #f2f3f0 |
| Navigation | #eeefec |
| Primary text and nav icons | #202426 |
| Body/supporting text | #58646d |
| Metadata | #68747c |
| Hover | #e4e6e2 |
| Selected | #dce0dc |
| Pressed | #d1d6d1 |
| Accent | #365b7c |
| Focus | #456987 |

Type: two families only, defined in type-system.css. Titles, card titles and quotes use var(--font-serif) (Libre Baskerville 400); everything else, including big numbers, uses var(--font-sans) (SF Pro, Inter off Apple devices, PingFang SC for Chinese) at 400 / 500 / 600. Product screens keep their own fonts. Navigation icon and label colors match; state is expressed through background. Project labels remain compact to fit full names. Keep actual product screenshots, cover artwork and interactive experiment colors intact. New shell and editorial styles should reference these tokens rather than introduce more greys.
