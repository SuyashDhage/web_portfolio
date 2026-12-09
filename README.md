# Suyash Dhage · IT Support Engineer Portfolio

An animated, story-driven portfolio for an IT Senior Support Engineer. It opens with a short film: a user reports they can't connect, a patch cable goes into the core switch, a second cable runs to the user's computer, and the ticket is resolved. The camera then zooms into the monitor and the portfolio appears.

Built with plain HTML, CSS and JavaScript. No frameworks, no build step, no dependencies.

## Live demo
https://suyashdhage.github.io/web_portfolio/

## Features

- **Story intro (about 18 seconds):** four chapters told with an animated SVG scene: server room, switch, connection, back to work. Includes a camera pan and zoom, drawing cables, plugs clicking in, travelling data packets and a booting monitor.
- **Live ticket queue:** five help-desk tickets visitors can resolve, each with a progress bar and a fix note.
- **Interactive terminal:** type commands such as `help`, `whoami`, `skills`, `experience`, `certs`, `contact`, `ping`, `ipconfig`, `fixit` and `clear`. Suggestion buttons are included for phones.
- **Skills toolbox:** filter skills by Systems, Identity, Network, Hardware, Tools or Operations.
- **Ticket history:** work experience written up as tickets, with expandable resolution notes.
- **Extras:** typing tagline, scroll progress bar, scroll reveals, responsive layout, keyboard focus styles.
- **Accessibility:** a "Skip intro" button, and the intro is skipped automatically for visitors who have reduced motion turned on in their device settings. If JavaScript fails to load, the portfolio still shows.

## Project structure

```
suyash-portfolio/
├── index.html   # Page structure and the SVG intro scene
├── style.css    # Layout, theme and all animations
├── script.js    # Intro timeline, tickets, terminal, skills filter
└── README.md
```

There is also a one-file version, `suyash-portfolio-single.html`, with the CSS and JavaScript inlined. It is handy for quick sharing or hosting.

## Run locally

1. Download or clone the repository.
2. Keep `index.html`, `style.css` and `script.js` in the same folder.
3. Open `index.html` in a modern browser (Chrome, Edge, Firefox or Safari).

Optionally, serve it with a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

Netlify, Vercel and Cloudflare Pages also work: drag and drop the folder, no settings needed.

## Customise

| What | Where |
| --- | --- |
| Name, contact details, education, experience text | `index.html` |
| Story captions and chapter titles | `CAPTIONS` and `CH` in `script.js` |
| Intro length | The `later(...)` timings in `playIntro()` in `script.js` |
| Tickets in the queue | The `T` array in `script.js` |
| Terminal commands and replies | The `C` object in `script.js` |
| Skills and categories | The `K` object in `script.js` |
| Colours | The `:root` variables at the top of `style.css` |

## Tech notes

- The intro is one SVG. The camera is a CSS `transform` on a single group, and each chapter changes the camera and adds a scene class that triggers CSS animations.
- Cable drawing uses `stroke-dashoffset` with `pathLength="1"`.
- Data packets use SVG `animateMotion` along the cable paths.
- Fonts (Bricolage Grotesque and IBM Plex Mono) load from Google Fonts. Without a connection the page falls back to system fonts.

## Contact

- Email: suyashdhage058@gmail.com
- Phone: +91-9130811003
- LinkedIn: https://www.linkedin.com/in/suyash-dhage-5692352b8/
- Location: Pune, Maharashtra, India

## License

Personal portfolio. Feel free to take inspiration from the structure and animation ideas, but please replace the personal content with your own before reusing it.
