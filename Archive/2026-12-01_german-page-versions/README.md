# Older versions of the German page

Saved on Tuesday, December 1, 2026.

## Why this folder exists

On that day the German page `index.html` was rebuilt in the grid design
with a light and a dark mode. Its wording became a translation of the
English page `index-en.html`, with the same four case studies: mind.set.play,
Soggy Moggy, Gourmet Invader, and Showroom Tango.

Nothing was deleted. This folder holds the complete earlier German page,
so that every text, gallery, and video link stays reachable. It is the
only place where the German texts of Journey, Chest Quest, and Cognitio
and the sections "Was ich mache", "Kompetenzbereiche", and "Hintergrund"
still stand.

## What is in this folder

| File | What it is | Projects in it |
|---|---|---|
| `1_seven-projects_2026-12-01.html` | The German page as it stood until December 1, 2026, in the old layout with dropdowns. Its text is older than the rework of the English page. | All seven: Soggy Moggy, mind.set.play, Cognitio, and the block with Journey, Gourmet Invader, Chest Quest, and Showroom Tango. |
| `1_seven-projects_2026-12-01.css` | The stylesheet of that page. | |
| `main-old-layout.js` | The script of that page. | |

## How to open the version

Double-click the HTML file. It opens in the browser with its pictures and
styles, as long as this folder stays inside the `portfolio` folder.

With the local preview running, the address is:
`http://127.0.0.1:8141/Archive/2026-12-01_german-page-versions/1_seven-projects_2026-12-01.html`

## What differs from the original file

Three lines of the HTML file were changed so that the file works from this
folder. Everything else is identical to the version in git; this was checked
when the file was saved.

- A line `<base href="../../">` was added after `<head>`. It lets pictures
  load from the site folder.
- The stylesheet link points to the stylesheet saved in this folder.
- The script link points to the script saved in this folder.

## The same version in git

| Tag | Commit | Version |
|---|---|---|
| `archive/2026-12-01_german-seven-projects` | `7044d24` | File 1 |

To see the page from git, without changing anything:

```bash
git show archive/2026-12-01_german-seven-projects:index.html
```

## Related

The older versions of the English page are in
`Archive/2026-11-29_english-page-versions/`.
