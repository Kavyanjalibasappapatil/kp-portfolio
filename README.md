# Kavyanjali Patil — Portfolio Website

A modern, responsive, SEO-optimized single-page portfolio built with vanilla HTML, CSS, and JavaScript (no build step required).

## 📁 Folder Structure

```
portfolio-v2/
├── index.html          # Main page (all sections)
├── css/
│   └── style.css       # Full stylesheet (design tokens, glassmorphism, themes)
├── js/
│   └── script.js       # Typing animation, scroll reveal, theme toggle, form validation
├── assets/
│   ├── images/         # Add your photo / OG image here
│   └── Kavyanjali_Patil_Resume.pdf   # Add your resume PDF here
├── sitemap.xml
├── robots.txt
├── vercel.json          # Vercel deployment config
├── netlify.toml         # Netlify deployment config
└── README.md
```

## ✨ Features

- Mobile-first, fully responsive layout
- Dark / light mode toggle (persisted via localStorage, respects system preference)
- Glassmorphism UI with animated gradient blobs
- Typing animation in hero section
- Animated skill progress bars (triggered on scroll)
- Scroll-reveal animations via IntersectionObserver
- Sticky navbar with active-section highlighting
- Accessible: skip link, visible focus states, semantic HTML, `prefers-reduced-motion` support
- Contact form with client-side validation (opens mail client on submit — swap in Formspree/EmailJS for a real backend if needed)
- Back-to-top button
- Loading screen
- Full SEO: meta tags, Open Graph, Twitter Cards, JSON-LD structured data, canonical URL, sitemap.xml, robots.txt

## 🚀 Before You Deploy

1. **Add your photo** (optional): drop an image into `assets/images/` and replace the `.photo-placeholder` icon in `index.html` with an `<img>` tag (remember `alt` text and `loading="lazy"`).
2. **Add your resume**: place `Kavyanjali_Patil_Resume.pdf` inside `assets/`.
3. **Update the canonical URL**: replace `https://kavyanjali-patil.vercel.app/` in `index.html`, `sitemap.xml`, and `robots.txt` with your real deployed domain once known.
4. **Contact form backend** (optional): the form currently opens the visitor's email client via `mailto:`. For a no-redirect experience, connect it to [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com/) by replacing the `submit` handler in `js/script.js`.

## 🌐 Deploy

### Vercel
```bash
npm i -g vercel
vercel
```
Or connect the GitHub repo at vercel.com — no build settings needed (static site).

### Netlify
Drag-and-drop the folder at app.netlify.com, or connect your GitHub repo. `netlify.toml` is already configured.

### GitHub Pages
1. Push this folder to a repo.
2. Go to **Settings → Pages**.
3. Set source to your default branch, root folder.
4. Your site will be live at `https://<username>.github.io/<repo>/`.

## 🛠️ Local Preview

Just open `index.html` in a browser, or serve it locally:
```bash
npx serve .
```
