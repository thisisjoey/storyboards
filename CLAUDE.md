# Notes for Claude

This repo is the GitHub Pages site for https://storyboard.hollyfilms.com (Holly Films client storyboards).

- One folder per client, named `<client-slug>-<8 random chars>`. Inside: `index.html` (version list), `versions.json`, and `v1/`, `v2/`, ... Each version has its own `assets/`.
- Create clients and versions with `scripts/new-client.sh` and `scripts/new-version.sh`; run `scripts/rebuild-index.sh` after manual changes to version folders.
- Never list or link client folders from the root `index.html`, `404.html` or README examples with real slugs.
- Every page needs `<meta name="robots" content="noindex, nofollow">`.
- Do not delete `CNAME`, `.nojekyll` or `robots.txt`.
- Old versions are a record of what the client saw: do not edit them, create a new version instead.
- Design: minimal, large text (body 20px or more), leave out text that is not needed.
- Keep files under 100 MB and the repo under 1 GB.
