# Daniel Castillo — Resume site

A static, single-page resume built with plain HTML, CSS and JavaScript. No framework, no build step, no database.

## Edit the content

Everything shown on the page lives in [`js/data.js`](js/data.js). Change it, commit, push — the site redeploys.

To show your phone number on the public site, set `contact.phone` in `js/data.js`.
To update the downloadable PDF, replace `assets/Daniel_Castillo_Resume.pdf`.

## Run locally

Just open `index.html` in your browser — no server needed.

## Deploy to GitHub Pages

1. Create a repository on GitHub (e.g. `danicastillodev.github.io` for a root URL, or any name like `resume`).
2. Push this folder to the `main` branch.
3. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The workflow in `.github/workflows/pages.yml` publishes the site on every push to `main`.
It will be live at `https://danicastillodev.github.io/` (or `https://danicastillodev.github.io/<repo-name>/`).
