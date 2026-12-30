# 纸墨 paper-ink-ui

[English](README.md) | 简体中文 | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português (Brasil)](README.pt-BR.md)

五套中文网页骨架，加一份给 AI 用的设计 skill。

它从谷歌 Material 3、苹果 HIG、微软 Fluent 2、IBM Carbon 和蚂蚁 Ant Design 中提炼共通之处，用自己的话重新写成，再配上暖纸底、宋体标题的「纸墨」外观。

## 看效果

下载后双击 `index.html` 即可，不用安装任何东西。放到 GitHub Pages 上也能直接打开。

## 五套骨架

| 文件 | 使用者来做什么 | 主要参考 |
|---|---|---|
| `templates/a-today.html` | 知道现在该做哪件事 | 苹果 |
| `templates/b-split.html` | 在许多条目里挑一条细看 | 谷歌 |
| `templates/c-desk.html` | 长时间动手 | 微软 |
| `templates/d-report.html` | 看懂一组数字 | IBM |
| `templates/e-ledger.html` | 查找、核对、修改许多记录 | 蚂蚁 |

## 怎么用

- **自己写网页：** 引入 `paper.css`，复制对应骨架里 `<main>` 的内容，换成真实数据。想换外观，只改 `:root` 里的变量。
- **交给 AI：** 把整个文件夹作为 skill 使用，或者让 AI 先读 `SKILL.md`，再说「用 A 骨架做首页」。

## 五套规范的共识

五套规范各有侧重，许多做法却殊途同归：

1. 每个区域只突出一个主要操作。
2. 用间距区分内容，少用边框。
3. 强调色点到为止，也不单靠颜色传达含义。
4. 所有尺寸取自同一套标准。
5. 文案简短具体，出错时告诉用户下一步怎么做。

规范之间有分歧时，本项目优先照顾中文阅读和长时间使用：界面文字 15 px，长文 17 px，间距从 4 px 起，点击区域 44 px，触屏上为 48 px。

## 出处与声明

想看原文，请去各家官网：

- [Material Design 3](https://m3.material.io)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Fluent 2](https://fluent2.microsoft.design)
- [Carbon Design System](https://www.carbondesignsystem.com)
- [Ant Design](https://ant.design/docs/spec/introduce)

本仓库不含这五家的原文、图片、字体、图标或标志。各名称和商标归各自所有。本项目与它们没有关系，也未经它们认可。

## 许可证

[MIT](LICENSE)
