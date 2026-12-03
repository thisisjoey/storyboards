# Agent protocol: publishing storyboards

Rules for any agent (Claude, Codex, Cursor, scripts) that adds or changes content in this repo.
This repo is the live site **https://storyboard.hollyfilms.com** (GitHub Pages, deploys from `main` in about a minute).
Every push to `main` is visible to clients. Work carefully and follow the steps in order.

---

## 1. How the site is organised

```
storyboards/                              ALL client folders live here, nothing else
└── <client-slug>-<12 random chars>/      one folder per client, e.g. acme-k7f3x9q2m4wb/
    ├── index.html                        version list (copied from _template/client, never edit per client)
    ├── versions.json                     built by the scripts, never edit by hand
    ├── v1/                               one folder per version, never renamed or reused
    │   ├── index.html, style.css, app.js
    │   ├── storyboard.js                 the content of a template storyboard
    │   ├── version.json                  {"date": "...", "note": "..."}
    │   └── assets/                       videos, images, audio for this version only
    └── v2/ ...
```

The repo root holds only shared files. Client folders never go in the root, so the repo stays clean however many clients there are.

Shared files (change only through a pull request, see section 5):
`index.html`, `404.html`, `robots.txt`, `.nojekyll`, `CNAME`, `_brand/`, `_template/`, `scripts/`, `README.md`, `AGENTS.md`, `CLAUDE.md`.

Links given to a client:
- All versions: `https://storyboard.hollyfilms.com/storyboards/<client-folder>/`
- One version: `https://storyboard.hollyfilms.com/storyboards/<client-folder>/vN/`

---

## 2. Protocol: new client

1. Pull the latest `main` first.
2. Check the client does not already have a folder: `ls -d storyboards/<client-slug>-*`. If it does, add a version instead (section 3).
3. Run `scripts/new-client.sh "Client Name" "Short note"`. Never invent the folder name yourself; the script makes the random id.
4. Fill in `v1/` (section 4).
5. Verify (section 6).
6. Commit and push to `main` (section 7).
7. Give the user both links from the script output.

## 3. Protocol: new version for an existing client

1. Pull the latest `main`.
2. Find the client folder: `ls -d storyboards/<client-slug>-*`. If more than one matches, ask the user which one.
3. Run `scripts/new-version.sh <client-folder> "What changed"`. It copies the latest version without assets.
   Add `--with-assets` only if most assets carry over unchanged.
4. Edit only the new `vN/` folder (section 4).
5. Verify, commit, push, and give the user the new version link and the client page link.

## 4. Filling a version

Two allowed styles:

- **Template:** edit `storyboard.js` only. Fields per frame: `time`, `title`, `text`, `vo`, `media`.
  `media` points to `assets/<file>`; `.mp4 .webm .mov .m4v` play as muted looping video, anything else shows as an image, `""` shows a placeholder.
- **Custom HTML:** replace `index.html`, `style.css`, `app.js` and `storyboard.js` with your own files.
  Keep `version.json`. Keep these in `<head>`:
  ```html
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" href="/_brand/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/_brand/brand.css">
  ```
  and the `hf-nav` header with the logo and an "All versions" link to `../` (copy it from `_template/version/index.html`).

Asset rules:

- Name files in order: `01.mp4`, `02.jpg`, `03.mp4` ... Lowercase, no spaces.
- Video: H.264 MP4, no audio unless the client must hear it, 1280 px wide (1920 only if detail matters), loops of a few seconds.
  ```bash
  ffmpeg -i input.mov -an -vf scale=1280:-2 -c:v libx264 -preset veryfast -crf 26 -movflags +faststart 01.mp4
  ```
  Add `-c:a aac -b:a 128k` and drop `-an` if sound is needed.
- Images: JPG at 1600 px wide or less (PNG only for flat graphics or transparency).
  ```bash
  ffmpeg -i frame.png -vf scale=1600:-2 -q:v 4 02.jpg
  ```
