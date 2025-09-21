# Dolphin Bay DAO Website

This repository hosts the official website for the **Dolphin Bay DAO**, a resident‑run system replacing the traditional HOA for the Dolphin Bay community.

## About

The site explains the DAO concept, contrasts it with our current HOA, and invites residents to join the movement. It includes:

- A hero section with our Dolphin Bay DAO banner.
- An explanation of how the DAO works (transparent voting, auto‑pay dues, community growth).
- Links to our signup form for residents to say **YES**.
- Our roadmap and FAQ.
- Contact information.

## How to deploy

This repository is configured to serve as a static site via **GitHub Pages**. To publish:

1. Go to your repository’s **Settings** → **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose the `main` branch and root `/` folder. Save.

GitHub will build your site at:

```
https://<your‑username>.github.io/dolphin-bay-dao-site/
```

## Updating the site

- Edit `index.html` for content changes.
- Edit `style.css` for layout and style.
- Replace `header.png` with a new banner if desired.
- Add additional pages or sections as needed.

## Google Form & Apps Script

You'll need a Google Form for resident signup and an Apps Script for auto‑reply emails. Instructions and code are provided in `auto_reply.gs`. Replace the placeholder Form URL in `index.html` with your actual Google Form link once created.

## FAQ

See `FAQ.md` for a one‑page FAQ that you can copy into a Google Doc or embed on the site.