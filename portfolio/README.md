# Cheng Wai Chun

A static personal site for Cheng Wai Chun (KK). English is the default. A control on the page switches the copy to Traditional Chinese as used in Hong Kong.

There is no build step, no backend, and no analytics.

## Preview locally

From this directory:

```bash
python3 -m http.server 47321
```

Then open [http://127.0.0.1:47321](http://127.0.0.1:47321).

Any other static file server is fine. Open `index.html` directly in a browser only if you do not need the language preference to persist; the page itself still renders.

## GitHub Pages

This directory is the personal site on the GitHub Pages user site. After review it is served at [https://kkchengg.github.io/portfolio/](https://kkchengg.github.io/portfolio/). Styles, script, and fonts use relative paths, so they resolve under `/portfolio/` rather than the site root. `.nojekyll` is in this directory and at the repository root, so Pages does not run Jekyll. The repository root stays the existing tools page.

## Page

One page, in this order:

- Intro
- About
- Work
- Projects, each with a short description, a few points, dates, and tech
- Skills
- AI-assisted engineering
- Education, including the IVE diplomas and a short certificate list
- Also (part-time library support, and health-worker registration)

Copy comes from the verified facts supplied for this site. Phone, email, postal address, a photograph, and profile links are not on the page.
