# Portfolio

Active Link: https://dyavanimanish.github.io/

A single-page personal portfolio built with plain HTML, CSS and JavaScript. There is no build step and no dependencies, so the files can be hosted on any static host as they are.

All page content (name, links, skills, projects, experience) is read from one file, `data.js`. The markup and styling never need to be touched to update the site.

## Structure

```
.
├── index.html   Page skeleton and meta tags
├── styles.css   Layout, theming and responsive rules
├── data.js      Site content (the file you edit)
├── script.js    Renders content, project filter, theme toggle
└── README.md
```

## Running locally

Open `index.html` in a browser. Alternatively, serve the folder with any static server:

```sh
python -m http.server 8000
```

Then visit http://localhost:8000.

## Configuration

Edit the `PORTFOLIO` object in `data.js`.

| Field | Description |
| --- | --- |
| `name`, `role`, `greeting`, `tagline`, `heroMeta` | Hero section. The name is also used for the nav logo and page title |
| `email` | Target of the contact button (`mailto:`) |
| `resume` | Path to a PDF, e.g. `"resume.pdf"`. Leave empty to hide the button |
| `socials` | List of `{ label, url }` links shown under the hero |
| `about`, `stats` | Paragraphs and headline numbers for the About section |
| `skills` | Groups of `{ group, items }` |
| `projects` | `{ title, subtitle, year, description, points, tags, stack, repo, live }`. Filter buttons are generated from `tags`; `stack` is shown on the card. `repo` and `live` may be empty |
| `certifications` | `{ title, issuer, date, description, url }` |
| `education` | `{ title, place, period, points }` for the timeline |

Other adjustments:

- **Colours:** change `--accent` and `--accent-2` in the `:root` block at the top of `styles.css`. Dark theme values are defined further down in the same file.
- **Page title and description:** update the `<title>` and `<meta>` tags in `index.html`. The title is also set from `name` and `role` at runtime.
- **Font:** Inter is loaded from Google Fonts. Remove the `<link>` tags in `index.html` to fall back to the system font stack.

## Deployment

The site is static, so no build command or output directory is needed on any platform.

### GitHub Pages

1. Push the files to a repository. Naming it `<username>.github.io` serves the site at the root domain.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.

The site is available at `https://<username>.github.io/` after the first deployment finishes.

### Vercel

1. Push the files to a Git repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Set the framework preset to **Other** and leave the build and output settings empty.

With the CLI, run `vercel --prod` from the project folder.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The layout relies on CSS `color-mix()` and `IntersectionObserver`. Browsers without `IntersectionObserver` show all content without animations.
