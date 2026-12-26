/*
 * 星创学社文章语法渲染器（安全、扩展 Markdown 子集）
 * 支持：标题 #~######、粗体（双星/双下划线）、斜体（单星/单下划线）、粗斜体、删除线、高亮、
 * 行内代码 `、代码块 ``` / ~~~、引用 >、无序/有序/任务/嵌套列表、表格、分隔线、链接、图片、自动链接。
 * 不解析原始 HTML，全部文本先转义，URL 只允许 http(s)/mailto/站内路径，避免 XSS。
 */
(function (global) {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    u = String(u || '').trim().replace(/^&lt;|&gt;$/g, '');
    if (/^(?:https?:\/\/|mailto:|\/|#)/i.test(u)) return u;
    if (/^www\./i.test(u)) return 'https://' + u;
    return '';
  }
  function inline(text) {
    var tokens = [];
    function tok(html) { tokens.push(html); return '\u0000' + (tokens.length - 1) + '\u0000'; }
    var s = esc(String(text == null ? '' : text));
    // 转义反斜杠字符
    s = s.replace(/\\([\\`*_{}\[\]()#+\-.!>~=|])/g, function (_, c) { return tok(c); });
    // 行内代码（双反引号 & 单反引号）
    s = s.replace(/``([\s\S]*?)``/g, function (_, c) { return tok('<code>' + esc(c.trim()) + '</code>'); });
    s = s.replace(/`([^`\n]+)`/g, function (_, c) { return tok('<code>' + esc(c) + '</code>'); });
    // 图片 ![alt](url)
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, function (m, alt, url) {
      var u = safeUrl(url); if (!u) return m;
      return tok('<img src="' + u + '" alt="' + alt + '" loading="lazy">');
    });
    // 链接 [label](url)
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, label, url) {
      var u = safeUrl(url); if (!u) return m;
      var ext = /^https?:\/\//i.test(u) ? ' target="_blank" rel="noopener"' : '';
      return tok('<a href="' + u + '"' + ext + '>' + inline(label) + '</a>');
    });
    // 自动链接 <https://...>
    s = s.replace(/&lt;(https?:\/\/[^\s&]+(?:&amp;[^\s&]+)*)&gt;/g, function (_, url) {
      return tok('<a href="' + url + '" target="_blank" rel="noopener">' + url + '</a>');
    });
    // 裸链接
    s = s.replace(/(^|[\s(（])((?:https?:\/\/|www\.)[^\s<>"']+)/g, function (m, pre, url) {
      var tail = ''; while (/[.,;:!?，。；：！？)）\]】]$/.test(url)) { tail = url.slice(-1) + tail; url = url.slice(0, -1); }
      var u = safeUrl(url); if (!u) return m;
      return pre + tok('<a href="' + u + '" target="_blank" rel="noopener">' + url + '</a>') + tail;
    });
    // 强调（顺序重要）
    s = s.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
    s = s.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
    s = s.replace(/==([^=\n]+)==/g, '<mark>$1</mark>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/(^|[^\w])_([^_\n]+)_(?!\w)/g, '$1<em>$2</em>');
    s = s.replace(/\n/g, '<br>');
    for (var pass = 0; pass < 4 && s.indexOf('\u0000') >= 0; pass++) {
      s = s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return tokens[+i] != null ? tokens[+i] : ''; });
    }
    return s;
  }
  function splitRow(line) {
    var t = line.trim().replace(/^\|/, '').replace(/\|$/, '');
    var cells = [], cur = '', escNext = false;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      if (escNext) { cur += ch; escNext = false; continue; }
      if (ch === '\\') { escNext = true; continue; }
      if (ch === '|') { cells.push(cur.trim()); cur = ''; } else cur += ch;
    }
    cells.push(cur.trim());
    return cells;
  }
  function isTableSep(line) {
    return /^\s*\|?\s*:?-{2,}:?\s*(?:\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(line || '');
  }
  function buildList(items, idx, base) {
    var ordered = items[idx].ordered, html = '<' + (ordered ? 'ol' : 'ul') + '>', i = idx;
    while (i < items.length && items[i].indent >= base) {
      if (items[i].indent > base) { var r0 = buildList(items, i, items[i].indent); html += r0.html; i = r0.next; continue; }
      var text = items[i].text, prefix = '', cls = '';
      var task = text.match(/^\[([ xX])\]\s+(.*)$/);
      if (task) { cls = ' class="task-item"'; prefix = '<input type="checkbox" disabled' + (task[1] !== ' ' ? ' checked' : '') + '> '; text = task[2]; }
      html += '<li' + cls + '>' + prefix + inline(text);
      i++;
      if (i < items.length && items[i].indent > base) { var r = buildList(items, i, items[i].indent); html += r.html; i = r.next; }
      html += '</li>';
    }
    html += '</' + (ordered ? 'ol' : 'ul') + '>';
    return { html: html, next: i };
  }
  function isBlockStart(line, next) {
    return /^\s{0,3}(```+|~~~+)/.test(line) || /^\s{0,3}#{1,6}\s+/.test(line) || /^\s*>\s?/.test(line) ||
      /^\s*([-*+]|\d+[.)])\s+/.test(line) || /^\s*(?:[-*_]\s*){3,}$/.test(line) ||
      (line.indexOf('|') >= 0 && isTableSep(next));
  }
  function render(source) {
    var lines = String(source == null ? '' : source).replace(/\r\n?/g, '\n').split('\n');
    var out = [], i = 0;
    while (i < lines.length) {
      var line = lines[i];
      if (!line.trim()) { i++; continue; }
      // 围栏代码块
      var fence = line.match(/^\s{0,3}(```+|~~~+)\s*([\w+-]*)\s*$/);
      if (fence) {
        var mark = fence[1][0], lang = fence[2], buf = []; i++;
        var closeRe = new RegExp('^\\s{0,3}' + mark + '{3,}\\s*$');
        while (i < lines.length && !closeRe.test(lines[i])) buf.push(lines[i++]);
        if (i < lines.length) i++;
        out.push('<pre><code' + (lang ? ' class="lang-' + esc(lang) + '"' : '') + '>' + esc(buf.join('\n')) + '</code></pre>');
        continue;
      }
      // 标题 #~######
      var h = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
      if (h) { out.push('<h' + h[1].length + '>' + inline(h[2]) + '</h' + h[1].length + '>'); i++; continue; }
      // 分隔线
      if (/^\s*(?:[-*_]\s*){3,}$/.test(line)) { out.push('<hr>'); i++; continue; }
      // 引用
      if (/^\s*>\s?/.test(line)) {
        var quotes = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) quotes.push(lines[i++].replace(/^\s*>\s?/, ''));
        out.push('<blockquote>' + render(quotes.join('\n')) + '</blockquote>');
        continue;
      }
      // 表格
      if (line.indexOf('|') >= 0 && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        var heads = splitRow(line), sep = splitRow(lines[i + 1]);
        var aligns = sep.map(function (c) { var l = c.charAt(0) === ':', r = c.charAt(c.length - 1) === ':'; return l && r ? 'center' : r ? 'right' : l ? 'left' : ''; });
        i += 2;
        var rows = [];
        while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') >= 0 && !isBlockStart(lines[i], lines[i + 1])) rows.push(splitRow(lines[i++]));
        var thead = '<thead><tr>' + heads.map(function (c, k) { return '<th' + (aligns[k] ? ' style="text-align:' + aligns[k] + '"' : '') + '>' + inline(c) + '</th>'; }).join('') + '</tr></thead>';
        var tbody = '<tbody>' + rows.map(function (r) { return '<tr>' + heads.map(function (_, k) { return '<td' + (aligns[k] ? ' style="text-align:' + aligns[k] + '"' : '') + '>' + inline(r[k] || '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
        out.push('<div class="table-wrap"><table>' + thead + tbody + '</table></div>');
        continue;
      }
      // 列表（无序/有序/任务/嵌套）
      if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
        var items = [], baseIndent = null, firstOrdered = null;
        while (i < lines.length) {
          var lm = lines[i].match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
          if (!lm) break;
          var ind = lm[1].replace(/\t/g, '  ').length;
          var isOrd = /\d/.test(lm[2]);
          if (baseIndent === null) { baseIndent = ind; firstOrdered = isOrd; }
          else if (ind === baseIndent && isOrd !== firstOrdered) break;
          items.push({ indent: ind, ordered: isOrd, text: lm[3] });
          i++;
        }
        out.push(buildList(items, 0, baseIndent || 0).html);
        continue;
      }
      // 段落
      var para = [line]; i++;
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i], lines[i + 1])) para.push(lines[i++]);
      out.push('<p>' + inline(para.join('\n')) + '</p>');
    }
    return out.join('');
  }
  global.XCRich = { render: render, inline: inline, escape: esc };
})(typeof window !== 'undefined' ? window : globalThis);
