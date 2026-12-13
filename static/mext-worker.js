/* mext をブラウザの中の Python（Pyodide）で動かすワーカー。
   記事のファイルを仮想のファイルシステム（/work）に読み込み、mext のコマンドを実行して出力を返す。
   動かすのは公開版の mext の写し（static/mext-py/<版>/。どの版かは画面が pyBase で渡す）で、出力は手元で python3 -m mext を実行したときと同じ。 */
'use strict';
var PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';
var py = null;

function post(id, data) { data.id = id; self.postMessage(data); }

// 単一 HTML 版（tools/standalone.py）では、ファイルも Pyodide も HTML に入っていて、ここに渡される。通信はしない
var embed = null;
function useEmbed(e) {
  embed = e;
  var types = { wasm: 'application/wasm', json: 'application/json', zip: 'application/zip' };
  PYODIDE = 'https://embedded.invalid/';
  self.fetch = async function (u) {
    var name = String(u && u.url || u).replace(PYODIDE, '');
    if (!embed.bin[name]) throw new Error('offline: ' + name);
    return new Response(embed.bin[name], { headers: { 'Content-Type': types[name.split('.').pop()] || 'application/octet-stream' } });
  };
}

async function fetchText(url) {
  if (embed) {
    var k = decodeURIComponent(url.split('/').pop());
    var t = /\/mext-py\//.test(url) ? embed.py[url.split('/mext-py/')[1]] : embed.files[k];
    if (t === undefined) throw new Error('offline: ' + url);
    return t;
  }
  var r = await fetch(url);
  if (!r.ok) throw new Error(url + ': HTTP ' + r.status);
  return await r.text();
}

async function init(msg) {
  post(msg.id, { progress: 'python' });
  if (msg.embed) useEmbed(msg.embed); // Pyodide のスクリプトは、このワーカーの前につないである
  else importScripts(PYODIDE + 'pyodide.js');
  py = await loadPyodide({ indexURL: PYODIDE });
  post(msg.id, { progress: 'mext' });
  var man = JSON.parse(await fetchText(msg.pyBase + 'manifest.json'));
  py.FS.mkdirTree('/mextpy/mext');
  for (const f of man.files) py.FS.writeFile('/mextpy/' + f, await fetchText(msg.pyBase + f));
  post(msg.id, { progress: 'files' });
  py.FS.mkdirTree('/work');
  for (const name of msg.files) {
    try { py.FS.writeFile('/work/' + name, await fetchText(msg.base + encodeURIComponent(name))); }
    catch (e) { /* 載っていないファイルは飛ばす */ }
  }
  py.globals.set('MEXT_LANG_INIT', msg.lang || 'ja');
  py.runPython([
    'import os, sys, io, shlex, contextlib',
    "os.environ['MEXT_LANG'] = MEXT_LANG_INIT",
    "sys.path.insert(0, '/mextpy')",
    "os.chdir('/work')",
    'from mext.core import main as _mext_main',
    'def _run(cmd):',
    '    try:',
    '        argv = shlex.split(cmd)',
    '    except ValueError as e:',
    "        return 2, '', 'shlex: ' + str(e)",
    "    for pre in (['python3', '-m', 'mext'], ['python', '-m', 'mext'], ['tools/mext'], ['mext']):",
    '        if argv[:len(pre)] == pre:',
    '            argv = argv[len(pre):]',
    '            break',
    '    out, err = io.StringIO(), io.StringIO()',
    '    rc = 0',
    '    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):',
    '        try:',
    '            r = _mext_main(argv)',
    '            rc = r if isinstance(r, int) else 0',
    '        except SystemExit as e:',
    '            rc = e.code if isinstance(e.code, int) else (0 if e.code is None else 1)',
    '            if not isinstance(e.code, (int, type(None))): print(e.code, file=sys.stderr)',
    '        except Exception:',
    '            import traceback; traceback.print_exc()',
    '            rc = 1',
    '    return rc, out.getvalue(), err.getvalue()',
  ].join('\n'));
  post(msg.id, { ready: true, version: man.version, files: listFiles() });
}

function listFiles() {
  return py.FS.readdir('/work').filter(function (n) { return n !== '.' && n !== '..'; }).sort();
}

async function run(msg) {
  var r = py.globals.get('_run')(msg.cmd).toJs();
  post(msg.id, { rc: r[0], out: r[1], err: r[2], files: listFiles() });
}

self.onmessage = async function (ev) {
  var msg = ev.data;
  try {
    if (msg.op === 'init') await init(msg);
    else if (msg.op === 'run') await run(msg);
    else if (msg.op === 'read') post(msg.id, { text: py.FS.readFile('/work/' + msg.name, { encoding: 'utf8' }) });
    else if (msg.op === 'write') { py.FS.writeFile('/work/' + msg.name, msg.text); post(msg.id, { ok: true, files: listFiles() }); }
    else if (msg.op === 'reset') { py.FS.writeFile('/work/' + msg.name, await fetchText(msg.url)); post(msg.id, { ok: true, files: listFiles() }); }
  } catch (e) {
    post(msg.id, { error: String(e && e.message || e) });
  }
};
