# NEON ARCHIVE (NA-01)

Retro cyberpastel photo archive with a Node.js backend and a vanilla HTML/CSS/JS frontend.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Open:
   ```
   http://localhost:3000
   ```

## What is ready

- Frontend scaffold with CRT-window UI and GRIDHORIZON background
- Photo gallery page with ARTIFACT-WINDOWS rendering
- Node + Express backend
- `/api/photos` endpoint that returns file metadata
- Folder watcher for `photos/`
- Feedback system preserved as a separate demo package in `demo/feedback system/`
- Supabase integration layer stub ready for future configuration

## To use

- Add images to `photos/` (JPG, PNG, WEBP, GIF)
- Refresh the Photos page to load them
- Open the site through the server at `http://localhost:3000`

## Notes

- `public/fonts/VCR_OSD_MONO_1.001.ttf` is referenced in CSS, but the font file is not included here. Add it manually if you want the authentic VCR typeface.
- `.env.example` shows the Supabase variables for future integration.
