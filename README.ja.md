# paper-ink-ui

[English](README.md) | [简体中文](README.zh-CN.md) | 日本語 | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português (Brasil)](README.pt-BR.md)

Web ページのテンプレート 5 種類と、AI アシスタントに渡して使えるデザイン用スキルのセットです。

Google Material 3、Apple Human Interface Guidelines、Microsoft Fluent 2、IBM Carbon、Ant Design に共通する考え方を、独自の言葉でまとめ直しました。見た目のテーマは「紙と墨」（纸墨）。温かみのある紙色の背景、明朝体の見出し、細い罫線が特徴で、ライトとダークの両方に対応しています。

> デモページと `SKILL.md` は現在中国語のみです。文字サイズも中国語の文章に合わせて調整しています。

## 見てみる

リポジトリをダウンロードして `index.html` をダブルクリックするだけです。インストールは不要で、GitHub Pages でもそのまま動きます。

## 5 つのテンプレート

| ファイル | ページを開く目的 | 主な参考元 |
|---|---|---|
| `templates/a-today.html` | 今やるべきことを知る | Apple |
| `templates/b-split.html` | 多くの項目から 1 つを選んでじっくり読む | Google |
| `templates/c-desk.html` | 長時間、手を動かして作業する | Microsoft |
| `templates/d-report.html` | 数字の意味を理解する | IBM |
| `templates/e-ledger.html` | 多数の記録を検索、確認、編集する | Ant Design |

## 使い方

- **自分でページを作る場合：** `paper.css` を読み込み、必要なテンプレートの `<main>` の中身をコピーして、実際のデータに置き換えます。見た目を変えるときは `:root` の変数だけを編集します。
- **AI アシスタントに任せる場合：** フォルダー全体をスキルとして使うか、先に `SKILL.md` を読ませてから「テンプレート A でホームページを作って」と伝えます。

## 5 つのガイドラインに共通する考え方

1. 1 つの領域で目立たせる操作は 1 つだけにする。
2. 枠で囲むより、余白の距離でまとまりを示す。
3. アクセントカラーは控えめに使い、色だけで意味を伝えない。
4. サイズはすべて共通の基準値から選ぶ。
5. 文章は短く具体的に。エラーのときは、次にどうすればよいかを伝える。

考え方が分かれる点では、中国語の読みやすさと長時間の利用を優先しました。UI の文字は 15 px、長文は 17 px、余白は 4 px から、クリック領域は 44 px（タッチ画面では 48 px）です。

## 出典と免責事項

原文は各公式サイトをご覧ください。

- [Material Design 3](https://m3.material.io)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Fluent 2](https://fluent2.microsoft.design)
- [Carbon Design System](https://www.carbondesignsystem.com)
- [Ant Design](https://ant.design/docs/spec/introduce)

このリポジトリには、上記 5 つのガイドラインの原文、画像、フォント、アイコン、ロゴは含まれていません。名称と商標は各権利者に帰属します。本プロジェクトは各社と関係がなく、承認も受けていません。

## ライセンス

[MIT](LICENSE)
