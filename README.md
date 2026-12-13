# Phan Thanh Bao – Portfolio

Static personal site (HTML/CSS/JS, no build step).

```
index.html
assets/
  css/style.css        all styles
  js/main.js           language toggle, scroll effects, 3D tilt, skills sphere, mobile menu
  js/projects.js       project data + case-study dialog (edit text/links here)
  js/scene.js          Three.js star field + interactive 3D MEP model (loaded from a CDN)
  js/mep-model.js      SVG fallback model, used only if WebGL/CDN is unavailable
  img/avatar/          profile photos
  img/projects/        project screenshots (<project>-<what>.jpg, max 1600px wide)
  img/favicon.svg
  cv/                  downloadable CV PDFs
```

Run locally: open `index.html`, or `npx serve .`.
Deploy: GitHub Pages (Settings → Pages → branch `main`, folder `/`).
