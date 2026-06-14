# Helio — TizenBrew wrapper

A thin [TizenBrew](https://github.com/reisxd/TizenBrew) module that launches the hosted
**Helio** app on a Samsung Tizen TV and registers the remote's media keys.

The app itself is **not** in this repo — it lives at the hosted URL
(**https://raxitgohel.github.io/helio/**, from the [`helio`](https://github.com/raxitgohel/helio) repo).
This wrapper just loads that URL (cache-busted each launch). So you push changes to `helio`,
GitHub Pages rebuilds, and the TV picks them up on the next launch — **no need to reinstall this wrapper.**

You only ever touch this wrapper to change the hosted URL or the registered remote keys.

## Install on the TV
1. Have **TizenBrew** installed on the TV (one-time; requires Developer Mode).
2. Open TizenBrew → add the module **`raxitgohel/helio-tv`**.
3. Launch **Helio** from TizenBrew's installed modules.

## Files
- `package.json` — TizenBrew module manifest (`appPath`, registered `keys`)
- `app/index.html` — splash + `<meta refresh>` fallback
- `app/main.js` — launcher: builds the cache-busted hosted URL, registers keys, redirects
