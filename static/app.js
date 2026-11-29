/* mext分析ブログ: Markdown の整形、コードのハイライト、ファイルのタブ */
(function () {
  'use strict';

  // 言語の選択を覚える（トップの自動切り換えに使う）
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('[data-setlang]');
    if (a) { try { localStorage.setItem('mext-lang', a.getAttribute('data-setlang')); } catch (e) {} }
  });

  // コピーのボタン（フィードの URL など）
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-copy]');
    if (!b || !navigator.clipboard) return;
    navigator.clipboard.writeText(document.getElementById(b.getAttribute('data-copy')).textContent).then(function () {
      var t = b.textContent; b.textContent = '✓'; setTimeout(function () { b.textContent = t; }, 1200);
    });
  });

  var H = window.MextHighlight;
  var CODE_LANGS = { matcha: 'matcha', mext: 'mext', lean: 'lean', lean4: 'lean' };

  function codeBlock(kind, text) {
    var lines = H ? H.lines(kind, text) : text.split('\n');
    var pre = document.createElement('pre');
    pre.className = 'code hl lines';
    pre.setAttribute('data-kind', kind);
    pre.innerHTML = lines.map(function (l) { return '<span class="ln">' + (l || ' ') + '\n</span>'; }).join('');
    return pre;
  }

  function slug(text, used) {
    var s = text.trim().toLowerCase().replace(/[\s]+/g, '-').replace(/[!-,./:-@[-^`{-~]/g, '');
    if (!s) s = 'section';
    var base = s, i = 1;
    while (used[s]) s = base + '-' + (++i);
    used[s] = true;
    return s;
  }

  var used = {};
  if (window.marked) {
    window.marked.use({
      gfm: true,
      renderer: {
        // 生の HTML は表示しない（文書からの引用に紛れ込んでも実行されないように）
        html: function (tok) { return escapeHtml(tok.text); },
        heading: function (tok) {
          var inner = this.parser.parseInline(tok.tokens);
          var id = slug(tok.text, used);
          return '<h' + tok.depth + ' id="' + id + '">' + inner + '</h' + tok.depth + '>\n';
        }
      }
    });
  }

  function renderMarkdown(el) {
    if (!window.marked) return;
    var src = el.textContent;
    var div = document.createElement('div');
    div.className = 'md-body';
    try {
      div.innerHTML = window.marked.parse(src);
    } catch (e) {
      if (window.console) console.error(e);
      return;
    }
    div.querySelectorAll('pre > code').forEach(function (code) {
      var m = /language-([\w-]+)/.exec(code.className || '');
      var kind = m && CODE_LANGS[m[1].toLowerCase()];
      if (kind) code.parentNode.replaceWith(codeBlock(kind, code.textContent));
    });
    div.querySelectorAll('table').forEach(function (t) {
      var w = document.createElement('div');
      w.className = 'table-wrap';
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });
    el.replaceWith(div);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  document.querySelectorAll('pre.md-src').forEach(renderMarkdown);

  document.querySelectorAll('pre.code[data-kind]').forEach(function (pre) {
    if (pre.classList.contains('hl')) return;
    pre.replaceWith(codeBlock(pre.getAttribute('data-kind'), pre.textContent));
  });

  // ファイルのタブ
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role=tab]'));
  if (!tabs.length) return;
  var byFile = {};
  tabs.forEach(function (b) { byFile[b.getAttribute('data-file')] = b; });

  function select(btn, push) {
    tabs.forEach(function (b) {
      var on = b === btn;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      document.getElementById(b.getAttribute('data-tab')).hidden = !on;
    });
    if (push) history.replaceState(null, '', '#file=' + encodeURIComponent(btn.getAttribute('data-file')));
  }
  tabs.forEach(function (b) {
    b.addEventListener('click', function () { select(b, true); });
  });

  function fromHash() {
    var m = /^#file=(.+)$/.exec(location.hash);
    if (m) {
      var b = byFile[decodeURIComponent(m[1])];
      if (b) { select(b, false); return true; }
    }
    return false;
  }
  fromHash();
  window.addEventListener('hashchange', fromHash);

  // レポートの中の、同じ記事のファイルへのリンクはタブの切り換えにする
  document.querySelectorAll('.files .md-body a[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (/^[a-z]+:|^\/|^#/i.test(href)) return;
    var name = decodeURIComponent(href.replace(/^\.\//, '').split('#')[0]);
    var b = byFile[name];
    if (b) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        select(b, true);
        document.querySelector('.files').scrollIntoView({ behavior: 'smooth' });
      });
    }
  });
})();
