/*
 * 星创学社文章语法渲染器（安全子集）
 * 支持：标题 # ## ###、粗体 **、斜体 *、行内代码 `、引用 >、无序 -、有序 1.、分隔线 ---、链接 [](),
 * 图片 ![]()、代码块 ```。
 * 不解析原始 HTML，避免 XSS。
 */
(function (global) {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    u = String(u || '').trim();
    return /^https?:\/\//i.test(u) ? u : '';
  }
  function inline(text) {
    var s = esc(text);
    s = s.replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, function (_, alt, url) {
      return '<img src="' + safeUrl(url) + '" alt="' + alt + '" loading="lazy">';
    });
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function (_, label, url) {
      return '<a href="' + safeUrl(url) + '" target="_blank" rel="noopener">' + label + '</a>';
    });
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
    return s;
  }
  function render(source) {
    var lines = String(source == null ? '' : source).replace(/\r\n/g, '\n').split('\n');
    var out = [], list = null, i = 0;
    function closeList() { if (list) { out.push('</' + list + '>'); list = null; } }
    while (i < lines.length) {
      var line = lines[i];
      if (/^```/.test(line)) {
        closeList();
        var code = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
        i++;
        out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>');
        continue;
      }
      var h = line.match(/^(#{1,3})\s+(.*)$/);
      if (h) { closeList(); out.push('<h' + h[1].length + '>' + inline(h[2]) + '</h' + h[1].length + '>'); i++; continue; }
      if (/^\s*---+\s*$/.test(line)) { closeList(); out.push('<hr>'); i++; continue; }
      if (/^>\s?/.test(line)) {
        closeList();
        var quotes = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) quotes.push(lines[i++].replace(/^>\s?/, ''));
        out.push('<blockquote>' + inline(quotes.join('\n')) + '</blockquote>');
        continue;
      }
      var ul = line.match(/^\s*[-*]\s+(.*)$/);
      var ol = line.match(/^\s*\d+\.\s+(.*)$/);
      if (ul || ol) {
        var type = ul ? 'ul' : 'ol';
        if (list !== type) { closeList(); out.push('<' + type + '>'); list = type; }
        out.push('<li>' + inline((ul || ol)[1]) + '</li>');
        i++;
        continue;
      }
      if (!line.trim()) { closeList(); i++; continue; }
      closeList();
      var para = [line];
      i++;
      while (i < lines.length && lines[i].trim() && !/^(#{1,3})\s|^>|^\s*[-*]\s|^\s*\d+\.\s|^```|^\s*---+\s*$/.test(lines[i])) para.push(lines[i++]);
      out.push('<p>' + inline(para.join('\n')).replace(/\n/g, '<br>') + '</p>');
    }
    closeList();
    return out.join('');
  }
  global.XCRich = { render: render, escape: esc };
})(window);
