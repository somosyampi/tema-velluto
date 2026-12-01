# Banners de demonstração

Banners do Velluto para as lojas de demonstração e a divulgação do tema, com o texto já na imagem. As fotos são
de domínio público ([créditos](CREDITS.md)).

## Principais

Cada um em duas versões: `-computador` (2400 × 1000) e `-celular` (1080 × 1440). Use no **Banner principal**,
com a altura "Da arte" e o título em branco.

| Banner | Campanha | Paleta |
| --- | --- | --- |
| `principal-1` | Lançamento: novos tons aveludados | Rosé |
| `principal-2` | Coleção: Noite em bordô | Noir |
| `principal-3` | Promoção: até 30% off na Semana da beleza | Rosé, com fundo bordô |
| `principal-4` | Presente: kits a partir de R$ 189,90 | Champagne |
| `principal-5` | Institucional: o ritual da sua beleza | Rosé |
| `principal-6` | Perfumaria: perfumes de assinatura | Rosé |

## Secundários

1200 × 1500, para os **Banners promocionais** lado a lado, com o formato da foto "Reto".

| Banner | Campanha | Paleta |
| --- | --- | --- |
| `secundario-1` | Cartela de tons | Rosé |
| `secundario-2` | Pincéis | Noir |
| `secundario-3` | Pele: pós e blushes | Champagne |
| `secundario-4` | Kits de presente | Rosé, com fundo bordô |

## Como refazer

Cada banner é um HTML com o `banner.css` e as fontes de `public/fonts/`. Abra-o no Chrome com
`--allow-file-access-from-files`, para as fontes carregarem, numa janela do tamanho do banner (em pé, sai a
versão de celular), capture a tela e converta com `cwebp -q 82`.
