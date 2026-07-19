---
version: alpha
name: BMW-M-design-analysis
description: A motorsport-engineering interface anchored on a near-black canvas with white display headlines in confident UPPERCASE. The brand carries no decorative voltage beyond the M tricolor stripe (light blue → dark blue → red), used sparingly as a brand signature on dividers and accents.
source: awesome-design-md/design-md/bmw-m

colors:
  primary: "#ffffff"
  ink: "#ffffff"
  body: "#bbbbbb"
  body-strong: "#e6e6e6"
  muted: "#7e7e7e"
  hairline: "#3c3c3c"
  hairline-strong: "#262626"
  canvas: "#000000"
  surface-card: "#1a1a1a"
  surface-elevated: "#262626"
  surface-soft: "#0d0d0d"
  on-primary: "#000000"
  on-dark: "#ffffff"
  m-blue-light: "#0066b1"
  m-blue-dark: "#1c69d4"
  m-red: "#e22718"
  warning: "#f4b400"
  success: "#0fa336"

typography:
  display-lg:
    fontFamily: "Inter, sans-serif"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Inter, sans-serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.5px
  display-sm:
    fontFamily: "Inter, sans-serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: 0
  title-lg:
    fontFamily: "Inter, sans-serif"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0
  title-md:
    fontFamily: "Inter, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  label-uppercase:
    fontFamily: "Inter, sans-serif"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 1.5px
  body-md:
    fontFamily: "Inter, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body-sm:
    fontFamily: "Inter, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  caption:
    fontFamily: "Inter, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.5px
  button:
    fontFamily: "Inter, sans-serif"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 1.5px

rounded:
  none: 0px
  sm: 4px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  section: 64px

components:
  button-primary:
    backgroundColor: "{colors.on-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 14px 28px
    height: 48px
  button-outline:
    backgroundColor: transparent
    textColor: "{colors.on-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 14px 28px
    height: 48px
  button-danger-text:
    backgroundColor: transparent
    textColor: "{colors.m-red}"
    typography: "{typography.label-uppercase}"
  student-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-dark}"
    typography: "{typography.title-lg}"
    rounded: "{rounded.none}"
    padding: 24px
  stat-cell:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.on-dark}"
    typography: "{typography.display-sm}"
    rounded: "{rounded.none}"
    padding: 16px
  m-stripe-divider:
    backgroundColor: transparent
    textColor: "{colors.on-dark}"
    height: 4px
  text-input:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 12px 16px
    height: 48px
  milestone-row:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 14px 16px
  milestone-template-chip:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    height: 44px
  milestone-template-chip-selected:
    backgroundColor: "{colors.on-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    height: 44px
  step-section:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: 24px
  step-marker:
    backgroundColor: transparent
    textColor: "{colors.on-dark}"
    typography: "{typography.title-md}"
    rounded: "{rounded.full}"
    size: 44px
  step-marker-done:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title-md}"
    rounded: "{rounded.full}"
    size: 44px
  step-connector:
    backgroundColor: transparent
    textColor: "{colors.muted}"
  hensachi-gauge:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.on-dark}"
    typography: "{typography.caption}"
  hensachi-gauge-target:
    backgroundColor: transparent
    textColor: "{colors.on-dark}"
  hensachi-gap:
    backgroundColor: transparent
    textColor: "{colors.body}"
    typography: "{typography.body-sm}"
  card-step-dot:
    backgroundColor: transparent
    textColor: "{colors.muted}"
    rounded: "{rounded.full}"
    size: 20px
  card-step-dot-done:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 20px
  milestone-action-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 10px 12px
    height: 40px
  dashboard-summary:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.on-dark}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 20px
  dashboard-stat:
    backgroundColor: transparent
    textColor: "{colors.on-dark}"
    typography: "{typography.display-sm}"
  milestone-checkbox:
    backgroundColor: transparent
    textColor: "{colors.success}"
    size: 22px
  milestone-current-badge:
    backgroundColor: "{colors.on-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
  empty-state:
    backgroundColor: transparent
    textColor: "{colors.muted}"
    typography: "{typography.body-md}"
---

## Overview

