# jackmcniel.github.io

My academic website, built with [Quarto](https://quarto.org) and published free by GitHub Pages at <https://jackmcniel.github.io>.

## What's in here

| File | What it does |
| --- | --- |
| `index.qmd` | The About page: photo, bio, and news. **You'll edit this most.** |
| `experience.qmd` | The Experience page: research, professional, and teaching. |
| `_sidebar.qmd` | The left column, shared by every page: name, page links, email, CV, and LinkedIn. |
| `cv.qmd` | Stand-in page for the CV link until the PDF is ready. |
| `custom.scss` | How the site looks. Colors, fonts, sizes, and spacing are settings at the top. |
| `404.qmd` | The "Page not found" page. |
| `images/` | Your photo, the tab icon, the link-preview picture, and images for the saved research projects. |
| `_research-section.md` | Research project descriptions, saved for later. Not on the site. |
| `_quarto.yml` | Site-wide Quarto settings. |
| `links.js` | Makes the email address clickable while hiding it from spam bots, and tells screen readers which links open in a new tab. |
| `.github/workflows/publish.yml` | Tells GitHub how to build and publish the site. |
| `.gitignore` | Lists files Git should ignore, such as the built site. |

## Preview the site on your Mac

In Terminal:

```bash
cd ~/repos/jackmcniel.github.io
quarto preview
```

The site opens in your browser and refreshes each time you save a file. Press Control+C in Terminal to stop.

The `quarto` command is a shortcut to the copy of Quarto inside the Positron app. If you ever remove Positron, install Quarto from <https://quarto.org/docs/get-started/>.

## Edit the text

Open `index.qmd` (About) or `experience.qmd` (Experience), change the words, and save. Some things you'll see in them:

- `**bold**` makes bold text, and `[words](https://example.com)` makes a link.
- For a link to another website, add `{target="_blank" rel="noopener"}` right after it so it opens in a new tab. Screen readers are told so automatically.
- Lines starting with `:::` mark the start and end of a layout block. Edit what's between them and leave the `:::` lines alone.
- Use a conference's short name, and add `.nowrap` and its full name to the link so the name and year stay on one line: `[MPA 2027](https://midwesternpsych.org/){.nowrap title="Midwestern Psychological Association" target="_blank" rel="noopener"}`.
- A backslash (`\`) at the end of a line starts a new line.

To add a news item, copy an existing one, including the blank line after the date and the spaces after the colon. Newest goes first. Keep it to one plain sentence; links are fine.

```markdown
Sep 2026

:   Started my honors thesis with [Matthew Kay](https://www.mjskay.com){target="_blank" rel="noopener"}.
```

To add a job, copy a whole block in `experience.qmd`, from `:::: {.group}` to the closing `::::`, and change the text:

```markdown
:::: {.group}
[Organization]{.details}

2027

:   **Your role**
::::
```

To add something in regular weight after the role, such as an advisor, put it after the closing `**`.

If you have another role at the same organization, or another term of teaching, add its date and title inside the existing block instead. Newest goes first.

## Add a page

1. Copy `experience.qmd` to a new file, such as `projects.qmd`, and change its `pagetitle`, `description`, and text.
2. In `_quarto.yml`, add the new file under `render:`. Then add `current-projects: "false"` next to the two `current-` lines.
3. At the top of the new file, replace the `current-experience` line with `current-projects: page`. This highlights its link.
4. In `_sidebar.qmd`, copy the Experience line in the page links and change all the names in it to match.

## Change your email address

In `_sidebar.qmd`, find the line with `data-user` and `data-domain`. Change the part before the @ in `data-user`, the part after it in `data-domain`, and the spelled-out text people see. Never write the whole address with an @ anywhere in this repository, since spam bots look for that. `links.js` joins the two halves when someone clicks.

## Change your photo

1. Export it as a JPG, upright in a 4:5 shape, at 400 × 500 pixels or larger. That's twice its size on the page, so it looks sharp. Aim for under 300 KB. Other shapes work, but the edges get cropped.
2. Save it in `images/` as `headshot.jpg`, replacing the old one.

## Change the tab icon, link preview, or site description

- **Tab icon:** `images/mii-32.png` (32 × 32 pixels) and `images/mii-180.png` (180 × 180, for phone home screens). Both are the face from `images/mii.png`, cropped. `_quarto.yml` points to them.
- **Link preview:** `images/og-card.png` (1200 × 630) is the picture shown when someone shares the site. It says what you do, so replace it if that changes.
- **Description:** the `description` line in `_quarto.yml` is what search engines and link previews show. A page can have its own at the top of its file, as `experience.qmd` does.

To replace a picture, save the new one under the same name and size. Other sites keep old previews for a while.

## Bring back the research projects

An introduction and two project descriptions are saved in `_research-section.md`. Quarto skips files that start with an underscore, so they aren't on the site. To show them in the Research section, add this line to `experience.qmd`, with a blank line above and below it, just before the `PROFESSIONAL` comment:

```markdown
{{< include _research-section.md >}}
```

The project images are still in `images/` and will publish again with the projects. They're placeholders, so replace them with your own: 3:2, sideways, 240 × 160 pixels or larger. Update the file names and the `fig-alt` descriptions in `_research-section.md`. Screen readers read those descriptions aloud.

## Swap in your CV

The CV icon at the bottom of the left column goes to `cv.qmd`, a stand-in page that says the CV is in progress and asks search engines not to list it. When the PDF is ready:

1. Create a folder called `files` and put your PDF in it as `cv.pdf`.
2. In `_sidebar.qmd`, change `(cv.qmd)` to `(files/cv.pdf)`. It's near the end of the long line that draws the CV icon; leave the rest of that line alone.
3. In `_quarto.yml`, delete the line `- cv.qmd` under `render:`, and add this line under `resources:`, lined up with `- links.js`:

   ```yaml
       - files/cv.pdf
   ```

4. Delete `cv.qmd`.

## Publish your changes

Pushing to the `main` branch publishes the site. In Terminal:

```bash
cd ~/repos/jackmcniel.github.io
git add -A
git commit -m "Describe what you changed"
git push
```

If you prefer an app, GitHub Desktop does the same: choose File → Add Local Repository, pick this folder, then commit and push from there.

GitHub rebuilds the site in a minute or two. The repository's **Actions** tab shows progress: a green check means it's live. A red X means the build failed and the old version is still up; click the run to see why.

## Later: connect jackmcniel.com

Do these in order. Verifying first stops anyone else from claiming your domain on GitHub.

1. **Buy the domain** from a registrar if you haven't already.

2. **Verify it in your GitHub account.** Click your profile picture → **Settings** → **Pages** → **Add a domain**, and enter `jackmcniel.com`. GitHub shows you a TXT record. Add it in your registrar's DNS settings, wait for it to take effect, then click **Verify**. Leave that record in place for good.

3. **Enter the domain in this repository.** Go to the repository's **Settings** → **Pages** → **Custom domain**, type `jackmcniel.com`, and click **Save**.

4. **Add DNS records at your registrar.** Remove any "parking" records already there for `@` or `www`, then add:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `jackmcniel.github.io` |

   `@` means the bare domain. Before you start, compare these with [GitHub's current list](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

5. **Wait, then turn on HTTPS.** DNS changes can take up to a day. When the Pages settings show the DNS check passed, tick **Enforce HTTPS**.

6. **Update the site's address.** In `_quarto.yml`, change `site-url` to `https://jackmcniel.com`, then commit and push. Link previews and the sitemap use this address, so don't skip it.

The old address, jackmcniel.github.io, will forward to the new one.
