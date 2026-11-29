# Lean

各記事の `X.lean` は `MextExamples.MextSpec`（mext の `lean/MextSpec.lean` の写し。Lean 4 の標準ライブラリだけを使う）を import する。
このディレクトリを Lean のソースのルートにして、たとえば次のように検査できる。

Each article's `X.lean` imports `MextExamples.MextSpec` (a copy of mext's `lean/MextSpec.lean`, using only Lean 4's standard library).
With this directory as a source root, check an article like this:

```
cd lean
lean -o MextExamples/MextSpec.olean MextExamples/MextSpec.lean
LEAN_PATH=$PWD lean ../articles/NNNN-slug/X.lean
```