このドキュメントは `awesome-design-md/design-md/bmw-m` の BMW M デザインシステムを、目標管理アプリ「GOAL TRACKER」（大学受験を控えた生徒の氏名・第一志望大学・現在の偏差値・マイルストーンを講師が一覧管理するアプリ）向けに適用したものです。トークン値は原典のカラー・タイポグラフィスケールを踏襲し、このアプリで実際に使うコンポーネントのみに絞っています。

**適用範囲の注記:**
- `BMW Type Next Latin` はライセンスフォントのため使用できません。原典の「Note on Font Substitutes」に従い **Inter** を採用し、見出しのトラッキングを -0.5px に調整しています。日本語（氏名・大学名）表示のため、実装時は `Inter, -apple-system, "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif` のフォールバックスタックを使います。
- 原典にある自動車写真・トップナビ・フッター・カルーセル等のマーケティング専用コンポーネントは、業務アプリであるこのアプリには持ち込みません。使うのは黒キャンバス、白抜きタイポグラフィ、M三色ストライプ、フラットな `{rounded.none}` のカード / ボタン / 入力欄のみです。

**情報設計：努力の地図（3つの問い）**
生徒詳細画面は「① どこに向かうのか？（第一志望大学）→ ② 今どこにいるのか？（現在の偏差値）→ ③ 次に何を変えるのか？（マイルストーン）」という3つの問いの流れとして構成します。各項目を独立フォームとして並べるのではなく、丸数字マーカー＋矢印でつながる1本のフローとして見せ、各ステップの入力状況を達成状態（`{component.step-marker-done}`）として視覚化します。氏名はこの3ステップの外（生徒を識別するメタ情報）として扱います。

STEP3のマイルストーンは中間目標（模試偏差値・英検級）であり、それ自体は行動ではありません。「次に何を変えるのか」を実行可能にするため、各マイルストーンの下に `{component.milestone-action-input}` で「次の一手」を1つだけ紐づけます。マイルストーンはマスタから選ぶ／次の一手は生徒ごとに異なる自由記述、という役割分担です。

**情報設計：現在地と目標のギャップ可視化**
STEP2には現在の偏差値に加えて「第一志望の目標偏差値」を入力できるようにし、`{component.hensachi-gauge-target}` でゲージ上に目標ラインを重ねます。現在値と目標値がともに入力された場合のみ `{component.hensachi-gap}` に「目標まであと◯ポイント」を表示し、STEP1の見出し直下（`map-caption`）にも「〇〇さん、〇〇大学まであと◯ポイント」というパーソナライズしたメッセージを出します。数値だけでなく、氏名・大学名と結び付けて提示することで当事者性を強めます。目標を上回った場合はネガティブな表現（マイナス表示）を避け、「目標ラインに到達しています」という達成メッセージに切り替えます。

**情報設計：マイルストーンの達成チェックと「今の目標」の強調**
各マイルストーンに `{component.milestone-checkbox}` で達成/未達成を記録します。達成済みは取り消し線＋低コントラストで後方に沈め、未達成の先頭1件だけを `{component.milestone-current-badge}` 付きで強調枠にすることで、生徒が「今まさに取り組むべきもの」を1つに絞って提示します。複数の未達成マイルストーンを並列に見せて選択の迷いを生まないようにするのがねらいです（ヒックの法則）。

**情報設計：ダッシュボード（一覧画面）**
生徒一覧画面の上部に `{component.dashboard-summary}` を置き、生徒数・地図完成（3ステップ達成）人数・平均偏差値・次の一手が未設定の人数を講師が一目で把握できるようにします。各生徒カードにも直近の「次の一手」を1行プレビューし、一覧から「次に何をすべきか」まで読み取れるようにします。

## Colors

原典の役割定義をそのまま踏襲します。

