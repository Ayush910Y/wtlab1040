# Ayush S — Simple Portfolio, Resume & Bio-data Website

**Course:** Web Technology Laboratory (`BCSL504`) — Bangalore Institute of Technology  
**Task:** Programming Assignment 1 (Multi-page Website containing Resume & Bio-data using HTML, CSS, JavaScript & jQuery, hosted on Vercel)

---

## Project Structure

```text
.
├── index.html             # Home Page & Quick Contact Form
├── resume.html            # Simple Printable Resume
├── biodata.html           # Simple Personal & Academic Bio-data
├── vercel.json            # Vercel static hosting configuration
├── .vercelignore          # Excludes syllabus PDF & README from Vercel deployment
└── assets/
    ├── css/styles.css     # Clean, simple responsive stylesheet + @media print
    ├── js/main.js         # Simple JavaScript + jQuery interactions (no animations)
    └── img/
        ├── avatar.svg     # Minimalist developer monogram
        └── favicon.svg    # Site favicon
```

---

## Key Features

- **Simple Multi-Page Layout:** Clean navigation across `index.html`, `resume.html`, and `biodata.html`.
- **Syllabus HTML Elements:** Uses semantic layout (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), structured tables (`<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `colspan`, `rowspan`), lists (`<ul>`, `<ol>`, `<dl>`, `<dt>`, `<dd>`), `<figure>`, `<figcaption>`, `<abbr>`, `<blockquote>`, `<cite>`, `<code>`, `<time>`, `<mark>`, `<sup>`, and `<form>` controls.
- **JavaScript & jQuery:** Simple mobile navigation toggle, contact form validation with `mailto:` link generation, live age & declaration date calculation, and print support (`window.print()`).

---

## Local Preview & Vercel Deployment

Open `index.html` in a browser or deploy directly to Vercel:

```powershell
npx vercel --prod
```

Or import the GitHub repository (`tarunms17/WTLAB-PA-1`) on [vercel.com](https://vercel.com).
