# Siam Shakil - Portfolio

Personal portfolio website built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages.

## Running locally

Preview the site on your machine before pushing changes.

### One-time setup

1. Install **Ruby + DevKit** (Windows): `choco install ruby -y`, then in a fresh terminal run `ridk install 3`.
   (Or download from [rubyinstaller.org](https://rubyinstaller.org/downloads/).)
2. Install the project's gems:
   ```powershell
   gem install bundler
   bundle install
   ```

### Start the dev server

From the project folder:

```powershell
bundle exec jekyll serve --livereload --force_polling
```

Then open **http://localhost:4000/**.

- Edit any file → Jekyll auto-rebuilds and the browser refreshes.
- Changes to `_config.yml` require a **server restart** (`Ctrl+C`, then rerun).
- Stop the server with `Ctrl+C`.

## Adding projects and articles

- **Articles on other sites**: add them to `_data/elsewhere.yml`; they are merged into Writing by date.
- **New project**: besides the text, set `summary`, `evidence`, `image`, `image_alt`, `image_w`, `image_h` in the front matter (used by the cards).

## Adding photos

Drop image files (`.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`) into `assets/photos/`.
They appear automatically on the [Photos](photos.html) page - no config or file list to maintain.

- **Order** is by filename, as text. Zero-pad numbers (`01.jpg`, `02.jpg` … `10.jpg`) or `10` sorts before `2`.
- **Alt text** (optional): add `"filename.jpg": "description"` to `_data/photos.yml`.
- **Thumbnails** are generated in CI by `scripts/make_thumbs.py` (into the gitignored `assets/photos/thumbs/`).
  Locally the gallery falls back to full-size images; to preview thumbnails, run `python scripts/make_thumbs.py` (needs `pip install pillow`).

## Gems

`Gemfile.lock` is committed so CI and local builds use the same gem versions. It lists both the
Windows and Linux platforms. After `bundle update`, keep Linux in it:

```powershell
bundle lock --add-platform x86_64-linux
```

## Project structure

| Path | Purpose |
|------|---------|
| `_config.yml` | Site config - name, role, links, collections |
| `index.html`, `projects.html`, `writing.html`, `photos.html` | Top-level pages |
| `_layouts/` | Page templates (default, post, project) |
| `_includes/` | Reusable fragments (head, nav, footer) |
| `_posts/` | Blog articles (`YYYY-MM-DD-title.md`) |
| `_projects/` | Project case studies |
| `_data/` | Structured data (skills, credentials, photo descriptions, outside articles) |
| `assets/` | CSS, photos, CV, images |

## Deployment

Pushing to `main` triggers the GitHub Actions workflow (`.github/workflows/jekyll.yml`),
which builds and publishes the site to GitHub Pages automatically.
