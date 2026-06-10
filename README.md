# Eva Fire Protection — Website

Marketing website for **Eva Fire Protection Pty Ltd**, a family-owned fire protection service based in Lakemba, Sydney, NSW. Static, multi-page site with photo sliders, built with plain HTML, CSS and vanilla JavaScript — no build step or framework required.

🔗 Live site: [www.evafireprotection.com.au](https://www.evafireprotection.com.au)

## Pages

| File | Page |
|------|------|
| `index.html` | Home — hero photo slider, intro, service cards, why-us |
| `services.html` | Our Services — slider, maintenance & inspection schedule, sectors |
| `fire-safety-testing.html` | Why fire safety testing matters + types of fire safety measures |
| `about.html` | About & Why Us |
| `contact.html` | Contact details + enquiry form |

## Shared assets

- `style.css` — all styling (light theme: white/off-white surfaces, red `#d92e1e` accent)
- `app.js` — photo slider (autoplay, arrows, dots, swipe), mobile menu, demo form handler

## Project structure

```
.
├── index.html
├── services.html
├── fire-safety-testing.html
├── about.html
├── contact.html
├── style.css
├── app.js
├── README.md
└── LICENSE
```

> All files must stay in the **same folder** — the HTML references `style.css` and `app.js` by relative path.

## Run locally

No build tooling needed. Either open `index.html` directly in a browser, or serve the folder:

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy with GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose your branch (e.g. `main`) and the `/ (root)` folder.
4. Save. Your site publishes at `https://<username>.github.io/<repo>/`.

## Photos

The sliders and section images load from the live `evafireprotection.com.au` media library. To use your own files instead, replace the `src` URLs inside each `<div class="ph">…</div>`. Every image has a CSS gradient fallback, so the layout stays intact if an image fails to load.

## Contact form

The form on `contact.html` is a front-end demo. To receive enquiries, connect it to a form handler (e.g. [Formspree](https://formspree.io), [Netlify Forms](https://docs.netlify.com/forms/setup/), or your own backend) by wiring up the submit button in `app.js`.

## Editing tip

The HTML pages share an identical header and footer. They were generated from a template, so when you change navigation, contact details or the footer, apply the same edit across all five files to keep them in sync.

## Credits

Developed by [Energy & AI Engineering Consulting — EnergyAISolutions](https://energyaisolutions.com.au/).

## License

Released under the [MIT License](LICENSE).
