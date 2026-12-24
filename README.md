# iyergkris.github.io

Personal website for Gopal Iyer, hosted via GitHub Pages at [https://iyergkris.github.io/](https://iyergkris.github.io/).

## Built With

- [Jekyll](https://jekyllrb.com/) via `github-pages`
- HTML5 / Liquid templates
- SCSS (`_sass/` and `css/main.scss`)

## Repository Structure

- `_config.yml`: Site settings, section toggles, and social links.
- `_data/`: Structured YAML data files (`experience.yml`, `education.yml`, `patents.yml`, `publications.yml`, `links.yml`).
- `_layouts/`: Page layout (`resume.html`).
- `_includes/`: Reusable HTML partials (`head.html`, `icon-links.html`, `print-social-links.html`, SVG icons).
- `_sass/` & `css/`: Stylesheets.
- `js/`: Progressive enhancement for collapsible section tabs (`tabs.js`).
- `images/`: Profile photo.
- `index.html`: Entry point using the `resume` layout.

## Local Development

```bash
git clone https://github.com/iyergkris/iyergkris.github.io.git
cd iyergkris.github.io
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000` in your browser.

## License

[MIT License](LICENSE)