- **Canvas** (`{colors.canvas}` #000000): ページ全体の背景。
- **Surface Card** (`{colors.surface-card}` #1a1a1a): 生徒カード、フォームパネルの背景。
- **Surface Soft** (`{colors.surface-soft}` #0d0d0d): 偏差値などの数値セル、マイルストーン行の背景。
- **On Dark** (`{colors.on-dark}` #ffffff): 見出し・本文の既定文字色。
- **Body** (`{colors.body}` #bbbbbb) / **Muted** (`{colors.muted}` #7e7e7e): 補助テキスト、空状態メッセージ、キャプション。
- **Hairline** (`{colors.hairline}` #3c3c3c): カード境界線、区切り線。
- **M Tricolor** (`{colors.m-blue-light}` → `{colors.m-blue-dark}` → `{colors.m-red}`): ブランドアクセントの `m-stripe-divider` にのみ使用。ボタムやフィルには使わない。
- **M Red** (`{colors.m-red}` #e22718): 削除など破壊的操作のテキストにのみ使用（フィルは使わない）。
- **Success** (`{colors.success}` #0fa336): 3ステップのうち完了したステップのマーカー・カード上のドットにのみ使用する達成色。行動喚起や恒常的なUI色ではなく、状態が変化した瞬間だけに使う。

## Typography

見出し（700・UPPERCASE）と本文（400・通常表記）のウェイト対比を維持します。原典は本文300（Light）ですが、日本語グリフはLightウェイトの視認性が下がるため、本文は400に引き上げています。

| Token | Size | Weight | Use |
|---|---|---|---|
| `{typography.display-lg}` | 56px/700 | ページタイトル "GOAL TRACKER" |
| `{typography.display-md}` | 40px/700 | 生徒詳細画面の氏名見出し |
| `{typography.display-sm}` | 28px/700 | 偏差値の数値表示 |
| `{typography.title-lg}` | 22px/700 | 生徒カードの氏名 |
| `{typography.title-md}` | 18px/400 | 第一志望大学 |
| `{typography.label-uppercase}` | 13px/700/1.5px | フィールドラベル、ボタン内ラベル |
| `{typography.body-md}` | 16px/400 | マイルストーン本文、フォーム入力 |
| `{typography.body-sm}` | 14px/400 | 補助説明 |
| `{typography.caption}` | 12px/400 | 進捗件数などの注記 |

## Layout & Spacing

- 基本単位4px。`{spacing.md}`(16px) を要素間の既定ギャップ、`{spacing.lg}`(24px) をカード内パディング、`{spacing.section}`(64px) を画面セクション間に使用。
- 生徒一覧はカードグリッド（デスクトップ3列 / タブレット2列 / モバイル1列）。
- 最大コンテンツ幅は 960px（マーケティングサイトほどの横幅は不要な業務アプリのため原典の1440pxより狭める）。

## Shapes

角丸は原典どおり `{rounded.none}`（0px）が既定。丸みは追加ボタンなど円形アイコンボタンにのみ `{rounded.full}` を使用可とする。ドロップシャドウは使わない。

## Components

**`button-primary`** — 白背景・黒文字のUPPERCASEボタン。「生徒を追加」「保存」など主要アクションに使用。48px高さ、`{rounded.none}`。

**`button-outline`** — 透明背景・白文字・白枠のボタン。「キャンセル」「一覧に戻る」など副次アクションに使用。

**`button-danger-text`** — 背景なし・M Red文字のテキストボタン。「削除」にのみ使用し、誤操作を避けるため確認ダイアログを伴う。

**`dashboard-summary`** — 一覧画面の最上部に置く統計パネル。`{colors.surface-card}` 背景の中に `dashboard-stat`（数値＋ラベル）を横並びで並べ、生徒数・地図完成人数・平均偏差値・次の一手未設定人数を表示する。

**`dashboard-stat`** — 統計値1件。`{typography.display-sm}` の大きな数値の下にラベルを添える、`{component.stat-cell}` と同じ「大きな数値＋ラベル」の語彙を一覧画面向けに転用したもの。

**`student-card`** — 生徒一覧に並ぶカード。`{colors.surface-card}` 背景、氏名（title-lg）・第一志望大学（title-md）・偏差値（stat-cell）・マイルストーン達成数（caption）・次の一手プレビューを縦積みで表示。カード全体がクリック対象（44px以上を確保）。

**`stat-cell`** — 偏差値を表示する数値セル。`{colors.surface-soft}` 背景、大きな数値＋ラベルの組み合わせ。

**`text-input`** — 氏名・第一志望大学・偏差値の入力欄。`{colors.surface-card}` 背景、フォーカス時に白枠を太くする。

**`milestone-row`** — マイルストーン1件を表す行。上段に `{component.milestone-checkbox}` ＋タイトルテキスト＋削除ボタン、下段に `{component.milestone-action-input}`（次の一手）を1つ持つ。期限は持たせない。

**`milestone-checkbox`** — マイルストーンの達成/未達成を記録するチェックボックス。オンにすると行全体が取り消し線＋低コントラストになり「達成済み」として後方に沈む。

**`milestone-current-badge`** — 未達成マイルストーンの先頭1件にのみ付く「今の目標」ラベル。`{colors.on-dark}` 背景で強調し、他の未達成マイルストーンより優先して取り組むべき対象だと示す。

**`milestone-action-input`** — マイルストーンを達成するための「次の一手」を書く小型の自由記述欄。`{colors.canvas}` 背景（親の `milestone-row` より一段暗く沈めて従属関係を示す）、40px高さ。1マイルストーンにつき1つ。

**`milestone-template-chip`** — マイルストーンマスタ（模試偏差値40〜70、英検3級〜準1級）から選ぶトグルボタン。未選択時は `{colors.surface-soft}` 背景、選択済み（＝その生徒のマイルストーンに追加済み）は `{colors.on-dark}` 背景に反転し `aria-pressed="true"` を持つ。クリックで追加・再クリックで削除するトグル動作。

**`step-section`** — 「① どこに向かうのか？」など3つの問いそれぞれを表すカード。`{colors.surface-card}` 背景、内部に `step-marker` ＋問いかけ文（title-md）＋キャプション（body-sm）＋入力欄を縦に並べる。

**`step-marker`** / **`step-marker-done`** — ステップ番号を表す44px円形バッジ。未達成時は透明背景に白枠＋白文字の輪郭のみ、達成時（大学名入力済み／偏差値入力済み／マイルストーン1件以上）は `{colors.success}` 背景に反転し、番号の右に✓を添えて色以外でも状態を示す。

**`step-connector`** — ステップ間をつなぐ矢印（縦方向は↓、横方向は→）。装飾のみで `aria-hidden="true"`。

**`hensachi-gauge`** — 偏差値40〜75の帯上に現在値をマーカーで示すゲージ。マイルストーンマスタの目盛り（40/45/50/55/60/65/70）を薄く表示し、「今どこにいるのか」を数値だけでなく位置としても見せる。

**`hensachi-gauge-target`** — 目標偏差値の位置を示す旗型の目印。現在値の丸マーカー（`{colors.success}`）とは形を変えて（三角形）区別し、色だけに頼らず「現在地」と「目標地点」を見分けられるようにする。

**`hensachi-gap`** — 現在値と目標値の差を「目標まであと◯ポイント」と文章で示すキャプション。目標に到達／超過した場合は同じ場所で達成メッセージに切り替わる。

**`card-step-dot`** / **`card-step-dot-done`** — 生徒一覧カードに並ぶ3つの小さい丸。3ステップの達成状況を一覧画面でも一目で把握できるようにする、ゲーミフィケーション的な進捗表示。

**`m-stripe-divider`** — 4px高さのM三色ストライプ。ページタイトル直下や生徒詳細画面のヘッダー直下など、ブランドアイデンティティを示す区切りとしてのみ使用。

**`empty-state`** — 生徒未登録時・マイルストーン未登録時に表示するプレースホルダーメッセージ。

## Do's and Don'ts

### Do
- UPPERCASE見出し＋Inter 700で原典のBMW M編集ボイスを保つ。
- M三色ストライプはページタイトル直下の区切りなど、ブランド識別の瞬間にのみ使う。
- ボタン・カード・入力欄はすべて `{rounded.none}`。
- タップ対象は44px以上を確保する（カード全体、ボタン、削除アイコン）。

### Don't
- M三色をボタムやフィル、状態表示の色として使わない（原典の禁則を継承）。
- 本文を太字にしない。ウェイト対比（見出し700・本文400）を崩さない。
- 角丸ボタン・角丸カードを使わない。
