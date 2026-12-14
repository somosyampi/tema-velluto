# tema-velluto

O Velluto é um tema de beleza da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com o
núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este
arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets (Rosé, Noir e Champagne).
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`: o `src/page.tsx` só monta a página.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`), o que mais de uma seção usa (`shared.tsx`, `card.tsx`, `listing.tsx`, `tones.ts` e
  `social.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: um CSS só, com os tokens em `:root`, e as fontes em `fonts.css`.
- `public/`: fontes e imagens, servidas em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, carrinho, variação, filtros, `https`), não seções inteiras. O card de produto é do tema (`src/card.tsx`).
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Uma ilha é um componente `'use client'`,
   exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. Menu, busca, filtros, ordenação, pontos do look e
   cartela de tons são popover, `<details>` e rádios; o resto do `client.tsx` só liga o vídeo do banner depois do
   load.
5. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
6. **Host externo** (imagem, iframe, vídeo) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
7. **Um CSS só,** sem framework: cada regra pesa em todas as páginas. Cor, fonte e medida vêm dos tokens das
   configurações globais (`css` no `settings_schema.json`); seção com cor própria usa `--block-bg` e `--block-fg`.
8. **Os estilos são configurações globais.** Cabeçalho, menu, sacola, rodapé, card, galeria, informações do
   produto e filtros têm cada um 2 ou 3 desenhos, escolhidos em `select` no `settings_schema.json`, para que os
   presets os combinem. Estilo novo muda o desenho, não só a cor.
9. **Valor padrão não afirma nada pelo lojista.** Texto padrão é exemplo editável; avaliação, preço e política
   de verdade só entram com os dados da loja. Seção que pede dado da loja mostra exemplo só na prévia do editor.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit à sacola" (`addKit`, `KIT_LABELS`, da página de produto), com a palavra "sacola" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. Os ícones `shield` e
  `check` das garantias estão no `src/icons.ts`.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `banners`, `callout`,
  `carousel`, `faq`, `ingredients`, `perks`, `story`, `testimonials`, `text` e `video`. As outras (`categories`,
  `feature`, `gift-kits`, `shades`, `shelf` e `shop-look`) ficaram de fora: listam outros produtos, levam para
  outras páginas da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia, com a
  tela cheia como padrão. Na tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco
  do fim do `styles/theme.css` leva os banners até a borda, dá à vitrine de 4 a 6 colunas e aumenta a galeria do
  produto; o texto longo (`.prose`) fica em 72ch.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: ao lado das fotos, o padrão, com a descrição aberta e os detalhes numa lista elegante
  enquanto a galeria acompanha a rolagem (`data-info="side"`), e acordeão ou abas, como na configuração global.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto:
  medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** beleza de luxo (maquiagem, perfumaria e cuidados com a pele), com cara de boutique e de presente.
- **Tom:** sensorial e sofisticado, em nude, rosé e bordô com toques de dourado. Os textos falam de pele, tom e
  textura ("Tons que acompanham a pele, texturas que pedem toque") e dizem "sacola". A palavra do título entre
  `*asteriscos*` sai em itálico (`title_accent`).
- **Tipografia:** Instrument Serif nos títulos, serifa estreita e delicada, grande e de linha justa (102%);
  Montserrat no texto, em 15px e com folga (165%). Rótulos em 11px, maiúsculos e bem espaçados, com um fio
  dourado antes; botões em maiúsculas espaçadas. A Playfair Display é a alternativa dos títulos, no Noir.
- **Cores:** `--bg` nude, `--surface` rosé, `--text` ameixa quase preta, `--accent` bordô (botão, aviso, rótulo),
  `--gold` nos fios e detalhes, `--sale-bg` framboesa no selo de promoção e `--save` verde. O rodapé é escuro.
- **Formas e ritmo:** foto em arco (`media_shape`), a assinatura do tema; botão em pílula de 50px e cantos de 4px
  no resto. Página de até 1400px e seções de 56 a 120px vezes `density`. O card é centrado, com o nome na fonte
  dos títulos sobre a superfície rosé, e a foto entra multiplicada (`card_blend`): o fundo branco do produto some.
- **Variações:** cabeçalho clássico, em linha ou mínimo; sacola lateral, central ou flutuante; rodapé em colunas,
  centralizado ou marca grande; card clássico, em cartão ou em moldura; galeria ao lado, embaixo ou em grade;
  filtros na lateral, no topo ou na gaveta; banner principal inteiro ou dividido, com vídeo; categorias em linha
  ou em grade. Cada seção com foto escolhe a forma dela (arco, suave, reta, oval ou a do tema).
- **Presets:** Rosé (o padrão), Noir (quase preto com dourado, Playfair em maiúsculas, tudo reto, card em cartão,
  cabeçalho transparente) e Champagne (creme e caramelo, títulos em maiúsculas sem itálico, foto oval, card em
  moldura, mais compacto).
- **Fotos:** produto em fundo branco ou nude; nos banners, texturas (batom, pó, gota de sérum), frascos e
  flores em luz suave, pele e mãos de perto, sem rosto identificável nem logo de marca.
- **Evite:** cor fria ou saturada, título pesado ou sem serifa, canto reto em tudo (o arco é a identidade),
  selo de desconto em excesso e linguagem de liquidação.

## As tonalidades

A variação cujo nome começa com cor, tom ou tonalidade vira bolinhas na página de produto. O `src/tones.ts` acha
a cor de cada valor (a da plataforma, quando ela mandar; a lista "Cores dos tons" das configurações; ou a tabela
de nomes comuns) e escreve um `<style>` curto na página, por posição (`.options:nth-of-type`), porque a
`ProductView` do pacote desenha os botões. Sem cor para todos os valores, a variação fica em botões de texto. O
`npm test` confere essa conta.

## Antes de dar por pronto

- `npm test` e `npm run build`: o primeiro confere as tonalidades; o segundo valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, em 390, 768 e 1440 px, na prévia de uma loja
  de teste: o `yampi theme push` devolve o link. Confira também os três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
