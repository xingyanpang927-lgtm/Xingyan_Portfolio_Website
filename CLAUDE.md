# Portfolio Website Vault 2026 — Claude Context

## What this project is
Xingyan's personal portfolio website for Studio Xingyan. A vanilla HTML/CSS/JavaScript multi-page static site. No framework, no build system. Built with Gemini AI assistance.

## Owner
- Name: Xingyan
- Course: BA Graphic Media Design, Year 2, LCC (London College of Communication)
- Email: xingyanpang927@gmail.com

## Current site structure
```
index.html          — Home / hero page
photography.html    — Photography work
design.html         — Design work
video.html          — Video work
contact.html        — Contact (empty)
style.css           — All styles (~31KB)
script.js           — All JS behaviour (~75KB, Gemini-assisted)
Assets/             — Images and media (web-facing)
HeroPage_Inbox/     — Hero section images (Photography/ and Design/ subfolders)
Projects/           — Web-optimised portfolio images (webp only — see gitignore notes)
fonts/              — Local fonts (gitignored, not in repo)
node_modules/       — Only for image processing utilities (sharp, gitignored)
convert.js          — Converts images to WebP using sharp
generate_gallery.js — Generates gallery HTML
BatchConvertToWebP.jsx — Photoshop script for batch WebP export
```

## Honest codebase status
- `script.js` is large and Gemini-assisted. Xingyan understands basic function but not in-depth. Treat it as fragile — avoid refactoring unless there is a clear, scoped reason.
- `contact.html` is empty.
- Site loads slowly — script.js loads all gallery images at once, no lazy loading. Known issue, not urgent.

## Deployment status (LIVE)
- **GitHub repo:** https://github.com/xingyanpang927-lgtm/Xingyan_Portfolio_Website
- **Live URL:** https://xingyanportfoliowebsite.netlify.app/
- **Workflow:** push to GitHub → Netlify rebuilds automatically
- Git and Netlify set up on 2026-06-03/06-08

## What is and isn't in the repo
**Included:** All HTML/CSS/JS, Assets/, HeroPage_Inbox/, Projects/ (webp images only)
**Excluded via .gitignore:**
- `node_modules/`, `fonts/`, `Backup/`
- `*.mp4`, `*.mov`, `*.psd`, `*.ai` — raw source/video files, too large
- `Projects/Design/GKMC/GKMC_3.pdf` and `GKMC_3presqual.pdf` — print-quality PDFs (300MB+)
- `Projects/Photography/Featured_Works/照片_*` — kept local only, not needed on live site
- `Assets/Demo.psd`

## Git workflow reminder
- Remove from repo but KEEP locally → `git rm --cached <file>`
- Remove from repo AND delete locally → `git rm <file>`
- Always add to .gitignore after `git rm --cached` to prevent re-tracking

## Next steps (in order)
1. ~~Publish via GitHub + Netlify~~ ✓ Done
2. Update portfolio content and make design changes (ongoing)
3. Learn React as a side track (Josh Comeau's site, ReactJS.org, Code Sandbox)
4. Revisit CMS (Strapi or Payload + Next.js) when copy-paste pain becomes real

## Architecture decisions
- **Individual HTML pages vs CMS:** Currently using individual HTML pages. Acceptable at current scale (<15 works). CMS becomes the right call at 15–30+ projects growing fast.
- **Framework:** No framework yet. Do not introduce React/Next.js until Xingyan has done React basics.
- **Favicon:** Assets/branding-40.png (orange square) set on all pages.

## What NOT to do
- Do not refactor script.js speculatively — risk of breaking unknown dependencies.
- Do not introduce a CMS or framework before Xingyan has learned React basics.
- Do not create hundreds of hand-built HTML pages before evaluating a CMS.

## Tutor context (Alistair, LCC)
Alistair recommended: React before Next.js, Flexbox/Grid mastery, GitHub + Netlify deployment, CMS for scale (Sanity, Strapi, or Payload), Josh Comeau for CSS learning, Fireship on YouTube. Warned against "vibe coding" without fundamental understanding.
