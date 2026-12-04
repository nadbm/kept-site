# Fend website

A static, single-page site for Fend: Document Vault. There is no build step: upload this folder to any static host (Netlify, Vercel, GitHub Pages, S3, Cloudflare Pages) and `index.html` is the home page.

## Files

- `index.html`: the page. The content is pre-rendered, so it reads without JavaScript and search engines see it.
- `assets/site.css`: all styles.
- `assets/runtime.js`: a small renderer (about 5 KB, no dependencies) that keeps the page live: the hero timings, the scroll story and the clickable app demo.
- `assets/app.js`: the page's content and demo logic.
- `assets/fend-icon-1024.png`, `assets/fend-icon-256.png`: the app icon. The 256 px icon is also the favicon.
- `assets/grain.svg`: the paper texture.

To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000. Opening `index.html` directly from disk also works.

## Fill in before launch

- **App Store links:** the "Download on the Mac App Store" and "Get Fend" buttons point to `#get`. Replace them with your App Store URL. Apple's official badge artwork can replace the text button.
- **Footer links:** Privacy policy, Support and Contact currently point to `#top`.
- **`[version]`:** the minimum macOS version in the closing section.
- **Price:** US$39 one-time and the free tier of 5 documents and 2 tabs appear in the hero and the closing section.

## Notes

- Fonts load from Google Fonts: Playfair Display, Plus Jakarta Sans, Inter and Geist Mono. To self-host them, download the files and swap the `fonts.googleapis.com` link in `index.html`.
- The scroll animations use CSS scroll-driven animations. Current Chrome, Edge and Safari support them. Other browsers show the same content without the scroll effects.
- The page has no analytics or tracking scripts.
- To edit copy, change it in both places in `index.html`: inside `<template id="dc-template">`, which is the live source, and inside `<div id="app">`, which is the pre-rendered copy. An easier route is to ask Claude to make the change in the design and export again.
