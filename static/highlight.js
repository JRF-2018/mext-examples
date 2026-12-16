/* Matcha / MEXT / Lean の簡単なハイライタ（行ごとに字句を色分けするだけで、構文解析はしない） */
(function (global) {
  'use strict';

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function span(cls, s) {
    return '<span class="hl-' + cls + '">' + esc(s) + '</span>';
  }

  // 正規表現の並び（名前つきグループの名前がクラス名になる）で一行を色分けする
  function scan(line, re) {
    var out = '', last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(line)) !== null) {
      if (m[0] === '') { re.lastIndex++; continue; }
      out += esc(line.slice(last, m.index));
      var g = m.groups, done = false;
      for (var k in g) {
        if (g[k] !== undefined) {
          if (k === 'as') {
            var mm = /^(\s*)(as)(\s+)(.*)$/.exec(m[0]);
            out += esc(mm[1]) + span('kw', mm[2]) + esc(mm[3]) + span('label', mm[4]);
          } else {
            out += span(k, m[0]);
          }
          done = true;
          break;
        }
      }
      if (!done) out += esc(m[0]);
      last = re.lastIndex;
    }
    return out + esc(line.slice(last));
  }

  var MATCHA = /(?<c>\/\/.*$)|(?<str>「[^」]*」|"[^"]*")|(?<ref>\$[^\s&|@^:()<>=!~「」"]+)|(?<name>#[^^<:&|@()「」]+?(?=\s*(?:\^|<=|:|$)))|(?<cite>\^[^<:&|@()「」]+?(?=\s*(?:<=|:|$)))|(?<as>\sas\s+[^\s&|@()!<>]+)|(?<kw>\bnot\b|^\s*\?)|(?<op><=|>>|~>|=>|!>|&|\||@|:|!|\(|\))/g;

  function matchaLine(line) {
    if (/^\s*\/\//.test(line)) return span('c', line);
    if (/^\s*::/.test(line)) {
      var m = /^(\s*::)(.*)$/.exec(line);
      return span('sec', m[1]) + '<span class="hl-sec">' + scan(m[2], /(?<ref>\$\S+)/g) + '</span>';
    }
    return scan(line, MATCHA);
  }

  // doubtful・reject と審査された箇所に印を付ける（reviews は X.mext の [ai] の review の [対象, 判定] の並び）。
  // "@評価" は評価、"? 論点" は論点、"名前／「要件」" はその主張（ラベル as か #名前）の中の要件、素の「要件」はどこでも。
  function matchaReviews(lines, reviews) {
    var owner = [], cur = null, start = 0;
    function close(end) {
      for (var j = start; j < end; j++) owner[j] = cur;
    }
    lines.forEach(function (line, i) {
      var m = /^#([^\s^<:&|@()「」]+)/.exec(line);
      if (m) { close(i); cur = [m[1]]; start = i; }
      var a = /\sas\s+([^\s&|@()!<>]+)\s*$/.exec(line.replace(/\s\/\/.*$/, ''));
      if (a && cur) cur.push(a[1]);
    });
    close(lines.length);
    var marks = lines.map(function () { return []; });
    reviews.forEach(function (rv) {
      var key = rv[0], v = rv[1];
      function findAll(i, text) {
        var line = lines[i], k = line.indexOf(text);
        while (k >= 0) {
          marks[i].push([k, k + text.length, v]);
          k = line.indexOf(text, k + text.length);
        }
      }
      lines.forEach(function (line, i) {
        if (/^\s*(\/\/|::)/.test(line)) return;
        if (key.charAt(0) === '@') {
          var at = line.indexOf(key);
          if (at >= 0 && !/[^\s)&|]/.test(line.charAt(at + key.length) || ' ')) marks[i].push([at, at + key.length, v]);
        } else if (key.charAt(0) === '?') {
          var q = /^(\s*\?\s*)(.*)$/.exec(line), t = key.slice(1).trim();
          if (q && q[2].indexOf(t) === 0) marks[i].push([q[1].length, q[1].length + t.length, v]);
        } else if (key.indexOf('／') >= 0) {
          var p = key.indexOf('／'), name = key.slice(0, p).replace(/\s\[[^\]]*\]$/, ''), req = key.slice(p + 1);
          if (owner[i] && owner[i].indexOf(name) >= 0) findAll(i, req);
        } else {
          findAll(i, key.charAt(0) === '「' ? key : '「' + key + '」');
        }
      });
    });
    return marks;
  }

  function matchaMarked(line, ms) {
    if (!ms.length) return matchaLine(line);
    ms.sort(function (x, y) { return x[0] - y[0]; });
    var out = '', pos = 0, re = MATCHA;
    ms.forEach(function (m) {
      if (m[0] < pos) return;
      var rej = m[2] === 'reject';
      out += scan(line.slice(pos, m[0]), re) + '<span class="hl-' + (rej ? 'reject' : 'doubtful') + '" title="' + m[2] + '">' +
        scan(line.slice(m[0], m[1]), re) + '<sup class="hl-rv">' + (rej ? '✗' : '?') + '</sup></span>';
      pos = m[1];
    });
    return out + scan(line.slice(pos), re);
  }

  var MEXT = /(?<str>"(?:[^"\\]|\\.)*")|(?<val>\b(?:ok|doubtful|reject|yes|no|true|false)\b)|(?<num>\bE\d+\b|\bd\d+\b)|(?<op>[⊢¬∧∨→←=≻>|&@])/g;

  function mextLine(line) {
    if (/^\s*;/.test(line)) return span('c', line);
    // [ai] などの節の見出し。[scenario 名前] のように名前を伴うものも含める（mext 0.9）
    if (/^\s*\[[\w-]+(?:\s[^\]]*)?\]/.test(line)) {
      var s = /^(\s*\[[\w-]+(?:\s[^\]]*)?\])(.*)$/.exec(line);
      return span('sec', s[1]) + (s[2] ? mextRest(s[2]) : '');
    }
    if (/^@mext\b/.test(line)) return span('sec', line);
    var m = /^(\s*)([A-Za-z][\w-]*)(?=\s|:|$)(.*)$/.exec(line);
    if (m) return esc(m[1]) + span('kw', m[2]) + mextRest(m[3]);
    return mextRest(line);
  }

  // 引用符の外の最初の ; から先を注釈とみなす
  function mextRest(line) {
    var q = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (ch === '\\' && q) { i++; continue; }
      if (ch === '"') q = !q;
      else if (ch === ';' && !q) return scan(line.slice(0, i), MEXT) + span('c', line.slice(i));
    }
    return scan(line, MEXT);
  }

  var LEAN_KW = 'theorem|lemma|def|abbrev|structure|inductive|instance|namespace|section|end|open|import|where|deriving|example|by|fun|let|in|if|then|else|match|with|do|have|show|from|decide|set_option|private|noncomputable|variable|universe|partial|for|return|true|false';
  var LEAN = new RegExp('(?<c>--.*$)|(?<str>"(?:[^"\\\\]|\\\\.)*")|(?<kw>\\b(?:' + LEAN_KW + ')\\b)|(?<num>\\b\\d+\\b)|(?<op>[:=<>+\\-*/|&∀∃→←↔∧∨¬⟨⟩])', 'g');

  function lean(src) {
    var out = [], inBlock = false;
    src.split('\n').forEach(function (line) {
      var res = '';
      while (line.length) {
        if (inBlock) {
          var e = line.indexOf('-/');
          if (e < 0) { res += span('c', line); line = ''; }
          else { res += span('c', line.slice(0, e + 2)); line = line.slice(e + 2); inBlock = false; }
        } else {
          var s = line.indexOf('/-');
          if (s < 0) { res += scan(line, LEAN); line = ''; }
          else { res += scan(line.slice(0, s), LEAN); line = line.slice(s); inBlock = true; }
        }
      }
      out.push(res);
    });
    return out;
  }

  function highlightLines(kind, src, opts) {
    var lines = src.replace(/\n$/, '').split('\n');
    if (kind === 'matcha') {
      var reviews = opts && opts.reviews;
      if (!reviews || !reviews.length) return lines.map(matchaLine);
      var marks = matchaReviews(lines, reviews);
      return lines.map(function (l, i) { return matchaMarked(l, marks[i]); });
    }
    if (kind === 'mext') return lines.map(mextLine);
    if (kind === 'lean') return lean(lines.join('\n'));
    return lines.map(esc);
  }

  global.MextHighlight = {
    lines: highlightLines,
    html: function (kind, src, opts) { return highlightLines(kind, src, opts).join('\n'); }
  };
})(window);
