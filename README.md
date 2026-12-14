# Velluto

Tema de beleza e cosméticos de luxo da vitrine nova da Yampi: maquiagem, perfumaria e cuidados com a pele.
Serifadas elegantes, fotos em arco, nude, rosé e bordô com filetes dourados, e seções pensadas para quem
vende tons e fórmulas.

## Usar numa loja

Instale o Velluto pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Seções da página inicial:** banner principal (foto inteira ou dividido, com vídeo em MP4), banners
  promocionais, carrossel de imagens, vitrine de produtos, produtos em destaque, lista de categorias, imagem com
  texto, texto, texto com botão, avaliações em destaque, perguntas frequentes, benefícios e vídeo.
- **Seções de beleza:** cartela de tons (amostras de cor que trocam o produto), compre o look (pontos sobre a
  foto), ingredientes e benefícios, e kits de presente.
- **Tonalidades:** na página de produto, a variação de cor, tom ou tonalidade vira bolinhas de cor. Os nomes
  comuns já têm cor, e o lojista dá cor aos outros nas configurações do tema.
- **Estilos:** cabeçalho clássico, em linha ou mínimo, fixo e transparente sobre o banner, com o menu em gaveta
  lateral ou em tela cheia; sacola lateral, central ou flutuante; rodapé em colunas, centralizado ou com a marca
  grande; card clássico, em cartão ou em moldura; fotos do produto com miniaturas ao lado, embaixo ou em grade, e
  a descrição em acordeão ou em abas; filtros na lateral, no topo ou na gaveta.
- **Configurações:** cores (fundo, superfície, texto, acento, botões, bordas, promoção, cabeçalho, rodapé e barra
  de aviso), fontes e escala dos títulos e do texto, rótulos, botões, largura, espaçamento, cantos, formato das
  fotos, cards de produto e animações.
- **Presets:** Rosé (o padrão, clássico), Noir (escuro, com dourado, cabeçalho transparente, cards em cartão e
  fotos em grade) e Champagne (claro e moderno, cabeçalho mínimo, cards em moldura oval e rodapé centralizado).

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o que o catálogo de temas mostra.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes e os arquivos estáticos.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install`, `npm test` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

Servidas pelo próprio tema, em `woff2`, com os subconjuntos `latin` e `latin-ext`, todas do Google Fonts e sob a
[SIL Open Font License 1.1](https://openfontlicense.org):

- [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), dos títulos;
- [Montserrat](https://fonts.google.com/specimen/Montserrat), do texto;
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display), a alternativa dos títulos, no preset Noir.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença é a MIT
([`LICENSE`](LICENSE)).
