<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.png">
  <img src=".github/readme/banner-light.png" alt="Chirp: a noticeboard for everyday thoughts">
</picture>

A small social feed built on the Hyper Chirp API by [Chirp Team 3](#team) at Hyper Island.

**Live site:** https://bobgithhub.github.io/chirp-team3/

It's plain HTML, CSS and JavaScript, built with [Vite](https://vite.dev/) and styled like postcards pinned to a noticeboard, in light and dark themes.

![The feed: search and tag filters above a list of postcard-style chirps](.github/readme/feed.png)

## What it does

- **Read the feed** of the newest chirps, 10 at a time, with a **Show more** button.
- **Post a chirp** of up to 280 characters. **More options** adds a tag, an avatar URL, a mood (Positive, Neutral, Negative or Chaotic) and anonymous mode.
- **Like** a chirp. Your likes are saved in the browser, so you can only like each chirp once.
- **Search** chirps, or **filter by tag** from the dropdown or by clicking any tag on a chirp.
- **Filter chips** show the active search and tag. Click a chip's × to remove that filter.
- **Light and dark themes.** It follows your system setting, and the toggle remembers your choice.
- **Loading, error and empty states**, with retry and clear-filters buttons.
- **Accessible:** visible keyboard focus, screen-reader announcements when the feed changes, and respect for reduce motion.

![Filtering by tag: a chip for the active tag next to the heading, and only matching chirps below](.github/readme/filter.png)

The same view in the dark theme:

![Filtering by tag in the dark theme](.github/readme/filter-dark.png)

On a phone, the filters stack and the heading wraps:

<p>
  <img src=".github/readme/feed-mobile.png" width="260" alt="The feed on a phone">
  &nbsp;
  <img src=".github/readme/form-mobile.png" width="260" alt="The chirp form on a phone">
</p>

## Run it locally

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

`npm run dev` opens the site at http://localhost:5173/chirp-team3/ and reloads as you edit.

To check a production build:

```bash
npm run build
npm run preview
```

`npm run preview` serves the last build, not your current files. Run `npm run build` again after changes.

## How it's built

| File                | What it does                                                                                 |
| ------------------- | -------------------------------------------------------------------------------------------- |
| `index.html`        | The page: header, chirp form, search and filters, and the feed                               |
| `css/styles.css`    | All styles, with theme colours as CSS variables at the top                                   |
| `js/main.js`        | Fetches the feed, Show more, and tag clicks                                                  |
| `js/chirp-card.js`  | Builds each chirp card: avatar, mood badge, tag and like button                              |
| `js/form.js`        | The chirp form: validation, optional fields and posting                                      |
| `js/search.js`      | Search, the tag dropdown and the filter chips                                                |
| `js/feed-states.js` | The error and "no results" states                                                            |
| `js/likes.js`       | Liking a chirp, and remembering your likes                                                   |
| `js/theme.js`       | The light/dark toggle                                                                        |
| `js/toast.js`       | The confirmation toast after posting                                                         |
| `js/utils.js`       | Small helpers: dates, initials, tags, image URLs                                             |
| `.github/readme/`   | The screenshots in this README. They're taken by hand, so retake them when the look changes. |

Fonts: [Jost](https://fonts.google.com/specimen/Jost), [Libre Baskerville](https://fonts.google.com/specimen/Libre+Baskerville) and [Courier Prime](https://fonts.google.com/specimen/Courier+Prime), all under the SIL Open Font License, served from `assets/fonts/`.

## The API

Everything comes from the [Hyper Chirp API](https://hyperchirp.vercel.app/) at `https://hyperchirp.vercel.app/api`:

| Request                                | What it's for                          |
| -------------------------------------- | -------------------------------------- |
| `GET /chirps?limit=100&search=…&tag=…` | The feed, with optional search and tag |
| `POST /chirps`                         | Posting a chirp                        |
| `POST /chirps/:id/like`                | Liking a chirp                         |

The API returns at most 100 chirps per request and has no paging. Show more pages through those 100 in the browser. Older chirps can still be found by searching or filtering by tag.

## How we work

- Every change goes through a branch and a pull request into `main`.
- `.github/pull_request_template.md` gives every PR the same checklist.
- `.github/workflows/auto-author-assign.yml` assigns each PR to the person who opened it.
- Prettier formats the code (`.prettierrc`). `.vscode/extensions.json` recommends the extension.

## Deployment

Every push to `main` deploys the site. `.github/workflows/deploy.yml` builds it and publishes `dist/` to GitHub Pages. You can also start a deploy by hand from the repository's **Actions** tab.

The site is served from `/chirp-team3/`, set as `base` in `vite.config.js`. Change it there if the repository is renamed.

## Team

Built by Chirp Team 3 at Hyper Island:

- Amanda Gibson ([@amandagibson](https://github.com/amandagibson))
- Oksana Konopelska ([@oksana-konopelska](https://github.com/oksana-konopelska))
- Aleksander Hysa ([@hysaalexander-rgb](https://github.com/hysaalexander-rgb))
- Buba Jadama ([@BOBgithhub](https://github.com/BOBgithhub))
