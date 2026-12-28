# DFStacks

[DFStacks](https://dffesalbon.github.io/dfstacksapp/) is the home of our mobile games and apps. The catalog gives each project a short introduction and links to its own pages.

## Catalog

[Sunggab](https://dffesalbon.github.io/dfstacksapp/sunggab/) is a Filipino spider fighting game for Android. Play offline against the CPU or challenge a friend on the same Wi-Fi network or hotspot. The game page includes a replay trailer, screenshots and [gameplay tutorials](https://dffesalbon.github.io/dfstacksapp/sunggab/tutorials.html).

Sunggab is marked **Coming soon** on Google Play. The QR code opens the game page.

## Site files

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | DFStacks introduction and project catalog |
| [catalog.css](catalog.css) | Layout and typography for the catalog |
| [assets/](assets/) | [DFStacks logo and favicon](assets/dfstacks.svg), home screen icon and controller illustration |
| [sunggab/index.html](sunggab/index.html) | Game overview, trailer, screenshots and Android release information |
| [sunggab/tutorials.html](sunggab/tutorials.html) | Illustrated lessons for solo play, local multiplayer and replays |
| [sunggab/privacy.html](sunggab/privacy.html) and [sunggab/terms.html](sunggab/terms.html) | Sunggab privacy policy and terms of service |
| [sunggab/assets/](sunggab/assets/) | Game artwork, screenshots, video, QR code and font files |

## Preview locally

The site uses static HTML, CSS and JavaScript. There is no build step. From the folder containing this README, run a local server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the catalog](http://127.0.0.1:8000/) or [Sunggab](http://127.0.0.1:8000/sunggab/). Press Control-C to stop the server.

## Add a project

1. Create a folder alongside `sunggab/` with an `index.html` and the project's own assets.
2. Copy the `<article class="project">` block in the root [index.html](index.html). Give the heading a unique `id` and match it in the article's `aria-labelledby`.
3. Update the artwork, image descriptions, project name, platform, release status and links. Remove any actions the new project does not offer.
4. Link the DFStacks logo on the project page back to `../index.html`. Use relative links so navigation works under the `/dfstacksapp/` path on GitHub Pages.

## Update Sunggab at launch

Once the Google Play listing is live, update the catalog status and replace the placeholder in [sunggab/index.html](sunggab/index.html) with the published store link. Keep the QR code if it should continue opening the game page. If it should open Google Play directly, replace the QR image and update its caption and alternative text.
