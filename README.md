# FigureArts · Loja de action figures (V2)

Loja fictícia de estátuas e action figures colecionáveis, com catálogo filtrável, carrinho, favoritos e atendimento pelo WhatsApp. É a segunda versão do projeto: redesenhei a primeira do zero, com foco em vendas, mobile e acessibilidade.

**[Ver a loja no ar](https://joaopmattos.github.io/figurearts-loja/)**

![Página inicial no desktop](docs/preview.png)

| Catálogo | Celular |
|---|---|
| ![Catálogo com filtros](docs/colecao.png) | <img src="docs/celular.png" alt="Página inicial no celular" width="260"> |

## O que tem

**Home (`index.html`)**
- Hero com slider automático, contadores animados e card de destaque.
- Faixa de benefícios em loop e carrossel de destaques.
- Franquias, pré-venda com contagem regressiva, depoimentos e canais de atendimento.
- Perguntas frequentes em acordeão e newsletter.

**Catálogo (`colecao.html`)**
- Busca em tempo real.
- Filtros por franquia, escala, preço máximo e disponibilidade, além de ordenação.
- Contagem de peças encontradas e aviso quando nada é encontrado.

**Em todo o site**
- Carrinho e favoritos salvos no navegador (`localStorage`).
- Modal de produto com galeria de imagens e parcelamento calculado.
- O pedido é enviado pelo WhatsApp com a mensagem já preenchida.
- Menu mobile, toasts de confirmação e animações de entrada.

## Estrutura

```
index.html        home
colecao.html      catálogo
assets/
  css/style.css   estilos (tokens de cor e espaçamento em :root)
  js/data.js      produtos, slides do hero e dados da loja (WhatsApp, e-mail)
  js/main.js      header, menu mobile, carrinho, favoritos, modal, toasts
  js/home.js      slider, contadores, carrossel, contagem regressiva, FAQ
  js/colecao.js   busca, filtros e ordenação
```

Para adaptar, edite `STORE` e `products` em `assets/js/data.js` e as cores no `:root` do `style.css`.

Feito em HTML, CSS e JavaScript puros, sem framework e sem build.

> Projeto de estudo e portfólio. A loja, os preços e os depoimentos são fictícios. As imagens dos produtos pertencem aos seus fabricantes e aparecem aqui só como ilustração.

---

Feito por [João Pedro Mattos](https://joaopmattos.github.io/Portfolio-V2/), dev front-end.
