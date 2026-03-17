# 🚀 Developer Portfolio — React

A modern, responsive developer portfolio driven by a single data file.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Build for production
npm run build
```

## 📝 How to Customize

**Everything you need to edit is in one file:**

```
src/data/portfolioData.js
```

| Export          | What it controls                        |
|-----------------|-----------------------------------------|
| `personalInfo`  | Name, title, bio, email, resume link    |
| `socialLinks`   | GitHub, LinkedIn, Twitter URLs          |
| `skills`        | Skill grid — add icon + category        |
| `projects`      | Project cards — add title, tech, links  |
| `certificates`  | Certificate cards                       |
| `experience`    | Work timeline                           |

### Adding a new project

Open `portfolioData.js` and add a new object to the `projects` array:

```js
{
  id: 5,                          // Unique ID
  title: "My New Project",
  description: "What it does.",
  technologies: ["React", "Node"],
  github: "https://github.com/...",
  demo: "https://...",
  image: null,                    // Or a URL to an image
  featured: false,
},
```

That's it — the UI updates automatically! ✅

### Adding a certificate

```js
{
  id: 5,
  title: "My Certificate",
  organization: "Issuer Name",
  year: "2025",
  image: null,  // Or URL to certificate image
  url: "#",     // Link to verify the cert
},
```

## 🎨 Theming

CSS variables live in `src/App.css` inside `:root` (light) and `[data-theme="dark"]`.
Change `--accent` to rebrand the whole site in one edit.

## 📁 File Structure

```
src/
  components/
    Navbar.js / Navbar.css        ← Top nav, dark mode toggle
    Sidebar.js / Sidebar.css      ← Section dots (desktop)
    Hero.js / Hero.css            ← Landing hero
    About.js / About.css          ← Bio + avatar
    Skills.js / Skills.css        ← Skills grid
    Projects.js / Projects.css    ← Project cards
    Experience.js / Experience.css← Work timeline
    Certificates.js / Certificates.css ← Cert cards
    Contact.js / Contact.css      ← Contact form + links
    Footer.js / Footer.css
  data/
    portfolioData.js              ← ⭐ EDIT THIS FILE
  hooks/
    useReveal.js                  ← Scroll-triggered animation hook
  App.js                          ← Root component
  App.css                         ← Global styles + CSS variables
```
