# Older versions of the English page

Saved on Sunday, November 29, 2026.

## Why this folder exists

On that day the English page `index-en.html` was reduced to four case
studies: Soggy Moggy, mind.set.play, Gourmet Invader, and Showroom Tango.
The projects Journey, Chest Quest, and Cognitio were removed from the page.

Nothing was deleted. This folder holds the complete earlier versions of the
page, so that every text, gallery, and video link stays reachable.

## What is in this folder

Each version is one HTML file and the stylesheet it had at that time.

| File | What it is | Projects in it |
|---|---|---|
| `1_live-version_2026-04-29.html` | The page as it was published on juliangomez.de on April 29, 2026. | All seven, in their original form. |
| `2_seven-projects_2026-11-29.html` | The reworked page before the three projects were shortened. Journey, Chest Quest, and Cognitio have their full texts, galleries, and videos. | All seven: four case studies and three long cards. |
| `3_short-list_2026-11-29.html` | The reworked page with the block "More Projects": one sentence and a GitHub link for each of the three projects. | All seven: four case studies and three short entries. |
| `4_four-case-studies_2026-11-30.html` | The reworked page of November 30, 2026, with the four case studies and the full sections About Me, Competencies, and Background, before these three were shortened. | Four case studies. |
| `5_about-me-at-top_2026-11-30.html` | The page of November 30, 2026, with About Me at the top, before it was rewritten and moved to the bottom. About Me holds the lines Foundation, Education, and Experience and the sentence about the CV. The four cards carry their categories. | Four case studies. |
| `6_stacked-cards_2026-12-01.html` | The page of December 1, 2026, in the layout with stacked cards and dropdowns, before the grid design with a light and a dark mode replaced it. The wording is content v1.5. The first screen holds the buttons "View Projects" and "Get in Touch"; the mail button of the contact section reads "Send Message". | Four case studies. |

The files with the ending `.css` belong to the HTML file of the same name.

## How to open a version

Double-click the HTML file. It opens in the browser with its pictures and
styles, as long as this folder stays inside the `portfolio` folder.

With the local preview running, the address is:
`http://127.0.0.1:8141/Archive/2026-11-29_english-page-versions/2_seven-projects_2026-11-29.html`

## What differs from the original files

Three lines in each HTML file were changed so that the file works from this
folder. Everything else is identical to the version in git; this was checked
when the files were saved.

- A line `<base href="../../">` was added after `<head>`. It lets pictures
  and scripts load from the site folder.
- The stylesheet link points to the stylesheet saved in this folder.
- The script link points to `main-old-layout.js` in this folder (changed on
  Tuesday, December 1, 2026). It is the script of the old layout, the file
  `js/main.js` as it stood at commit `7044d24`; it did not change between
  version 1 and version 6. From that day on the `js/main.js` of the site
  belongs to the grid design and no longer opens the dropdowns of these
  versions.

File 3 has one more difference. Its two card pictures were renamed in
`media/images/` later the same day, to follow the naming rule of that
folder. So file 3 uses its own copies, which lie in this folder:
`soggymoggy-menu-thumbnail.png` and `mindsetplay-wide-thumbnail.jpg`.

## Pictures and videos

No picture file was removed from `media/images/`. All pictures that the three
versions use are still there. The videos are hosted on Vimeo and are linked
from the pages.

## The same versions in git

Each version is also marked with a tag in the git history:

| Tag | Commit | Version |
|---|---|---|
| `archive/2026-04-29_live-version` | `243ed01` | File 1 |
| `archive/2026-11-29_seven-projects` | `c62c750` | File 2 |
| `archive/2026-11-29_short-list` | `6b23f14` | File 3 |
| `archive/2026-11-30_four-case-studies-full-sections` | `f738de7` | File 4 |
| `archive/2026-11-30_about-me-at-top` | `f583c56` | File 5 |
| `archive/2026-12-01_stacked-cards` | `7044d24` | File 6 |

To see the page of a version from git, without changing anything:

```bash
git show archive/2026-11-29_seven-projects:index-en.html
```

## Where the projects still appear

- The German page `index.html` was not reworked on that day. It still shows
  all seven projects.
- The live site juliangomez.de was not changed on that day.

## To bring a project back

Copy its block from file 2 (long version) or file 3 (short version) into
`index-en.html`. In file 2, Cognitio starts at the comment
`<!-- Featured Project: Cognitio -->`. Journey and Chest Quest start at
`<div class="project-mini">` inside the block
`<!-- Featured Project #2: Creative Production Range -->`.
