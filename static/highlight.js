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

  function highlightLines(kind, src) {
    var lines = src.replace(/\n$/, '').split('\n');
    if (kind === 'matcha') return lines.map(matchaLine);
    if (kind === 'mext') return lines.map(mextLine);
    if (kind === 'lean') return lean(lines.join('\n'));
    return lines.map(esc);
  }

  global.MextHighlight = {
    lines: highlightLines,
    html: function (kind, src) { return highlightLines(kind, src).join('\n'); }
  };
})(window);
