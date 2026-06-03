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
Assets/             — Images and media
fonts/              — Local fonts
node_modules/       — Only for image processing utilities (sharp)
convert.js          — Converts images to WebP using sharp
generate_gallery.js — Generates gallery HTML
BatchConvertToWebP.jsx — Photoshop script for batch WebP export
```

## Honest codebase status
- `script.js` is large and Gemini-assisted. Xingyan understands basic function but not in-depth. Treat it as fragile — avoid refactoring unless there is a clear, scoped reason.
- No git repository exists yet. No version control. This is the top priority risk.
- `contact.html` is empty.

## Immediate next steps (agreed in session)
1. `git init` → push to GitHub → connect to Netlify (publish as-is, vanilla)
2. Add individual project pages in vanilla HTML as needed
3. Learn React as a side track (Josh Comeau's site, ReactJS.org, Code Sandbox)
4. Revisit CMS (Strapi or Payload + Next.js) when copy-paste pain becomes real

## Architecture decisions
- **Individual HTML pages vs CMS:** Currently using individual HTML pages. This is acceptable at current project scale (<15 works). CMS becomes the right call at 15–30+ projects growing fast.
- **Framework:** No framework yet. Do not introduce React/Next.js until after publishing.
- **Deployment target:** GitHub + Netlify continuous deployment (not yet set up).

## What NOT to do
- Do not refactor script.js speculatively — risk of breaking unknown dependencies.
- Do not introduce a CMS or framework before the site is published.
- Do not create hundreds of hand-built HTML pages before evaluating a CMS.

## Tutor context (Alistair, LCC)
Alistair recommended: React before Next.js, Flexbox/Grid mastery, GitHub + Netlify deployment, CMS for scale (Sanity, Strapi, or Payload), Josh Comeau for CSS learning, Fireship on YouTube. Warned against "vibe coding" without fundamental understanding.
