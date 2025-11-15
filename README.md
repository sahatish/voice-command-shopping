# Voice Shopping Assistant — Full UI Edition

Features included:
- React + Vite
- Tailwind CSS (dark mode enabled)
- Framer Motion animations
- Mobile-first responsive design
- Tailwind-based "shadcn-like" components (Card, buttons)
- A small Material UI demo page
- Voice input via Web Speech API (browser support required)
- Local persistence via localStorage

## Quick start
1. `npm install`
2. `npm run dev`
3. Open the printed local URL (default 5173)

## Notes
- Tailwind's generated CSS file (`src/styles/output.css`) will be created by Tailwind CLI during postinstall/build. If you can't run `postinstall`, run:
  `npx tailwindcss -i src/styles/tailwind.css -o src/styles/output.css --minify`
- MUI components require the listed dependencies.
- For production, run `npm run build` and host `dist/`.

