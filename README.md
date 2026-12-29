# sangbeenpark.github.io

Personal academic homepage. Plain HTML, CSS and a small script; no build step.
GitHub Pages serves the root of `main`, usually within a minute of a push.

| File | Content |
| --- | --- |
| `index.html` | About, research, four latest news items, publications |
| `news.html` | Full news list, newest first |
| `presentations.html` | Talks and posters, with slides, video and poster |
| `writing.html` | Essay pages and PDF |
| `vitae.html` | Abbreviated CV |
| `contact.html` | Contact details |
| `style.css`, `site.js` | Styles; schematic switch and page viewer |

## Editing

- News: add an item to the top of `news.html`, and keep the four latest in `index.html`.
- CV: replace `CV.pdf` (same file name) and update `vitae.html`.
- The profile panel and menu are repeated in every HTML file; change all six together.
- Page viewer: a link with `data-pages="a.jpg b.jpg"` opens those pictures in the page. Its `href` is the PDF used when scripts are off.
- After changing `style.css` or `site.js`, change the `?v=` value in every HTML file so that browsers load the new version.

Everything in this repository is public. Remove phone numbers, unpublished results and personal data before adding a file.
