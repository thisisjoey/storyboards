# Holly Films storyboards

> Agents and scripts publishing here: follow [AGENTS.md](AGENTS.md).

Client storyboards, served at **https://storyboard.hollyfilms.com** with GitHub Pages.
hollyfilms.com itself stays on Vercel; only the `storyboard` subdomain points here (CNAME in Vercel DNS).

## Structure

```
/
├── index.html            Redirects to hollyfilms.com
├── 404.html              Any wrong link redirects to hollyfilms.com
├── robots.txt            Keeps everything out of search engines
├── .nojekyll             Serve files as they are (no Jekyll build)
├── CNAME                 storyboard.hollyfilms.com (set by GitHub, do not delete)
├── _brand/               Logo, favicon and brand.css (fonts and colours from hollyfilms.com)
├── _template/
│   ├── client/           Client page that lists all versions
│   └── version/          Starter storyboard (index.html, style.css, app.js, storyboard.js, assets/)
├── scripts/              Helpers to create clients and versions
└── storyboards/         All clients live here, so the repo root stays clean
    └── <client>-<random>/    One folder per client, e.g. initia-risk-k7f3x9q2m4wb
        ├── index.html        Lists the versions (reads versions.json)
        ├── versions.json     Built by the scripts
        ├── v1/
        │   ├── index.html    The storyboard
        │   ├── storyboard.js Content of the template storyboard
        │   ├── version.json  Date and note for this version
        │   └── assets/       Videos, images, audio for this version
        └── v2/ ...
```

Links you send to a client:

- All versions: `https://storyboard.hollyfilms.com/storyboards/<client-folder>/`
- One version: `https://storyboard.hollyfilms.com/storyboards/<client-folder>/v2/`

The random part of the folder name (12 characters) is what keeps a client from finding other clients.
Wrong or incomplete links never show a folder list: GitHub Pages serves `404.html`, which sends the visitor to hollyfilms.com.
The bare subdomain, `/storyboards/` and `/_template/` also redirect there. Never link client folders from anywhere public.

## New client (terminal, from the repo folder)

```bash
scripts/new-client.sh "Initia Risk" "First draft"
```

Creates `storyboards/initia-risk-xxxxxxxxxxxx/` with `v1/` inside and prints the links.

## New version

```bash
scripts/new-version.sh initia-risk-xxxxxxxxxxxx "Changes after call on 5 Dec"
```

Copies the latest version's files (not its assets) into the next `vN/`. Add `--with-assets` to copy the assets too.
To reuse an old video without duplicating it, point at it: `media: "../v1/assets/03.mp4"`.

Then commit and push. The site updates in about a minute.

## Editing a storyboard

Two ways, both fine:

1. **Template:** edit `storyboard.js` (client, title, frames with `time`, `title`, `text`, `vo`, `media`) and drop files in `assets/`.
2. **Custom:** replace the version folder's contents with your own HTML, CSS and JS. Keep `version.json` and add
   `<meta name="robots" content="noindex, nofollow">` in the `<head>`.

## Without the terminal (github.com)

1. Copy the folder name pattern: `clientname-` plus 12 random letters/numbers.
2. **Add file → Create new file**, name it `storyboards/clientname-abc123def456/v1/index.html`, paste a storyboard.
3. **Add file → Upload files** inside `v1/assets/` for videos.
4. Copy `_template/client/index.html` to the client folder and create `versions.json` like:
   ```json
   { "client": "Client Name", "versions": [ {"id": "v1", "date": "2026-12-03", "note": "First draft"} ] }
   ```

## Branding

All pages load `/_brand/brand.css`: cream background, black top bar with the coral line, Inter for text and Syne for headings,
the same as hollyfilms.com. Change colours there and every storyboard follows. Custom storyboards can use it too:
`<link rel="stylesheet" href="/_brand/brand.css">` plus the `hf-nav` header from the template.

## Limits

- Browser upload on github.com: max **25 MB** per file. With git or GitHub Desktop: max **100 MB** per file.
- Whole site: max **1 GB**. Export videos as H.264 MP4, around 1080p, and delete old client folders when a project ends.
- Bandwidth: soft limit 100 GB per month.
- The repo is public, so anyone who finds github.com/thisisjoey/storyboards can see the folder names. Fine for non-sensitive work; for full privacy, move the files to a private repo and deploy from a public one with GitHub Actions.
