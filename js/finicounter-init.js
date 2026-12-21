document.addEventListener('DOMContentLoaded', function () {
  // 本地预览环境不显示访问量，避免请求失败一直转圈
  var host = window.location.hostname
  if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || /^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(host)) return

  var w = document.querySelector('.card-webinfo .webinfo')
  if (!w) return
  var d = document.createElement('div')
  d.className = 'webinfo-item'
  d.innerHTML = '<div class="item-name">本站总访问量 :</div><div class="item-count"><span id="finicount_views"><i class="fa-solid fa-spinner fa-spin"></i></span></div>'
  w.insertBefore(d, w.lastElementChild)
})
