# Ziona Goes to Mexico CIEE

A scrolling story page for Ziona Cutliff's sponsorship outreach. Ziona, 16, from the Bronx, was accepted to CIEE's Culinary Arts & Mexican Culture summer program in Mérida, Mexico, on a partial scholarship. The page tells her story in her own words and shows what is left to raise.

## Sections

1. Personal Statement / Connection
2. Expenses Breakdown
3. CIEE (The Opportunity)
4. Outreach (Solutions and Sponsorship Roles)

## Files

| File | What it holds |
|---|---|
| `index.html` | All the words and the order of the photos. Edit this file to change text. |
| `style.css` | Colors, fonts and layout. The colors are listed at the top. |
| `base.css` | Browser reset. Rarely needs editing. |
| `app.js` | Swaps the photo as you scroll, fills the progress line, draws the expenses bar. |
| `assets/img/` | The photos, resized for the web. |
| `SOURCES.txt` | Where the words, facts and photos came from. Kept in the repository only; it does not appear on the page. |

## How to edit in the browser

1. Open `index.html` on GitHub and click the pencil icon.
2. Change the words between the tags. Each section starts with a comment line such as `01 PERSONAL STATEMENT / CONNECTION`.
3. Click "Commit changes". If GitHub Pages is on, the live page updates in about a minute.

To change the numbers, edit the amounts in the `02 EXPENSES BREAKDOWN` section and in the sponsorship roles list in section 04. The bar widths are each line's share of the total, written as `--w:` percentages.

To swap a photo, upload the new file to `assets/img/` and change the file name in the matching `<img>` line. Update the `alt` text so it describes the new photo.

## Publishing with GitHub Pages

The page is plain HTML, so there is nothing to build. In the repository, go to Settings, then Pages, choose "Deploy from a branch", pick `main` and `/ (root)`, and save. On a free GitHub account the repository has to be public for Pages to work.
