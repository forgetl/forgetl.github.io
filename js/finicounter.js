(function () {
  var ENDPOINT = "https://finicounter.eu.org/counter?host=";

  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function render(views) {
    var apply = function () {
      var el = document.getElementById("finicount_views");
      if (el) el.textContent = formatNumber(views);
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", apply, { once: true });
    } else {
      apply();
    }
  }

  fetch(ENDPOINT + encodeURIComponent(window.location.hostname))
    .then(function (res) {
      return res.ok ? res.json() : null;
    })
    .then(function (data) {
      if (data && typeof data.views === "number") render(data.views);
    })
    .catch(function () {});
})();
