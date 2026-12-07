# RigLab Website

A multi-page, responsive static website for the RigLab desktop PC hardware learning and assembly simulator.

## Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Formspree contact form (`https://formspree.io/f/xjyrkbjr`)
- No build step, framework, runtime or package installation required

## Pages

- `index.html` — product homepage
- `software.html` — detailed software overview and feature documentation
- `dashboard.html` — public project dashboard and links
- `documentation.html` — installation, controls and troubleshooting
- `blog.html` — separate page linking to the NetTraceArcade article
- `contact.html` — Formspree contact form
- `privacy.html`, `terms.html`, `disclaimer.html`, `license.html`
- `changelog.html`, `404.html`

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Create a new repository for the website, or place these files in a dedicated `website/` directory in the existing RigLab repository.
2. Upload the contents of this folder so `index.html` is at the published site root.
3. In GitHub, open **Settings → Pages**.
4. Select the branch and folder containing `index.html`, then save.
5. Add a custom domain only if you own and have configured its DNS records.

The canonical URLs in the HTML and sitemap currently use the placeholder project path `https://cosmicviraj.github.io/RigLab-Website/`. Update these if you choose another repository name, hosting provider or custom domain.

## Formspree

The contact form uses the Basic HTML POST integration:

```html
<form action="https://formspree.io/f/xjyrkbjr" method="POST">
```

The form includes name, email, subject, message, a honeypot field (`_gotcha`) and a subject line. Test it after deployment and confirm the Formspree account's notification and spam settings.

## Security notes

- No API keys, passwords or secret tokens are included.
- The contact form sends submissions to Formspree; review its privacy and retention terms.
- `_headers` contains security headers for hosts that support this file (for example, Cloudflare Pages or Netlify). GitHub Pages does **not** apply `_headers` as HTTP response headers. For GitHub Pages, use the platform's supported protections and do not claim those headers are active.
- The CSP is intentionally restrictive. If you add external fonts, images, analytics or scripts, update it deliberately.
- Static hosting cannot provide server-side authentication or private dashboard data. The dashboard is intentionally public.
- The privacy, terms and disclaimer pages are starter copy. Review them against your actual setup and legal requirements before publishing.

## Project links

- Source: https://github.com/CosmicViraj/RigLab
- Blog: https://nettracearcade.blogspot.com/2026/12/riglab-pc-hardware-learning-assembly-simulator.html
- Instagram: https://www.instagram.com/riglab.simulator/
