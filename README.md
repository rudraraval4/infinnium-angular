# Infinnium website (Angular 19)

A new look for infinnium.com: 22 pages, live 3D scenes, and scroll stories for 4iG® and BreachProfiler™.
This is a concept. Some wording and figures still need the company's approval.

- **Demo it was built from:** https://infinnium-demo-site.netlify.app
- **How it was made, with the main prompts:** [PROMPTS.md](PROMPTS.md)

## Start it

You need [Node.js](https://nodejs.org) 20.11 or newer (22 or 24 is fine) and Git.

1. Get the code. The repository is private, so sign in to GitHub first.
   ```
   git clone https://github.com/rudraraval4/infinnium-angular.git
   cd infinnium-angular
   ```
2. Install the packages. This is needed once, and can take several minutes.
   ```
   npm install
   ```
3. Start the website.
   ```
   npm start
   ```
4. Open **http://localhost:4200**. The page refreshes by itself when you change the code. Press Ctrl + C to stop.

**If something goes wrong**

| Problem | What to do |
|---|---|
| "Port 4200 is already in use" | `npm start -- --port 4300` |
| "ng is not recognized" | Run `npm install` first |
| The 3D scenes are missing | Turn on graphics acceleration in the browser. People who turn off motion see still pictures on purpose; add `?still` to an address to see that version. |

## Put it on Netlify

1. `npm run package` builds the website into the `netlify-upload` folder.
2. The first time, sign in to Netlify and drag that folder onto https://app.netlify.com/drop. After that, drag it onto **Production deploys** of the same project.
3. If Netlify shows **Make public**, click it so others can open the site.

To check the finished build first: `npm run preview`, then open http://localhost:4300.

## All commands

| Command | What it does |
|---|---|
| `npm start` | Runs the website while you work |
| `npm run package` | Builds it and fills `netlify-upload` |
| `npm run preview` | Shows that finished build |
| `npm run sync` | Brings the latest demo into this project |
| `npm run netlify` | `sync` and `package` together |

## How updates work

The demo (a separate folder called `infinnium-makeover`) is the master copy. Changes are made there first and then brought here.

1. In `infinnium-makeover`: `node site/build.js`
2. Here: `npm run netlify`
3. Check the pages, commit, and upload `netlify-upload`.

`npm run sync` needs the demo folder next to this one. Everything else works without it.

**What the sync does not cover:** the solution page, the article page and the contact form have Angular templates of their own. Their words and pictures sync, but a layout change must be made here too. A completely new page needs a component and a route.

## Where things are

| Place | What it holds |
|---|---|
| `src/app/pages` | One component per kind of page. All ten solutions share one; all articles share one. |
| `src/app/layout` | Menu, footer and logos |
| `src/app/shared` | Contact form and the step-by-step sections |
| `src/app/core/page-runner.ts` | Starts the 3D scenes of a page, and stops them when the visitor leaves |
| `src/app/core/contact.service.ts` | The form's connection. **It sends nothing yet.** |
| `src/app/app.routes.ts` | The addresses, the same as on the current website |
| `src/generated`, `src/styles`, `public/assets` | Come from the demo. **Never edit them by hand**; the next sync replaces them. |

## Before it becomes the real website

- Connect the contact form in `contact.service.ts`.
- Load news and team from the company's system instead of fixed text.
- Remove the `X-Robots-Tag` line in `public/_headers`, which asks Google not to list the site.
- Get the open points in [PROMPTS.md](PROMPTS.md#still-to-confirm-with-the-company) approved.
- Test on real phones, and in Safari and Firefox.
