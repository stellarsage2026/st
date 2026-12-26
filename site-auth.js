/* 主站页尾登录 / 个人主页入口 / 站点信息 */
(function () {
  'use strict';
  var API = (window.XC_CONFIG && window.XC_CONFIG.API_BASE) || 'https://api.stsge.cn';
  var TOKEN_KEY = 'xc_token';
  var mask, modal, msg, tab = 'email', sending = false;

  function $(id) { return document.getElementById(id); }
  function token() { return localStorage.getItem(TOKEN_KEY) || ''; }
  function setToken(t) { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function buildModal() {
    mask = document.createElement('div');
    mask.className = 'site-auth-mask';
    mask.id = 'siteAuthMask';
    mask.innerHTML =
      '<div class="site-auth-modal" role="dialog" aria-modal="true" aria-label="登录星创学社">' +
      '<button class="ax" id="siteAuthClose" type="button" aria-label="关闭">✕</button>' +
      '<h2>登录星创学社</h2><p class="asub">登录后可发布动态、留言、投稿，并进入个人主页。</p>' +
      '<div class="site-auth-tabs"><button type="button" data-auth-tab="email" class="on">邮箱验证码</button><button type="button" data-auth-tab="password">密码登录</button></div>' +
      '<div id="siteAuthEmail">' +
      '<div class="site-auth-field"><label>邮箱</label><input id="saEmail" type="email" autocomplete="email" placeholder="name@example.com"></div>' +
      '<div class="site-auth-field"><label>验证码</label><div class="site-auth-row"><input id="saCode" inputmode="numeric" maxlength="6" placeholder="6 位验证码"><button id="saSend" type="button">发送验证码</button></div></div>' +
      '<button class="site-auth-btn" id="saEmailLogin" type="button">登录</button>' +
      '<div class="site-auth-note">未注册邮箱会自动创建账号；登录状态仅保存在本机浏览器。</div>' +
      '</div>' +
      '<div id="siteAuthPassword" style="display:none">' +
      '<div class="site-auth-field"><label>账号 / 邮箱</label><input id="saId" autocomplete="username"></div>' +
      '<div class="site-auth-field"><label>密码</label><input id="saPass" type="password" autocomplete="current-password"></div>' +
      '<button class="site-auth-btn" id="saPassLogin" type="button">登录</button>' +
      '<div class="site-auth-note">使用星创学社账号密码登录。</div>' +
      '</div>' +
      '<div class="site-auth-msg" id="saMsg"></div>' +
      '<button class="site-auth-close" id="saCloseBtn" type="button">先逛逛，暂不登录</button>' +
      '</div>';
    document.body.appendChild(mask);
    msg = $('saMsg');
    $('siteAuthClose').onclick = close;
    $('saCloseBtn').onclick = close;
    mask.onclick = function (e) { if (e.target === mask) close(); };
    Array.prototype.forEach.call(mask.querySelectorAll('[data-auth-tab]'), function (b) {
      b.onclick = function () { switchTab(b.getAttribute('data-auth-tab')); };
    });
    $('saSend').onclick = sendCode;
    $('saEmailLogin').onclick = emailLogin;
    $('saPassLogin').onclick = passLogin;
  }

  function switchTab(t) {
    tab = t;
    Array.prototype.forEach.call(mask.querySelectorAll('[data-auth-tab]'), function (b) { b.classList.toggle('on', b.getAttribute('data-auth-tab') === t); });
    $('siteAuthEmail').style.display = t === 'email' ? '' : 'none';
    $('siteAuthPassword').style.display = t === 'password' ? '' : 'none';
    msg.textContent = '';
  }
  function open() {
    if (!mask) buildModal();
    msg.textContent = '';
    mask.classList.add('show');
    setTimeout(function () { var f = tab === 'email' ? $('saEmail') : $('saId'); if (f) f.focus(); }, 60);
  }
  function close() { if (mask) mask.classList.remove('show'); }
  function api(path, opt) {
    opt = opt || {};
    var headers = { Accept: 'application/json', 'X-Client-Mode': 'native' };
    if (token()) headers.Authorization = 'Bearer ' + token();
    if (opt.body) headers['Content-Type'] = 'application/json';
    return fetch(API + path, { method: opt.method || 'GET', headers: headers, body: opt.body ? JSON.stringify(opt.body) : null })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var err = new Error((j.error && j.error.message) || ('HTTP ' + r.status)); err.status = r.status; err.code = (j.error && j.error.code) || ''; throw err; } return j; }); });
  }
  function sendCode() {
    var em = ($('saEmail').value || '').trim();
    if (!em) { msg.textContent = '请输入邮箱'; return; }
    if (sending) return;
    sending = true; $('saSend').disabled = true;
    api('/api/auth/email/send', { method: 'POST', body: { email: em } }).then(function () {
      msg.style.color = '#178a5b'; msg.textContent = '验证码已发送，请查收邮箱';
      setTimeout(function () { $('saSend').disabled = false; sending = false; }, 60000);
    }).catch(function (e) { msg.style.color = '#b42335'; msg.textContent = e.message; $('saSend').disabled = false; sending = false; });
  }
  function finish(j) {
    var t = j.sessionToken || j.token;
    if (!t) throw new Error('登录返回缺少令牌');
    setToken(t);
    msg.style.color = '#178a5b'; msg.textContent = '登录成功';
    close();
    refresh();
  }
  function emailLogin() {
    var em = ($('saEmail').value || '').trim(), code = ($('saCode').value || '').replace(/\D/g, '');
    if (!em || code.length !== 6) { msg.style.color = '#b42335'; msg.textContent = '请输入邮箱和 6 位验证码'; return; }
    $('saEmailLogin').disabled = true;
    api('/api/auth/email/login', { method: 'POST', body: { email: em, code: code } }).then(finish)
      .catch(function (e) { msg.style.color = '#b42335'; msg.textContent = e.message; })
      .then(function () { $('saEmailLogin').disabled = false; });
  }
  function passLogin() {
    var id = ($('saId').value || '').trim(), pw = $('saPass').value || '';
    if (!id || !pw) { msg.style.color = '#b42335'; msg.textContent = '请输入账号和密码'; return; }
    $('saPassLogin').disabled = true;
    api('/api/auth/login', { method: 'POST', body: { identifier: id, password: pw } }).then(finish)
      .catch(function (e) { msg.style.color = '#b42335'; msg.textContent = e.message; })
      .then(function () { $('saPassLogin').disabled = false; });
  }

  function renderUser(u) {
    var box = $('footerAuth');
    if (!box) return;
    if (!u) {
      box.innerHTML = '<button class="footer-back footer-login" id="footerLogin" type="button">登录</button>';
      return;
    }
    var name = u.nickname || u.handle || '我的主页';
    var src = u.avatar ? (/^https?:\/\//.test(u.avatar) ? u.avatar : API + u.avatar) : 'https://stsge.cn/stsg/logo-xingchuangxueshe-2.webp';
    if (u.avatar && src.indexOf('?') < 0) src += '?variant=thumb';
    box.innerHTML = '<a class="footer-user" href="https://stsge.cn/news/#/me" title="进入个人主页"><img src="' + esc(src) + '" alt=""><span>' + esc(name) + '</span></a>';
  }
  function refresh() {
    if (!token()) { renderUser(null); return; }
    api('/api/auth/me').then(function (j) {
      if (j && j.user) renderUser(j.user);
      else { setToken(''); renderUser(null); }
    }).catch(function (e) {
      // 网络抖动、Cloudflare 502/超时不能当成退出登录，否则会把本地有效 token 清掉。
      if (e && (e.status === 401 || e.code === 'AUTH_REQUIRED')) { setToken(''); renderUser(null); }
      else setTimeout(refresh, 5000);
    });
  }

  function loadSiteInfo() {
    fetch(API + '/api/site-content', { headers: { Accept: 'application/json', 'X-Client-Mode': 'native' } })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var s = (j && j.site) || {};
        var em = $('footerEmail');
        if (em && em.getAttribute('data-inbox') !== '1' && s.contactEmail) { em.href = 'mailto:' + s.contactEmail; var label = em.querySelector('span'); if (label) label.textContent = s.contactEmail; else em.lastChild.textContent = s.contactEmail; }
        var sn = $('footerSiteName');
        if (sn) sn.textContent = '© 2026 星创学社 STSG';
        var note = $('siteAnnouncement');
        if (note) { if (s.announcement) { note.textContent = s.announcement; note.hidden = false; } else { note.hidden = true; } }
        var ft = $('footerText');
        if (ft && s.footerText) ft.textContent = s.footerText;
      }).catch(function () {});
  }

  function init() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('#footerLogin') : null;
      if (el) { e.preventDefault(); open(); }
    });
    refresh();
    loadSiteInfo();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
