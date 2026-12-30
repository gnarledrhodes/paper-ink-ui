# paper-ink-ui

English | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português (Brasil)](README.pt-BR.md)

Five web page templates, plus a design skill you can hand to an AI assistant.

It brings together ideas shared by Google Material 3, Apple's Human Interface Guidelines, Microsoft Fluent 2, IBM Carbon and Ant Design, rewritten in our own words. The look is called "Paper & Ink" (纸墨): a warm paper background, serif headings and thin lines, in light and dark themes.

> The demo pages and `SKILL.md` are currently written in Chinese, and the type sizes are tuned for Chinese text.

## See it

Download the repository and double-click `index.html`. There is nothing to install. It also works on GitHub Pages.

## The five templates

| File | What the visitor came to do | Main influence |
|---|---|---|
| `templates/a-today.html` | Find out what to do right now | Apple |
| `templates/b-split.html` | Pick one item from many and read it closely | Google |
| `templates/c-desk.html` | Work hands-on for a long stretch | Microsoft |
| `templates/d-report.html` | Understand a set of numbers | IBM |
| `templates/e-ledger.html` | Find, check and edit many records | Ant Design |

## Use it

- **Building a page yourself:** link `paper.css`, copy the contents of `<main>` from the template you need, and put in your real data. To change the look, edit only the variables in `:root`.
- **Working with an AI assistant:** use the whole folder as a skill, or ask the assistant to read `SKILL.md` first and then say "use template A for the home page".

## What all five systems agree on

1. One main action per area.
2. Group things by distance, and use fewer boxes.
3. Use accent colours sparingly, and never rely on colour alone.
4. Take every size from one shared scale.
5. Keep text short and specific, and when something goes wrong, say what to do next.

Where the systems differ, this project picks what suits Chinese reading and long sessions: 15 px interface text, 17 px long-form text, spacing that starts at 4 px, and 44 px click targets (48 px on touch screens).

## Sources and disclaimer

For the original guidelines, visit the official sites:

- [Material Design 3](https://m3.material.io)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Fluent 2](https://fluent2.microsoft.design)
- [Carbon Design System](https://www.carbondesignsystem.com)
- [Ant Design](https://ant.design/docs/spec/introduce)

This repository contains no original text, images, fonts, icons or logos from these five systems. All names and trademarks belong to their owners. This project is not affiliated with or endorsed by any of them.

## License

[MIT](LICENSE)
