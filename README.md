# Anugraha Constructions Website

Plain HTML, CSS and JavaScript. No build step, no installs.

## Preview
**Option 1: double-click `index.html`.** It opens in your browser.
**Option 2: VS Code Live Server.** Open the folder in VS Code, install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".

Fonts (Cormorant Garamond, Montserrat) load from Google Fonts, so connect to the internet for the intended typography. Offline, the site falls back to Georgia and system fonts.

## Add your contact details
Open `script.js`. Edit the `CONFIG` block at the top:

- `whatsapp`: digits with country code, e.g. `919812345678`. Powers the floating WhatsApp button and the enquiry form.
- `phone`, `email`, `instagram`, `proprietor`: shown in Contact and the footer. Empty fields stay hidden.

## Folder
- `index.html`, `style.css`, `script.js`: the site
- `assets/logo/`: logo and favicon
- `assets/images/`: project and brand images (`p1`-`p6` are your six projects)
- `assets/videos/hero.mp4`: the hero background video (a silent 28-second loop made from your project images). To use your own footage, replace this file keeping the name `hero.mp4`. Best: 1920x1080, H.264 (MP4), no audio, 15-30 seconds, under 8 MB. The poster image shows while it loads and is used if video is blocked or reduced-motion is on.
- Project captions (name, location, year) are in the `P` array in `script.js`.

## Notes
- The enquiry form validates name and phone, then opens WhatsApp with the details prefilled. Nothing is stored; there is no database.
- There are no testimonials, awards or statistics. Add real ones only when you have them.
- Some carousel and service slides reuse your project images (and two stills from your brand video) because no separate villa, commercial or interior photos were supplied. Replace the files in `assets/images/` (same file names) with real photos.
- To publish: upload the whole folder to any static host (Netlify, Vercel, GitHub Pages).
