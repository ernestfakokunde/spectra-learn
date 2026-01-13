# Spectra Learn

Spectra Learn is a small starter Next.js + TypeScript app for organizing and presenting learning content as tracks, topics, and video lessons. Its designed to be easy to extend with new tracks, lessons, and components.

**Highlights**
- Browse learning tracks and topics
- View topic headers, learning objectives, and embedded video lessons
- Roadmap/level cards to show learner progression
- Component-driven structure for easy extension

## Tech stack
- Next.js (App Router)
- TypeScript
- React
- PostCSS (project includes `postcss.config.mjs`)

## Quick start

Requirements
- Node.js 16+ (or current LTS)
- Git

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
# open http://localhost:3000
```

Build and start production:

```bash
npm run build
npm run start
```

## Where to look in the code
- `src/app/page.tsx`  application root / landing page
- `src/components/`  UI components: `layout`, `topic`, `tracks`, `roadmap`, `ui`
- `src/components/topic/VideoLesson.tsx`  video lesson component
- `src/data/trackData.ts`  example tracks and topics data
- `src/types/`  TypeScript types used across the app

## Development notes
- The app uses the Next.js App Router. Routes and layouts live under `src/app/`.
- To add content, extend `src/data/trackData.ts` and follow existing `track` types in `src/types/track.ts`.
- Keep components small and composable; most UI is already split into focused files.

## Commit & sync (example)
After verifying locally, commit and push the README (or other changes):

```bash
git add README.md
git commit -m "chore: add project README"
git push
```

To create a branch and push:

```bash
git checkout -b add/readme
git add README.md
git commit -m "feat: add README"
git push -u origin add/readme
```

## Contributing
- Fork or create a branch, open a pull request, and include a short description of your changes.

## License
Add a `LICENSE` file if you want to publish this project under an open source license (e.g. MIT).

---

If you want, I can create the branch and push this change for you. Tell me whether to commit & push now or just leave the file for you to review locally.
