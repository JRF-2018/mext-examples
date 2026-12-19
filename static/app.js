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

  function codeBlock(kind, text, opts) {
    var lines = H ? H.lines(kind, text, opts) : text.split('\n');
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
    var div = mdToDiv(el.textContent);
    if (div) el.replaceWith(div);
  }

  function mdToDiv(src) {
    if (!window.marked) return null;
    var div = document.createElement('div');
    div.className = 'md-body';
    try {
      div.innerHTML = window.marked.parse(src);
    } catch (e) {
      if (window.console) console.error(e);
      return null;
    }
    decorateCommands(div);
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
    return div;
  }

  // ---- mext を動かす（Pyodide）: Markdown の中の mext のコマンドに ▶ を付ける
  var CMD_RE = /^\s*(?:python3? -m mext|tools\/mext|mext) (?:[a-z-]+)\b/;
  var runnerEl = document.getElementById('run');
  var RUN_LANG = runnerEl ? runnerEl.getAttribute('data-lang') : 'ja';
  var RT = {
    ja: { title: 'mext を動かす', run: '実行', play: 'この行を下の「mext を動かす」で実行する',
      intro: 'この記事に載っているファイル（.mext・.matcha など）に、mext のコマンドをブラウザの中で実行できます。動かすのは公開版の mext {v}（Python）そのもので、<a href="https://pyodide.org/">Pyodide</a>（ブラウザの中の Python）を使います。はじめて実行するときに、Pyodide（約 11MB）を読み込むので、少し時間がかかります。記事の中のコマンドの ▶ でも実行できます。',
      edit: 'ファイルを書き換えて試す', editHelp: 'たとえば .mext の <code>[ai]</code> の評価（ok / doubtful / reject など）を書き換えて保存し、summary や sensitivity を実行し直すと、結論がどう変わるかを試せます。書き換えはこのブラウザの中だけのもので、再読み込みすると元に戻ります。',
      save: '保存', revert: '元に戻す', saved: '保存しました（ブラウザの中だけ）', reverted: '元に戻しました',
      loadPy: 'Python（Pyodide）を読み込んでいます…', loadMext: 'mext を読み込んでいます…', loadFiles: '記事のファイルを読み込んでいます…',
      running: '実行中…', rc: '終了コード', raw: 'そのまま表示', md: 'Markdown として表示', failed: '読み込みに失敗しました: ',
      verNote: '（この記事は mext {a} で作りました。ここで動くのは {v} です）', files: '使えるファイル: ',
      ver: '動かす版: ', verArt: '記事を作ったときの版 {v}', verLatest: '最新版 {v}',
      verHelp: '記事のファイルとレポートは、記事を作ったときの版で作られています。最新版に切り替えると、版による出力の違いを確かめられます（書き換えたファイルは元に戻ります）。',
      verSwitched: 'mext {v} に切り替えました。次の実行から使います。',
      back: '前の出力に戻る', fwd: '次の出力に進む', hist: '実行の履歴' },
    en: { title: 'Run mext', run: 'Run', play: 'Run this line in "Run mext" below',
      intro: 'You can run mext commands on this article\'s files (.mext, .matcha, …) right in your browser. It is the published mext {v} (Python) itself, running in <a href="https://pyodide.org/">Pyodide</a> (Python in the browser). The first run downloads Pyodide (about 11 MB), so it takes a moment. The ▶ buttons on commands in the article also run them here.',
      edit: 'Edit a file and try', editHelp: 'For example, change an <code>[ai]</code> evaluation in the .mext (ok / doubtful / reject, …), save, and re-run summary or sensitivity to see how the conclusions change. Edits live only in this browser and are lost on reload.',
      save: 'Save', revert: 'Revert', saved: 'Saved (in this browser only)', reverted: 'Reverted',
      loadPy: 'Loading Python (Pyodide)…', loadMext: 'Loading mext…', loadFiles: 'Loading the article\'s files…',
      running: 'Running…', rc: 'exit code', raw: 'Show raw', md: 'Show as Markdown', failed: 'Failed to load: ',
      verNote: ' (this article was made with mext {a}; this runs {v})', files: 'Files: ',
      ver: 'Version: ', verArt: 'the one this article was made with, {v}', verLatest: 'the latest, {v}',
      verHelp: 'The files and the report of this article were made with the version it was made with. Switch to the latest to see how the output differs between versions (edited files are reset).',
      verSwitched: 'Switched to mext {v}. It is used from the next run.',
      back: 'Back to the previous output', fwd: 'Forward to the next output', hist: 'Run history' }
  }[RUN_LANG === 'en' ? 'en' : 'ja'];
  // 練習の解説のページ: 文言を「記事」から「解説」に
  if (runnerEl && runnerEl.getAttribute('data-kind') === 'exercise') {
    RT.intro = RT.intro.replace('この記事に載っているファイル', 'この解説で使うファイル').replace('記事の中のコマンド', '解説の中のコマンド')
      .replace("this article's files", "the files used in these answers").replace('commands in the article', 'commands in the answers');
    RT.loadFiles = RT.loadFiles.replace('記事のファイル', '解説のファイル').replace("the article's files", 'the files');
  }
  // 単一 HTML 版（tools/standalone.py）: 必要なものは全部 HTML の中にあり、通信しない
  var EMBED = window.MEXT_EMBED || null;
  if (EMBED) {
    RT.intro = RUN_LANG === 'en'
      ? 'You can run mext commands on these files (.mext, .matcha, …) right here. mext {v} and Python (Pyodide) are contained in this HTML file, so nothing is sent or downloaded. The first run takes a moment to start Python. The ▶ buttons on commands in the text also run them here.'
      : 'ここに入っているファイル（.mext・.matcha など）に、mext のコマンドを実行できます。mext {v} と Python（Pyodide）はこの HTML ファイルの中に入っていて、通信はしません。はじめて実行するときは、Python の起動に少し時間がかかります。本文の中のコマンドの ▶ でも実行できます。';
  }

  function playButton(cmd) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'play';
    b.textContent = '▶';
    b.title = RT.play;
    b.setAttribute('aria-label', RT.play);
    b.addEventListener('click', function () { if (window.MextRun) window.MextRun(cmd); });
    return b;
  }

  function decorateCommands(div) {
    if (!runnerEl) return;
    div.querySelectorAll('pre > code').forEach(function (code) {
      var lines = code.textContent.replace(/\n$/, '').split('\n');
      if (!lines.some(function (l) { return CMD_RE.test(l); })) return;
      code.textContent = '';
      lines.forEach(function (l, i) {
        if (CMD_RE.test(l)) code.appendChild(playButton(l.trim()));
        code.appendChild(document.createTextNode(l + (i < lines.length - 1 ? '\n' : '')));
      });
      code.parentNode.classList.add('has-play');
    });
    div.querySelectorAll('code').forEach(function (code) {
      if (code.parentNode.tagName === 'PRE') return;
      var l = code.textContent;
      // ファイル名とサブコマンドのそろった、そのまま実行できるものだけ
      if (CMD_RE.test(l) && /\.(mext|matcha)\b/.test(l)) code.after(playButton(l.trim()));
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  document.querySelectorAll('pre.md-src').forEach(renderMarkdown);

  document.querySelectorAll('pre.code[data-kind]').forEach(function (pre) {
    if (pre.classList.contains('hl')) return;
    var rv = null;
    try { rv = JSON.parse(pre.getAttribute('data-reviews') || 'null'); } catch (e) { rv = null; }
    pre.replaceWith(codeBlock(pre.getAttribute('data-kind'), pre.textContent, { reviews: rv }));
  });

  // ---- 「mext を動かす」の欄
  if (runnerEl) buildRunner(runnerEl);

  function buildRunner(sec) {
    var files = JSON.parse(sec.getAttribute('data-files'));
    var mainMext = sec.getAttribute('data-main');
    var stat = sec.getAttribute('data-static');
    var artVer = sec.getAttribute('data-mext-version');
    var presets = ['summary', 'solve', 'verify', 'report', 'sensitivity', 'connectives'];
    sec.innerHTML =
      '<h2>' + RT.title + '</h2>' +
      '<p class="run-intro"></p>' +
      '<p class="run-ver" hidden><label>' + RT.ver + '<select class="run-versel"></select></label> <span class="run-verhelp">' + RT.verHelp + '</span></p>' +
      '<div class="run-presets"></div>' +
      '<form class="run-form"><input type="text" class="run-cmd" spellcheck="false" autocomplete="off" aria-label="command">' +
      '<button type="submit">' + RT.run + '</button></form>' +
      '<p class="run-status" aria-live="polite"></p>' +
      '<div class="run-out" hidden><div class="run-hist"><button type="button" class="run-back" title="' + RT.back + '">←</button>' +
      '<button type="button" class="run-fwd" title="' + RT.fwd + '">→</button> <select class="run-histsel" aria-label="' + RT.hist + '"></select></div>' +
      '<div class="run-outbar"><span class="run-rc"></span> <button type="button" class="run-toggle"></button></div><div class="run-body"></div></div>' +
      '<details class="run-edit"><summary>' + RT.edit + '</summary><p>' + RT.editHelp + '</p>' +
      '<p><select class="run-file"></select> <button type="button" class="run-save">' + RT.save + '</button> <button type="button" class="run-revert">' + RT.revert + '</button> <span class="run-editmsg"></span></p>' +
      '<textarea class="run-text" spellcheck="false" rows="18"></textarea></details>';
    var q = function (s) { return sec.querySelector(s); };
    var intro = q('.run-intro'), input = q('.run-cmd'), status = q('.run-status');
    var outBox = q('.run-out'), body = q('.run-body'), rcEl = q('.run-rc'), toggle = q('.run-toggle');
    var sel = q('.run-file'), ta = q('.run-text'), editMsg = q('.run-editmsg');
    function setIntro(v) {
      intro.innerHTML = RT.intro.replace('{v}', v || '') +
        (artVer && v && artVer !== v ? RT.verNote.replace('{a}', artVer).replace('{v}', v) : '');
    }
    // 動かす版: ふつうは記事を作ったときの版（static/mext-py/<版>/）。最新版にも切り替えられる
    var useVer = null, verSel = q('.run-versel');
    setIntro(artVer);
    if (EMBED) setIntro(JSON.parse(EMBED.py['manifest.json']).version);
    // 版の一覧は毎回確かめる（版を写し直したあと、古い一覧から、もう置いていない版を探さないように）
    var verReady = EMBED ? Promise.resolve() : fetch(stat + 'mext-py/versions.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })
      .then(function (vs) {
        useVer = vs.versions.indexOf(artVer) >= 0 ? artVer : vs.latest;
        setIntro(useVer);
        if (useVer === vs.latest) return;
        [[useVer, RT.verArt], [vs.latest, RT.verLatest]].forEach(function (p) {
          var o = document.createElement('option'); o.value = p[0]; o.textContent = p[1].replace('{v}', p[0]); verSel.appendChild(o);
        });
        q('.run-ver').hidden = false;
        verSel.addEventListener('change', function () {
          useVer = verSel.value;
          setIntro(useVer);
          if (worker) { worker.terminate(); worker = null; ready = null; }
          status.textContent = RT.verSwitched.replace('{v}', useVer);
        });
      }).catch(function () {});
    input.value = 'mext summary ' + mainMext;
    presets.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = p;
      b.addEventListener('click', function () { input.value = 'mext ' + p + ' ' + mainMext; runCmd(input.value); });
      q('.run-presets').appendChild(b);
    });
    files.filter(function (n) { return /\.(mext|matcha)$/.test(n); }).forEach(function (n) {
      var o = document.createElement('option'); o.textContent = n; sel.appendChild(o);
    });

    // ワーカーとのやりとり
    var worker = null, seq = 0, pending = {}, ready = null;
    function rpc(msg, onProgress) {
      return new Promise(function (res, rej) {
        msg.id = ++seq;
        pending[msg.id] = { res: res, rej: rej, prog: onProgress };
        worker.postMessage(msg);
      });
    }
    function ensure() {
      if (ready) return ready;
      return (ready = (EMBED ? EMBED.load() : verReady.then(function () { return null; })).then(start));
    }
    function start(embed) {
      worker = new Worker(embed ? embed.worker : stat + 'mext-worker.js');
      worker.onmessage = function (ev) {
        var d = ev.data, p = pending[d.id];
        if (!p) return;
        if (d.progress) { if (p.prog) p.prog(d.progress); return; }
        delete pending[d.id];
        if (d.error) p.rej(new Error(d.error)); else p.res(d);
      };
      var base = new URL('./', location.href).href;
      return rpc({ op: 'init', files: files, lang: RUN_LANG, pyBase: new URL(stat + 'mext-py/' + (embed || !useVer ? '' : useVer + '/'), location.href).href, base: base, embed: embed && embed.data },
        function (stage) { status.textContent = { python: RT.loadPy, mext: RT.loadMext, files: RT.loadFiles }[stage] || ''; })
        .catch(function (e) { ready = null; worker.terminate(); throw e; });
    }

    var lastOut = '', asMd = true;
    // 実行の履歴: 導出をたどって次々に実行したあと、前の出力に戻れるように（出力と読んでいた位置を覚える）
    var hist = [], hpos = -1;
    var back = q('.run-back'), fwd = q('.run-fwd'), hsel = q('.run-histsel');
    function saveScroll() { if (hpos >= 0) hist[hpos].scroll = body.scrollTop; }
    function showEntry(i) {
      var h = hist[i];
      hpos = i;
      status.textContent = '$ ' + h.cmd;
      rcEl.textContent = RT.rc + ': ' + h.rc;
      rcEl.className = 'run-rc' + (h.rc ? ' bad' : '');
      lastOut = h.out;
      outBox.hidden = false;
      show();
      body.scrollTop = h.scroll || 0;
      back.disabled = i <= 0;
      fwd.disabled = i >= hist.length - 1;
      hsel.innerHTML = '';
      hist.forEach(function (e, j) {
        var o = document.createElement('option');
        o.value = j;
        o.textContent = (j + 1) + '. ' + e.cmd.replace(/^(python3? -m mext|tools\/mext) /, 'mext ');
        hsel.appendChild(o);
      });
      hsel.value = i;
    }
    function go(i) {
      if (busy || i < 0 || i >= hist.length || i === hpos) return;
      saveScroll();
      showEntry(i);
      input.value = hist[i].cmd;
    }
    back.addEventListener('click', function () { go(hpos - 1); });
    fwd.addEventListener('click', function () { go(hpos + 1); });
    hsel.addEventListener('change', function () { go(+hsel.value); });
    function show() {
      body.innerHTML = '';
      var looksMd = /^#|\n#{1,3} |\n\|/.test(lastOut);
      var div = asMd && looksMd ? mdToDiv(lastOut) : null;
      if (div) body.appendChild(div);
      else { var pre = document.createElement('pre'); pre.className = 'code run-raw'; pre.textContent = lastOut; body.appendChild(pre); }
      toggle.hidden = !looksMd;
      toggle.textContent = asMd ? RT.raw : RT.md;
    }
    toggle.addEventListener('click', function () { asMd = !asMd; show(); });

    var busy = false;
    function runCmd(cmd) {
      if (busy) return;
      busy = true;
      sec.classList.add('busy');
      status.textContent = RT.running;
      ensure().then(function () {
        status.textContent = RT.running;
        return rpc({ op: 'run', cmd: cmd });
      }).then(function (d) {
        saveScroll();
        // 戻った位置から別のコマンドを実行したら、その先の履歴は捨てる（ブラウザの「戻る」と同じ）
        hist = hist.slice(0, hpos + 1);
        hist.push({ cmd: cmd, rc: d.rc, out: (d.out || '') + (d.err ? (d.out ? '\n' : '') + d.err : ''), scroll: 0 });
        if (hist.length > 50) hist.shift();
        showEntry(hist.length - 1);
      }).catch(function (e) {
        status.textContent = RT.failed + e.message;
      }).then(function () { busy = false; sec.classList.remove('busy'); });
    }
    q('.run-form').addEventListener('submit', function (ev) { ev.preventDefault(); runCmd(input.value); });
    window.MextRun = function (cmd) {
      input.value = cmd;
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      runCmd(cmd);
    };

    // ファイルの書き換え
    function loadSel() {
      editMsg.textContent = '';
      ensure().then(function () { return rpc({ op: 'read', name: sel.value }); })
        .then(function (d) { ta.value = d.text; })
        .catch(function (e) { editMsg.textContent = RT.failed + e.message; });
    }
    q('.run-edit').addEventListener('toggle', function () { if (this.open && !ta.value) loadSel(); });
    sel.addEventListener('change', loadSel);
    q('.run-save').addEventListener('click', function () {
      ensure().then(function () { return rpc({ op: 'write', name: sel.value, text: ta.value }); })
        .then(function () { editMsg.textContent = RT.saved; });
    });
    q('.run-revert').addEventListener('click', function () {
      ensure().then(function () { return rpc({ op: 'reset', name: sel.value, url: new URL(encodeURIComponent(sel.value), location.href).href }); })
        .then(loadSel).then(function () { editMsg.textContent = RT.reverted; });
    });
  }

  // 単一 HTML 版では、「ファイルを開く」は HTML の中の写しを保存する
  if (EMBED) document.querySelectorAll('.fname a[download]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      var name = a.getAttribute('href'), t = document.createElement('a');
      t.href = URL.createObjectURL(new Blob([EMBED.files[name]], { type: 'text/plain;charset=utf-8' }));
      t.download = name;
      t.click();
      setTimeout(function () { URL.revokeObjectURL(t.href); }, 10000);
    });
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
