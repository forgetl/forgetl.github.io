(function () {
  var ENDPOINT = "https://finicounter.eu.org/counter?host=";

  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function setText(text) {
    var apply = function () {
      var el = document.getElementById("finicount_views");
      if (el) el.textContent = text;
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", apply, { once: true });
    } else {
      apply();
    }
  }

  // 本地预览（localhost / 127.0.0.1 / 局域网 IP）不计入统计
  if (!/\.github\.io$/.test(window.location.hostname) && !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(window.location.hostname)) {
    return;
  }

  var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  var timer = controller ? setTimeout(function () { controller.abort(); }, 8000) : null;

  fetch(ENDPOINT + encodeURIComponent(window.location.hostname), {
    referrerPolicy: "origin",
    signal: controller ? controller.signal : undefined
  })
    .then(function (res) {
      return res.ok ? res.json() : Promise.reject(new Error("HTTP " + res.status));
    })
    .then(function (data) {
      if (data && typeof data.views === "number") setText(formatNumber(data.views));
      else throw new Error("Invalid response");
    })
    .catch(function () {
      // 接口不可用时不再一直转圈，显示占位符
      setText("—");
    })
    .finally(function () {
      if (timer) clearTimeout(timer);
    });
})();
