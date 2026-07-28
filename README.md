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

本リポジトリは public のため、**生徒の実名などの個人情報はコミットしません**。初期表示用の名簿が必要な場合は `static/seed-students.local.js`（`.gitignore` 対象）を各端末で用意します。

```js
window.GOAL_TRACKER_SEED_STUDENTS = [
  { id: "seed-01", name: "山田 太郎", grade: "高3", university: "○○大学 △△学部" }
];
```

このシードは LocalStorage が空の初回起動時のみ取り込まれます。以降は追加・編集・削除の結果が優先され、削除した生徒がリロードで復活することはありません。
