# Make the next project edit the right edit

This site is Hélder Mateus's portfolio. Several assistants will add projects to it. The change that looks right from one file has to be right for the drawer, the URL, and the page, or the owner has to review every edit by hand.

The prototype on this branch is that structure. Copy is unchanged. The checks below are what an assistant runs instead of guessing.

## What the repository is

The site is an ASP.NET Core 7 host with a Create React App client. The first commit, `edd97272`, is already that stack. There is no static HTML portfolio in the history. `Program.cs` falls back to `index.html`, and the pages are React components.

Three portfolio sections are real. Electrical, Computer, and Software are the drawer rows in `MainProjects.js` from `edd97272` onward. Computer lists Ogooué HVAC, Traffic, and Smart Home. Electrical and Software render the sentences `Electrical Content` and `Software Content`.

There are no GitHub issues. Pull requests 1, 2, and 3 have no review comments from hcm1989. Pull requests 4 through 7 are open agent branches from 22 October 2026 and also have no review comments.

## How a page is chosen

`App.js` sends `/` through the top bar in `NavMenu.js`. It sends `/main-projects` through the drawer in `MainProjects.js`, and before this branch it did that with a `selectedContent` string rather than a URL.

On current `master` the drawer strings are a second list, next to `AppRoutes.js`:

| Drawer label | What the panel mounts | URL, if any |
| --- | --- | --- |
| Ogooué HVAC | `OgooueHvac` | `/OgooueHvac`, and also the drawer with no URL change |
| Traffic | `Counter` | none in the drawer. `/counter` is a separate top-bar link |
| Smart Home | `FetchData` | none in the drawer. `/fetch-data` exists and is not linked |
| Electrical | the text Electrical Content | none |
| Software | the text Software Content | none |

Opening `/main-projects` starts on `counter`, so the first paint is the Create React App counter sample. That default is in `edd97272` and is still there in `8126d037`.

## Pitfalls that already happened twice

A class is listed here when the history shows it more than once, or when one mistake had to be repaired in more than one file.

### The project list is copied in several files

`edd97272` puts the drawer labels in `MainProjects.js`, the routes in `AppRoutes.js`, and the HVAC page in its own component. The import path is `projects/cumputer/OgooueHvac`. Renaming that folder meant editing the folder and both imports. The rename landed twice, because the menu branch and `master` had diverged. `f2c6a932` renames it on the menu branch. `a9ebb0a7` renames it on `master`. The same spelling fix, two branches, three files each time.

`/OgooueHvac` still renders the article inside the top bar, while the drawer shows the same article without changing the URL. An assistant that edits only the component, or only the drawer, or only the route, ships a half update.

### Template pages are labeled as projects

`edd97272` wires the label Traffic to `Counter` and the label Smart Home to `FetchData`. Both components are the Create React App sample. They are still wired that way at `8126d037`.

On 25 July 2025, `91b51e87` imports `FetchData` from `FetchData.css`. The client cannot compile that. `f2c6a932`, twenty-six minutes later, points the import back at `FetchData.js` and deletes the css file. The template was the file under the assistant's cursor, so the edit hit the wrong file.

### Placeholder text stayed in the HVAC page until the owner rewrote it

`f71b76f3` adds the HVAC article with both images using the alt text `Generic square placeholder with rounded corners`. `ce87645a` adds the same file again on the other branch, alt text included. The prose in that version also says `Ar Conditioning` and `it ots block diagram`. Those strings stay until `8126d037`, when the owner replaces the alt text, corrects the sentences, and adds the GitHub link. The page component was the only copy of the prose, so the correction was a component rewrite.

### CSS rules are repeated, and one copy wins by accident

`NavMenu.css` from `ff9b9e07` sets `html { font-size: 14px }` and 16px from 576px up. `MainProjects.css` from `edd97272` sets the same properties, with 16px from 768px up. Both files are in the client bundle, because `App.js` imports both screens. The later rule wins, so the drawer file's font-size does nothing at desktop width.

`10ba8d92` copies the navbar image rules into `MainProjects.css` and nests this selector a second time:

```css
.MuiDrawer paper[min-width="60px"] .MuiListItemText-root
```

The space makes it look for an element named `paper`. The drawer never has one. The same block also uses `.MuiDrawer-paper[min-width="60px"]`, and the drawer sets width in a style attribute, so the attribute selector matches nothing either. The JSX already hides the labels when the drawer is minimized. The CSS was a second attempt at the same job.

`.MuiListItemIcon-root { min-width: 30px !important }` in that file overrides the inline `minWidth: 'auto'` used when the drawer is minimized.

The Nu Html Checker reported no errors in the three CSS files. The override is a cascade fact, not a syntax error.

