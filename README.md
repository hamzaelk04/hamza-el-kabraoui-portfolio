# Hamza El Kabraoui — Portfolio

A personal portfolio website built with **React**, **Vite**, **Tailwind CSS**,
**Framer Motion** (animations) and **Lucide** (icons).

Features:

- Dark mode by default, with a light-mode toggle (the choice is remembered)
- Animated hero with floating tech chips and rotating roles
- Scroll-reveal animations, scrolling skills marquees, hover effects
- Sections: Hero, About, Skills, Journey, Experience, Projects,
  Certifications, Contact
- Fully responsive, with reduced-motion support

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This creates a `dist/` folder with the optimized static site.
Preview it locally with:

```bash
npm run preview
```

## Deploy

### Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and
   import the repository.
3. Vercel detects Vite automatically — keep the defaults
   (build command `npm run build`, output directory `dist`) and deploy.

### Netlify

1. Push this folder to a GitHub repository.
2. On [netlify.com](https://www.netlify.com), choose
   **Add new site → Import an existing project**.
3. Set build command `npm run build` and publish directory `dist`, then deploy.

### GitHub Pages

1. Run `npm run build`.
2. Publish the contents of the `dist/` folder to the `gh-pages` branch
   (for example with the `gh-pages` npm package, or a GitHub Actions workflow).
3. In the repository settings, enable **Pages** from that branch.

The Vite `base` is set to `'./'`, so asset paths also work when the site is
served from a sub-path such as `username.github.io/repository-name/`.

## Edit the content

**All text, links, skills, projects and experience live in one file:**

```
src/data/portfolio.js
```

Change a value there and the whole site updates — no need to touch the
components. For example, to add the Wanderly live demo and screenshot later,
set its `demo` and `image` fields in that file.

## Project structure

```
hamza-el-kabraoui-portfolio/
├── index.html                  # Page shell, fonts, meta tags
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── images/
│   │   └── profile.jpg         # Profile photo
│   └── files/
│       ├── Hamza-El-Kabraoui-CV.pdf
│       └── Coursera-HTML-CSS-JavaScript-Certificate.pdf
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Layout, theme state, backdrop
    ├── index.css               # Tailwind + custom styles
    ├── data/
    │   └── portfolio.js        # ALL editable content
    └── components/
        ├── Navbar.jsx          # Navigation + theme toggle
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Journey.jsx         # Education timeline
        ├── Experience.jsx
        ├── Projects.jsx
        ├── Certifications.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        ├── Reveal.jsx          # Scroll-reveal animation wrapper
        └── SectionHeading.jsx
```

## Replace the photo or CV

- Photo: overwrite `public/images/profile.jpg` (keep the same file name).
- CV: overwrite `public/files/Hamza-El-Kabraoui-CV.pdf`.
