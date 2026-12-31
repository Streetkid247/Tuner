# Tuner

Internet radio for your phone: 265 stations by genre, with favourites, search, a sleep timer and lock-screen controls.

## Install on Android

1. Open https://streetkid247.github.io/Tuner/ in Chrome.
2. Tap ⋮, then **Add to Home screen**, then **Install**.

## Rewind and recording

Where a station allows it, the app reads the stream itself, keeps the last half hour in memory for rewind, and saves recordings in the browser's storage on the phone. Other stations use the browser's ordinary player and can only be heard live.

## Sideways layout

With the phone held sideways, the stations are on the left and the player is on the right.

## Files

- `stations.js` – the station list, one `Name|address` per line under a `#Genre` heading
- `logos.js` – a picture address for each station
- `index.html` – the app
- `sw.js`, `manifest.json`, `icon-*.png` – what makes it installable
