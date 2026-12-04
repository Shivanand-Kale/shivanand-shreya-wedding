# Shivanand & Shreya — Wedding Invitation Website

A responsive, static wedding invitation website built with HTML, CSS and vanilla JavaScript. It can be hosted free on GitHub Pages, Netlify or Cloudflare Pages.

## Preview locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser. (All core sections work without a build step.)
3. Internet is only needed for the optional Google Fonts and sharing/map links.

## Personalize before publishing

Open `js/config.js` and update:

- `weddingDate` — ISO date/time including timezone, e.g. `2026-12-25T12:30:00+05:30`.
- `displayDate` — the date line shown in the opening section.
- `venue.name`, `venue.address`, and `venue.mapQuery`.
- `whatsappNumber` — optional, country code + phone number with digits only. Leave blank to let guests choose a WhatsApp recipient.
- `invitationUrl` — optional; normally leave blank so the live page URL is shared automatically.

The event schedule is set in `index.html`. Please verify and edit these details before publishing.

## Add your photographs

- Replace `assets/mahadev-parvati-hero.webp` with your chosen hero artwork (keep the same filename, or update the CSS paths).
- Replace `assets/Shiva-1.jpg`, `assets/Shreya-2.jpg`, `assets/Family-2.jpg`, and `assets/ShreyaFamily.PNG` with your own portraits and family photographs.
- The gallery uses `assets/CPC-1.jpeg`, `assets/CPC-2.jpeg`, and `assets/CPC-3.jpeg`. Update `.gallery-one`, `.gallery-two`, and `.gallery-three` in `css/styles.css` and `galleryArt` in `js/main.js` when replacing them.

## Publish free

### Netlify (quickest)
1. Open https://app.netlify.com/drop
2. Drag the extracted `shivanand-shreya-wedding` folder onto the page.
3. Netlify will publish it and provide a shareable URL.

### GitHub Pages
1. Create a GitHub repository and upload the contents of this folder.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for the deployment and use the published URL.

### Cloudflare Pages
Create a Pages project, connect the repository (or upload the static files), and use the root directory. No build command is required.

## Notes

- No backend or database is required.
- The countdown uses the configured local time and timezone.
- The WhatsApp wish form opens WhatsApp with the guest's message; it does not store messages.
- This package is a first working version. Verify all family names, event dates, times, venue details, and photos before sharing publicly.
