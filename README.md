# Ranganathan P — Portfolio

A single-page portfolio built with React and Vite. Dark and light themes, typed intro, tabbed experience and a downloadable resume.

## Project structure

```
src/
  main.jsx            entry point
  App.jsx             page layout: puts the components in order
  styles.css          all styles (theme colors are the variables at the top)
  components/         one file per section: Header, Hero, About, Skills,
                      Projects, Experience, Honors, Contact, Footer,
                      plus Icon and SocialIcons
  hooks/              useTheme, useTyped, useActiveSection
  data/               your content, one file per topic:
    profile.js        name, links, intro text
    projects.js       project cards (add new ones here)
    skills.js         skill cards
    experience.js     experience and education tabs
    honors.js         awards
    socials.js        which icons appear (LinkedIn, GitHub)
    sections.js       nav order
    heroCode.js       text in the hero code window
public/
  photo.jpg                    square portrait (replace, keep the name)
  Ranganathan_P_Resume.pdf     resume download (replace, keep the name)
```

## Make the contact form work

The form sends messages through Formspree, so your email address is never shown or stored on the site.

1. Sign up free at https://formspree.io and click New Form. Enter the email where you want to receive messages.
2. Copy the form id from the endpoint (for `https://formspree.io/f/xabcdefg` the id is `xabcdefg`).
3. Locally: copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=xabcdefg`, then restart `npm run dev`.
4. On Vercel: Project Settings > Environment Variables, add `VITE_FORMSPREE_ID` with the same value, then redeploy.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/Ranga-18/portfolio.git
git push -u origin main
```

Create an empty repository named `portfolio` on GitHub first.

## Deploy on Vercel

1. Go to https://vercel.com/new and import the GitHub repository.
2. Vercel detects Vite automatically. Build command `npm run build`, output directory `dist`.
3. Click Deploy. Every push to `main` redeploys the site.
