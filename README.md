# jackmcniel.github.io

My academic website: one page, built with [Quarto](https://quarto.org) and published free by GitHub Pages at <https://jackmcniel.github.io>.

## What's in here

| File | What it does |
| --- | --- |
| `index.qmd` | All the text on the page, in Markdown. **You'll edit this most.** |
| `custom.scss` | How the site looks. Colors, fonts, sizes, and spacing are settings at the top. |
| `images/` | Your photo and the project images. |
| `files/cv.pdf` | Your CV. |
| `_quarto.yml` | Site-wide Quarto settings. |
| `scroll-spy.js` | Highlights the link for the section you're reading. |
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

Open `index.qmd`, change the words, and save. Some things you'll see in it:

- `**bold**` makes bold text, and `[words](https://example.com)` makes a link.
- For a link to another website, add `{target="_blank" rel="noopener"}` right after it so it opens in a new tab.
- Lines starting with `:::` mark the start and end of a layout block. Edit what's between them and leave the `:::` lines alone.
- A backslash (`\`) at the end of a line starts a new line.

To add a publication or job, copy an existing entry, including the blank line after the date and the four-space indent, and change the text:

```markdown
2027

:   **Title of the paper**\
    First Author, [Jack McNiel]{.underline}, Last Author\
    [Name of the venue]{.details}
```

## Add your photo and project images

1. Export the image at about twice its display size so it looks sharp:

   | Image | Shape | Export size |
   | --- | --- | --- |
   | Your photo | 4:5, upright | 400 × 500 pixels or larger |
   | Project images | 3:2, sideways | 240 × 160 pixels or larger |

   Use JPG for photos and PNG for screenshots or charts. Aim for under 300 KB each. Other shapes work, but the edges get cropped.

2. Put the file in `images/`, for example `images/headshot.jpg`.
3. In `index.qmd`, change the old file name to the new one, for example `images/headshot.svg` to `images/headshot.jpg`.
4. For project images, also rewrite the `fig-alt` text to describe the picture. Screen readers read it aloud.

## Update your CV

Replace `files/cv.pdf` with your own PDF. Keep the same file name and the link keeps working.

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

"Last updated" in the footer is automatic. It shows the date of your last commit that changed `index.qmd`.

## TODO: placeholders to replace

Search `index.qmd` for `[` to find the bracketed ones. Square brackets are also used for links, so look for the phrases below.

**Links**

- [ ] Email: `EMAIL@example.com`
- [ ] LinkedIn: `YOUR-HANDLE`
- [ ] David Uttal's website: the `#` in `[David Uttal](#)`
- [ ] Controller to Cognition PDF: the `#` in `[PDF](#)`

**About**

- [ ] `[One line on PhD plans.]`
- [ ] Your photo: `images/headshot.svg`

**Research**

- [ ] Reddit project image: `images/project-reddit.svg`, plus its `fig-alt` text
- [ ] Projecting the Public image: `images/project-projecting-the-public.svg`, plus its `fig-alt` text
- [ ] Projecting the Public description: `[One or two sentences on the question and finding.]`
- [ ] Projecting the Public publication: `[full title]`
- [ ] Controller to Cognition: `[Year]`, `[full title]`, `[Authors, in order]`, and `[Venue]`

**Experience**

- [ ] Midwest Uncertainty Collective: `[Year]`
- [ ] Spatial Thinking and Representations Lab: `[Year]`
- [ ] Teaching Assistant: `[Years]`
- [ ] Wipfli: `[Years]`
- [ ] Redwood Literacy: `[Years]`, `[Role]`, and `[One line on the product you developed]`

**Files**

- [ ] Your CV: `files/cv.pdf`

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

6. **Update the site's address.** In `_quarto.yml`, change `site-url` to `https://jackmcniel.com`, then commit and push.

The old address, jackmcniel.github.io, will forward to the new one.
