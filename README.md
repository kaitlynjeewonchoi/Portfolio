# kaitlynjeewonchoi.com

Kaitlyn Choi's portfolio, built with [Astro](https://astro.build).

## Editing content

| What | Where |
|---|---|
| Smithsonian case study text | `src/content/work/smithsonian-transcription-center.mdx` |
| OnePratt case study | `src/content/work/onepratt-redesign.md` (remove `comingSoon: true` to publish) |
| Home page intro | `src/pages/index.astro` |
| About / Resume | `src/pages/about.astro`, `src/pages/resume.astro` |
| Images | `public/images/` |
| Colors, spacing, type | `src/styles/global.css` (mirrors the Figma design system) |

In the case study files:
- `## Section name` starts a new section and adds it to the side navigation.
- `### Title` is the large heading under it.
- `**text**` shows in the blue accent color.
- Card details on the home page come from the lines between the `---` at the top.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321.
