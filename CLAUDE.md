# Notes for Claude

This repo is the GitHub Pages site for https://storyboard.hollyfilms.com (Holly Films client storyboards).

**Read and follow `AGENTS.md` before adding or changing anything.** It is the full protocol: structure, steps for new clients and versions, asset rules, dos and don'ts, verification and reporting.

Key points:

- All clients live in `storyboards/`, never in the repo root. One folder per client (`storyboards/<client-slug>-<12 random chars>`), one frozen `vN/` folder per version with its own `assets/`. Create them only with `scripts/new-client.sh` and `scripts/new-version.sh`.
- Never edit a published version; add a new one.
- Root `index.html` and `404.html` redirect to https://hollyfilms.com. Never list or link client folders anywhere.
- Every page keeps `noindex` and the `/_brand/brand.css` header (colours and fonts from thisisjoey/hollyfilmsv3, app/globals.css).
- Client folders can go straight to `main`; shared files (`_brand/`, `_template/`, `scripts/`, root files, docs) go through a pull request.
- Design: minimal, large text (20 px or more), no em dashes, leave out text that is not needed.
- Files under 25 MB, repo under 1 GB, nothing confidential (the repo is public).
