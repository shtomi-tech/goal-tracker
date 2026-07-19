# GOAL TRACKER

大学受験を控えた生徒の目標を一覧管理するローカル専用アプリです。生徒ごとに氏名・第一志望大学・現在の偏差値・マイルストーンを記録します。

デザインは [awesome-design-md/bmw-m](../awesome-design-md/design-md/bmw-m/) を土台にしています。詳細は [DESIGN.md](DESIGN.md) を参照してください。

## 起動

`index.html` をブラウザで開くだけで動作します（ビルド不要）。

```powershell
start C:\Users\shtom\dev\goal-tracker\index.html
```

## データ注意

生徒データはブラウザの LocalStorage にのみ保存されます。サーバーや外部サービスへの送信は一切行いません。ブラウザのデータを消去すると記録も消えるため、別端末・別ブラウザとはデータを共有できません。