### `node_modules` was committed, and the ignore file arrived later

`edd97272` adds `node_modules` at the repo root. `git ls-files node_modules` on `master` lists 31052 files. `bdd2ce79` adds a root `.gitignore` that names `node_modules`. Git does not stop tracking files that are already committed, so the ignore line does not remove them. Pull request 7 deletes them from the index with `git rm --cached` and does not rewrite history. This branch does not repeat that deletion.

### Links that a status check calls healthy

`edd97272` sends Get in Touch to `/contact`. No route uses that path. With `Accept: text/html`, the dev server returns 200 and the React shell. The main area is empty. A checker that only looks at HTTP status reports success.

`FetchData.js` requests `weatherforecast`. `setupProxy.js` forwards that path to `http://localhost:62129` when the ASP.NET app is not running. The request does not finish. Smart Home and `/fetch-data` stay on `Loading...`. Against the static production build, the same path returns the SPA shell with status 200, which is still not the JSON the component expects.

### Images were added twice, and the page uses one of them

`edd97272` adds `IMG-20220508-WA0016_resized_1.jpg` and `IMG_20250718_100917_resized_1.jpg`. The home page and the HVAC page use those files. `b9f28cac` adds `IMG-20220508-WA0016_resized.jpg`. `ff9b9e07` adds `IMG_20250718_100917_resized.jpg` and `circuitCodeCraft.png`. `circuitCodeCraft1.ico` is in the first commit and is not referenced. Nothing in `src` points at the four unused files.

## Two structures

### One catalog module and a component per project

Pull requests 4, 5, and 6 already build this. `defineProject` in that branch rejects a template component, the slug `cumputer`, and the stock alt text. The drawer and the routes read one array in `catalog.js`.

That fixes the hand-synced list. It leaves the prose in `OgooueHvac.js`, so the next HVAC edit is still a React component, which is how the stock alt text and the typos survived until `8126d037`. It also puts every project in one module. A content pass and a code pass edit the same file. The branch hides Electrical and Software until a project exists, and it deletes Counter, FetchData, and the weather types. That changes what the screen shows. This prototype keeps those sentences and those samples on screen.

### One JSON file per project

This branch uses that shape. A project is a JSON file under `CircuitCodeCraft/ClientApp/src/content/projects/<section>/`. The section folders are `electrical`, `computer`, and `software`. `sections.json` holds the three section titles and the two placeholder sentences. `parseProject.mjs` rejects a file that does not match that shape. `loadProjects.js` reads every JSON file in the folder with `require.context`, and `App.js` builds the routes from that list. `ProjectArticle.js` is the only project renderer.

Adding Ogooué HVAC does not require a new component. Traffic and Smart Home stay on the counter and the weather sample through a `render` field. The parser allows that field only for the slugs `traffic` and `smart-home`. A new file that copies it fails the check, and the message says to write `blocks` instead.

The shared catalog file is the wrong shared state for assistants working at the same time. Each project file is independent. The drawer is a view of the directory.

Static HTML was the other shape people might reach for. The history never had it. The owner's edits from `f8384833` through `8126d037` are all in the React client. Replacing the client would discard that work to solve a data-ownership problem the JSON files already solve.

## What the prototype changes

Visible sentences are the same, including `Electrical Content`, `Software Content`, the counter sample, the weather sample, and the HVAC article. A text compare of the HVAC article, from the heading through the last sentence, matched the `master` rendering character for character.

These behaviors changed:

- `/OgooueHvac` renders inside the drawer. On `master` it renders inside the top bar. The article text is the same.
- Electrical and Software are real paths, `/main-projects/electrical` and `/main-projects/software`. The drawer used to switch them with component state.
- Clicking a Computer project sets the URL. Traffic is `/main-projects/traffic`. Smart Home is `/main-projects/smart-home`.
- Expanding the drawer no longer forces the panel back to the counter. `5a48926a` added that reset while moving the toggle to the bottom.
- The duplicate `html { font-size }` block and the unmatched drawer selectors are gone from `MainProjects.css`. At a 1280px viewport the root font size is still 16px, which is what `NavMenu.css` already applied.
- The four unreferenced public files are deleted.
- Heading tags and the logo link were adjusted so the validator can pass, without changing the words. The HVAC captions use `#b0bec5`, the same secondary color as the subtitle on that page. Bootstrap's `.figure-caption` gray was `#6c757d` on `#121212`, which axe measured at a contrast ratio of 3.99.
- Get in Touch still goes to `/contact`. The button color on the home page is still `#40c4ff` with white text. axe measures that pair at 1.98. It was left alone.

## Measurements

