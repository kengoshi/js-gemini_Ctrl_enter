# js-gemini_Ctrl_enter
GeminiでCtrl + enter　で送信にする。enterだけなら改行。自前ローカル。


# Gemini Enter Newline

Gemini（`gemini.google.com`）の入力欄で、`Enter` を改行、`Ctrl+Enter` を送信に入れ替える最小構成の Chrome 拡張機能。

## 構成
- `manifest.json`
- `content.js`

## 導入
1. Chrome で `chrome://extensions` を開く
2. 右上の「デベロッパーモード」をオンにする
3. 「パッケージ化されていない拡張機能を読み込む」からこのフォルダを選ぶ
4. Gemini を再読み込みする

※ 他の Enter 制御系拡張機能とは競合するため、どちらか一方だけ有効にする。

## 仕組み
- `window` の `keydown`（capture）で入力欄の `Enter` を横取りし、IME 変換中（`isComposing` / `keyCode === 229`）は除外する
- 素の `Enter`：合成の `Shift+Enter` を発火させて改行する
- `Ctrl+Enter`：送信ボタンを探して `.click()` する

## 壊れたときの確認ポイント
1. `chrome://extensions` で赤エラーが出ていないか確認し、再読み込み（↻）を押す
2. 他拡張が再有効化されて二重フックになっていないか確認する
3. `Ctrl+Enter` だけ効かない → `findSendButton` のセレクタを確認する
4. `Enter` が効かない → Gemini 側の合成イベント受け入れ仕様が変わっていないか確認する

## メモ
- 自分用の最小構成。UI 更新で壊れたときにその場で直す前提