- Size budget: each file under 25 MB (hard limit 100 MB, GitHub warns from 50 MB), each version under 150 MB, whole repo under 1 GB.
- To reuse a file from an earlier version without duplicating it, point to it: `media: "../v1/assets/03.mp4"`.

Writing rules (Holly Films style):

- Minimal. Short lines. Leave out any text that is not needed.
- Large text: body 20 px or more. Never shrink text to fit; cut words instead.
- No em dashes in any text.
- English unless the user says otherwise.

---

## 5. Dos and don'ts

### Do

- Use the scripts for every new client and version.
- Treat every published version as frozen. Changes always go in a new version.
- Keep each client's files inside that client's folder, under `storyboards/`.
- Check the whole site still redirects wrong links to hollyfilms.com after any change to shared files.
- Use one commit per client update with a clear message (section 7).
- Tell the user exactly which links changed.
- Ask the user when the client, the version or the content is unclear. A wrong push is visible to a client.

### Don't

- Don't edit, rename, delete or overwrite an existing `vN/` folder, or an existing client folder. Exception: the user explicitly asks (for example to fix a typo they point at, or to remove a finished project).
- Don't create client folders by hand or with a guessable name (no `acme/`, `acme-v2/`, `test/`).
- Don't put client folders, assets or test pages in the repo root or anywhere outside `storyboards/`.
- Don't link, list or mention one client's folder in another client's pages, in the root pages, in `404.html` or in README examples.
- Don't add a client list, sitemap, index of folders or search page anywhere.
- Don't change `index.html`, `404.html`, `robots.txt`, `.nojekyll` or `CNAME` at the root. Deleting `CNAME` takes the domain offline.
- Don't remove `noindex` from any page.
- Don't edit `versions.json` by hand; run `scripts/rebuild-index.sh <client-folder>`.
- Don't add analytics, trackers, chat widgets, forms or any external script. The only allowed external request is Google Fonts in `_brand/brand.css`.
- Don't commit confidential material: contracts, invoices, prices, passwords, API keys, unreleased client data marked confidential. The repo is public.
- Don't commit source files: `.aep`, `.prproj`, `.psd`, `.fig`, `.cv`, raw camera files, ZIPs. Only the exported assets the page shows.
- Don't push directly to `main` for shared files. Open a pull request for `_brand/`, `_template/`, `scripts/`, root files and docs.
- Don't force push, rewrite history or delete branches on `main`.
- Don't change the template in a way that alters already published versions. Each version keeps its own copy of `style.css` and `app.js` for this reason.

---

## 6. Verify before pushing

Run from the repo root:

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765/storyboards/<client-folder>/` and the new `vN/` and check:

- [ ] Version list shows the new version marked Latest, with the right date and note.
- [ ] Every frame loads: no broken images, videos play, no console errors.
- [ ] Logo header and "All versions" link work.
- [ ] Text is large, short and has no em dashes.
- [ ] `grep -L 'noindex' storyboards/<client-folder>/index.html storyboards/<client-folder>/v*/index.html` prints nothing.
- [ ] `du -sh storyboards/<client-folder>/vN` is within budget and no single file is over 25 MB:
      `find storyboards/<client-folder> -size +25M`
- [ ] `git status` shows changes only inside `storyboards/<client-folder>/`.

## 7. Commit, push, report

Commit messages:

```
Add <client-folder> v1: <note>
Add <client-folder> v3: <note>
Remove <client-folder> (project finished)
```

Push to `main`, then confirm the deploy:

```bash
gh api "repos/thisisjoey/storyboards/actions/runs?per_page=1" --jq '.workflow_runs[0] | .status+" "+(.conclusion//"")'
```

Wait for `completed success` (about a minute), then report to the user:

- Client page link
- New version link
- What was added, in one line

## 8. Removing a project

Only when the user asks. Delete the whole `storyboards/<client-folder>/` in one commit (`Remove <client-folder>`), push, and confirm the old links now redirect to hollyfilms.com.
Git history keeps the files; if they must be gone completely, tell the user it needs a history rewrite and leave that decision to them.