Both passes used the Create React App dev server at `https://localhost:3000`, Chrome headless, a 1280 by 900 viewport for axe and the Nu Html Checker, and Lighthouse's default mobile run. One Lighthouse run per URL. The bundle is the development bundle, so the performance score is not a production number. It moved by a few points between runs. The accessibility score moved with the markup fixes below.

The validator is vnu 26.10.12. Before, ten saved documents produced 36 errors and 2 warnings. After, the same ten routes produced 0 messages. The repeated errors were an `a` directly inside a `ul` (the second logo, `NavItem tag={Link}`), a `div` inside the `h1` (the portrait), skipped heading levels, and a MUI `ul` whose children were `div`s.

| Page | axe before | axe after |
| --- | --- | --- |
| `/` | color contrast, heading order, link name, list | color contrast on the Get in Touch button |
| `/main-projects` | button name, color contrast, list, missing h1, region twice | color contrast, missing h1. The panel is still the counter sample |
| `/OgooueHvac` inside the drawer | button name, color contrast twice, heading order, list, missing h1, region twice | none |
| Electrical | button name, list, missing h1, region twice | none |
| Smart Home | button name, list, region twice | none |

Lighthouse category scores, before then after:

| URL | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | 64, then 70 | 89, then 95 | 100, then 100 | 91, then 91 |
| `/main-projects` | 70, then 69 | 82, then 96 | 100, then 100 | 90, then 90 |
| `/OgooueHvac` | 65, then 68 | 88, then 100 | 96, then 96 | 91, then 91 |

Best practices stays at 96 on the HVAC URL because Lighthouse reports `image-aspect-ratio` for the width and height written on the figures (450 by 600, and 700 by 400). Those numbers are the ones from `8126d037`. They were not changed.

`node CircuitCodeCraft/ClientApp/scripts/check-rendered.js` against the production build fails on two items and reports no HTML errors:

- `/contact` renders an empty main.
- `/weatherforecast` returns the SPA shell rather than JSON.

Image requests and `https://github.com/hcm1989/Smart-HVAC-Energy-Management` return 200.

## What the checks enforce

`node CircuitCodeCraft/ClientApp/scripts/check-site.js` reads the JSON files through `parseProject.mjs` and fails when a project file is shaped wrong. The message names the file and the field. It also fails when source under `src` contains `cumputer`, the stock alt text, a component import from a css file, or `setSelectedContent`. It fails when a project title is hardcoded in a JS file, when `html { font-size }` appears outside `NavMenu.css`, when a public file is unreferenced, or when `App.js` or `NavMenu.js` links to a path that is not in the project files.

The same command replays four blobs and fails the run if the check does not catch them:

- `edd97272` `AppRoutes.js`, the `cumputer` import
- `f71b76f3` `OgooueHvac.js`, the stock alt text
- `91b51e87` `AppRoutes.js`, the `FetchData.css` import
- `edd97272` `MainProjects.js`, the `selectedContent` switch

`.github/workflows/site-check.yml` runs that command on pull requests. A second job builds the client and runs `check-rendered.js`, which saves each route, runs vnu, and requests images, external links, and `/weatherforecast`. That job fails until `/contact` and the weather request are resolved. The failure text names `Home.js` and `FetchData.js`.

`AGENTS.md` only records the choice the checks cannot make. Which section a project belongs in, and the rule against inventing a title, a paragraph, or alt text.

## Add a project

Create `CircuitCodeCraft/ClientApp/src/content/projects/<section>/<slug>.json`. Copy the blocks in `ogooue-hvac.json`. Set `slug`, `title`, `section`, `path`, and `order`. Use a real image under `public/images` and alt text that describes it. Run `node CircuitCodeCraft/ClientApp/scripts/check-site.js`.

## Decisions left for the owner

- Where Get in Touch should go. `/contact` has no page.
- Whether Traffic and Smart Home should keep the counter and the weather sample until real copy exists. The files `traffic.json` and `smart-home.json` are the only ones allowed to point at those samples.
- Whether the top bar should keep `/counter` and `/fetch-data`. Both still render the samples in the top bar, and the drawer shows the same samples at the project URLs.
- Whether to merge pull request 7, which stops tracking the 31052 `node_modules` files without rewriting history.
- Whether the Get in Touch button should change color. White on `#40c4ff` fails the contrast check at 1.98.
- Whether the figure width and height should stay 450 by 600 and 700 by 400. They trip Lighthouse's aspect-ratio audit and match the current page.
- Whether .NET 7 and Create React App stay. This branch does not upgrade either one. An unmerged note on pull request 6 also names SuperIntelligentHome, Mystique, and Sentinel. Those names are not in any owner commit, so this branch does not add them.
