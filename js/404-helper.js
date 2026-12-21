(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var info = document.querySelector('.error-content .error-info');
    if (!info || document.getElementById('error-home-btn')) return;
    var a = document.createElement('a');
    a.id = 'error-home-btn';
    a.href = '/';
    a.textContent = '返回首页';
    info.appendChild(a);
  });
})();
