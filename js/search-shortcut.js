(function () {
  function focusSearchInput(tries) {
    var input = document.querySelector('#local-search .local-search-input input');
    if (input && input.offsetParent !== null) {
      input.focus();
      return;
    }
    if (tries > 0) setTimeout(function () { focusSearchInput(tries - 1); }, 100);
  }

  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k') return;
    var mask = document.getElementById('search-mask');
    var isOpen = mask && window.getComputedStyle(mask).display !== 'none';
    e.preventDefault();
    if (isOpen) {
      focusSearchInput(0);
      return;
    }
    var button = document.querySelector('#search-button > .search');
    if (!button) return;
    button.click();
    focusSearchInput(15);
  });
})();
