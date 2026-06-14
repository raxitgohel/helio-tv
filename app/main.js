// Helio TizenBrew wrapper. Loads the hosted Helio web app into the TV webview
// and registers the remote's media keys. The app itself lives at the hosted URL,
// so updates ship by pushing to the Helio repo — no need to update this wrapper.
(function openHostedHelio() {
  var HOSTED_URL = "https://raxitgohel.github.io/helio/";
  var tvInput = window.tizen && window.tizen.tvinputdevice;
  var launchUrl = buildFreshUrl();
  var launched = false;

  // Cache-bust each launch so the TV always picks up the latest hosted build.
  function buildFreshUrl() {
    try {
      var url = new URL(HOSTED_URL);
      url.searchParams.set("source", "tizenbrew");
      url.searchParams.set("wrapper", "tizen");
      url.searchParams.set("_cb", String(Date.now()));
      return url.toString();
    } catch (_) {
      return HOSTED_URL + "?source=tizenbrew&wrapper=tizen&_cb=" + Date.now();
    }
  }

  function registerKeys() {
    if (!tvInput || typeof tvInput.registerKey !== "function") return;
    [
      "Back", "Return",
      "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop",
      "MediaFastForward", "MediaRewind", "MediaTrackPrevious", "MediaTrackNext"
    ].forEach(function (k) { try { tvInput.registerKey(k); } catch (_) {} });
  }

  function launch() {
    if (launched) return;
    launched = true;
    registerKeys();
    try { window.location.replace(launchUrl); } catch (_) {}
    // Fallbacks for older webviews where replace() is flaky.
    setTimeout(function () {
      if (String(window.location.href || "").indexOf("raxitgohel.github.io") === -1) {
        try { window.location.href = launchUrl; } catch (_) {}
      }
    }, 200);
    setTimeout(function () {
      var link = document.getElementById("fallback-link");
      if (link && String(window.location.href || "").indexOf("raxitgohel.github.io") === -1) {
        link.href = launchUrl;
        try { link.click(); } catch (_) {}
      }
    }, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", launch, { once: true });
  } else {
    launch();
  }
  setTimeout(launch, 0);
}());
