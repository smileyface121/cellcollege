# CellCollege — Website

A static site (plain HTML/CSS/JS, no build step) covering all 160 courses across 5 engineering
fields. It's designed to be dropped onto any static host as-is.

## Content status

Only **5 of 160 courses have real lecture/quiz content** right now — one flagship "Intro to..."
course per field (20 lectures + 40 questions each):

- CHE-101 — Intro to Chemical Engineering
- CIV-101 — Intro to Civil Engineering
- EEE-101 — Intro to Electrical Engineering
- MEC-101 — Intro to Mechanical Engineering
- CSE-101 — Intro to Computer Engineering

Every other course is fully browsable (shows up correctly under its field/level, with its real
title and code) but its Lectures/Quiz tab shows a "content coming soon" message. To fill in
more courses, add an entry to `js/content.js` following the same shape as the 5 existing ones —
tell me which courses to prioritize and we'll do this together in batches.

## Preview it locally

No install needed — any static server works:

```
cd website
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## Deploying to cellcollege.com

You said you don't have hosting picked yet — here's the simplest path:

### Option A — Netlify (easiest, free tier is enough for this)
1. Go to netlify.com → sign up (free) → "Add new site" → "Deploy manually"
2. Drag the whole `website` folder onto the upload area
3. Netlify gives you a live URL immediately (like `random-name.netlify.app`)
4. Go to **Site settings → Domain management → Add a custom domain** → enter `cellcollege.com`
5. Netlify shows you 1-2 DNS records to add. Go to wherever you bought the domain
   (GoDaddy, Namecheap, etc.) → DNS settings → add those records
6. DNS changes usually take effect within a few hours (sometimes up to 24-48h)

### Option B — GitHub Pages (free, good if you're comfortable with GitHub)
1. Create a GitHub repo, push the `website` folder contents to it
2. Repo Settings → Pages → set source to the main branch
3. Add a `CNAME` file containing just `cellcollege.com` to the repo root
4. At your domain registrar, add a CNAME record pointing to `<yourusername>.github.io`

### Option C — Your existing web host (if you have cPanel/FTP access already)
Just upload everything inside the `website` folder to your host's `public_html` (or
equivalent) folder via FTP or their file manager. No build step required — it's ready to go
as-is.

## Notes

- Best quiz scores are saved per-browser using `localStorage` — nothing leaves the visitor's
  device, no backend/database needed for that.
- The `manifest.json` file lets phones offer "Add to Home Screen," which gives a lightweight
  app-like shortcut without needing an actual app store listing.
