/* 网页控制端接口地址：不显示在界面中，部署时只改这一处。 */
(function () {
  var local = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
  window.XCZ_API_BASE = local
    ? 'http://127.0.0.1:4180'
    : 'https://xingchuang-fixed-2026.serveousercontent.com';
})();
