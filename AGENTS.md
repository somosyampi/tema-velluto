# tema-velluto

O Velluto é um tema de beleza da vitrine nova da Yampi. A plataforma da Yampi monta o modelo de cada página com o
núcleo (`@yampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o uso; este
arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets (Rosé, Noir e Champagne).
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`: o `src/page.tsx` só monta a página.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`), o que mais de uma seção usa (`shared.tsx`, `card.tsx`, `listing.tsx`, `tones.ts` e
  `social.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: um CSS só, com os tokens em `:root`, e as fontes em `fonts.css`.
- `public/`: fontes e imagens, servidas em `/_yampi/tema/`.
- `demo/banners/`: os banners de demonstração em webp, com os HTML de origem e os créditos das fotos. Ficam fora
  de `public/` para não irem no pacote do tema; as fotos são lidas pela URL do banco e não entram no git.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@yampi/store-components`, use só as peças de comportamento
   (preço, carrinho, variação, filtros, `https`), não seções inteiras. O card de produto é do tema (`src/card.tsx`).
3. **Só quatro pacotes:** `react`, `react-dom`, `@yampi/store-components` e `@yampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Uma ilha é um componente `'use client'`,
   exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. Menu, busca, filtros, ordenação, pontos do look e
   cartela de tons são popover, `<details>` e rádios; o resto do `client.tsx` só liga o vídeo do banner depois do
   load e põe o foco no campo da busca.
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

- Toda mudança entra por branch e pull request, com a label `headless-store`. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
