(function () {
  'use strict';
  var script = document.currentScript;
  if (!script) return;
  var cssHref = script.src.replace(/memorial\.js(\?.*)?$/, 'memorial.css');
  if (!document.querySelector('link[data-memorial-css]')) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssHref;
    link.setAttribute('data-memorial-css', '1');
    document.head.appendChild(link);
  }
  document.documentElement.classList.add('memorial-day');
  document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('memorial-day');
    if (document.querySelector('.memorial-bar')) return;
    var bar = document.createElement('div');
    bar.className = 'memorial-bar';
    bar.innerHTML = '<b>1937·12·13</b><span>南京大屠杀死难者国家公祭日</span><span>铭记历史 · 珍爱和平</span>';
    document.body.insertBefore(bar, document.body.firstChild);
  });
})();
