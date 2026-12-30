# paper-ink-ui

[English](README.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | Português (Brasil)

Cinco modelos de páginas web e uma skill de design pronta para usar com um assistente de IA.

O projeto reúne as ideias em comum do Google Material 3, das Human Interface Guidelines da Apple, do Microsoft Fluent 2, do IBM Carbon e do Ant Design, reescritas com nossas próprias palavras. O estilo se chama “Papel e tinta” (纸墨): fundo quente cor de papel, títulos com serifa e linhas finas, nos temas claro e escuro.

> Por enquanto, as páginas de demonstração e o `SKILL.md` estão só em chinês, e os tamanhos de letra foram ajustados para textos em chinês.

## Veja funcionando

Baixe o repositório e dê dois cliques em `index.html`. Não é preciso instalar nada. Também funciona no GitHub Pages.

## Os cinco modelos

| Arquivo | O que a pessoa veio fazer | Principal influência |
|---|---|---|
| `templates/a-today.html` | Saber o que fazer agora | Apple |
| `templates/b-split.html` | Escolher um item entre muitos e ler com atenção | Google |
| `templates/c-desk.html` | Trabalhar ativamente por um longo período | Microsoft |
| `templates/d-report.html` | Entender um conjunto de números | IBM |
| `templates/e-ledger.html` | Buscar, conferir e editar muitos registros | Ant Design |

## Como usar

- **Se você mesmo vai criar a página:** inclua o `paper.css`, copie o conteúdo de `<main>` do modelo desejado e coloque seus dados reais. Para mudar a aparência, edite apenas as variáveis em `:root`.
- **Se você usa um assistente de IA:** use a pasta inteira como skill, ou peça que ele leia primeiro o `SKILL.md` e depois diga “use o modelo A na página inicial”.

## O que os cinco guias têm em comum

1. Uma única ação principal por área.
2. Agrupar pelo espaçamento e usar menos caixas.
3. Usar cores de destaque com moderação e nunca depender só da cor.
4. Tirar todos os tamanhos de uma mesma escala.
5. Escrever textos curtos e específicos e, quando algo der errado, dizer o que fazer.

Onde os guias divergem, este projeto escolhe o que funciona melhor para a leitura em chinês e para longas sessões: texto de interface de 15 px, textos longos de 17 px, espaçamento a partir de 4 px e áreas de clique de 44 px (48 px em telas sensíveis ao toque).

## Fontes e aviso legal

Para consultar os guias originais, visite os sites oficiais:

- [Material Design 3](https://m3.material.io)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Fluent 2](https://fluent2.microsoft.design)
- [Carbon Design System](https://www.carbondesignsystem.com)
- [Ant Design](https://ant.design/docs/spec/introduce)

Este repositório não contém textos originais, imagens, fontes, ícones ou logotipos desses cinco guias. Todos os nomes e marcas pertencem aos seus respectivos donos. Este projeto não é afiliado a eles nem endossado por eles.

## Licença

[MIT](LICENSE)
