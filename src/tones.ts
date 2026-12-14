import type { Variation } from '@useyampi/store-components/lib/types'

export type Tone = { name: string | null; color: string | null }

const NAMED: Record<string, string> = {
  preto: '#1d1a1a',
  branco: '#f6f3ef',
  'off white': '#efe8dc',
  marfim: '#f3ead8',
  porcelana: '#f3dfd3',
  baunilha: '#f1e2c6',
  bege: '#d8bfa4',
  areia: '#d9c2a3',
  nude: '#d4a48a',
  pessego: '#f2b59a',
  mel: '#c68e3f',
  caramelo: '#a86b3c',
  canela: '#a0603e',
  avela: '#9c6b4e',
  castanho: '#6a4a3a',
  marrom: '#6b4430',
  chocolate: '#5a3424',
  cafe: '#4b3020',
  bronze: '#a66e3f',
  cobre: '#b4673e',
  dourado: '#c9a45c',
  ouro: '#c9a45c',
  champagne: '#e6d3b3',
  prata: '#b9bcc2',
  rose: '#d89a9e',
  rosa: '#e3a1b2',
  pink: '#e0528a',
  fucsia: '#c2185b',
  magenta: '#b0306a',
  coral: '#f07f6a',
  laranja: '#e87a3d',
  terracota: '#b5583a',
  vermelho: '#b3202a',
  cereja: '#8e1630',
  framboesa: '#a3234c',
  vinho: '#6b1a2a',
  bordo: '#6e1f2f',
  marsala: '#8a3b3e',
  ameixa: '#5e2d4a',
  malva: '#b784a7',
  lilas: '#c3a3d1',
  roxo: '#6a3d7a',
  violeta: '#7f4fa0',
  azul: '#2e5ba8',
  marinho: '#1f2a44',
  verde: '#3f7a4f',
  oliva: '#6b6b3a',
  amarelo: '#e8c547',
  cinza: '#8c8c8c',
  grafite: '#4a4a4a',
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i
const TONE_VARIATION = /^(cor|cores|tom|tons|tonalidade|tonalidades|shade|shades|color|colour)\b/

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

export const hex = (value: unknown) => (typeof value === 'string' && HEX.test(value) ? value : null)

export const isToneVariation = (name: string) => TONE_VARIATION.test(plain(name))

// ponytail: vale a lista do lojista e, depois, a primeira cor da tabela que aparece no nome do tom; nomes criativos
// ("Pillow Talk") só ganham cor pela lista. Quando a plataforma mandar o `color` da variação, ele vem antes de tudo.
export function toneColor(name: string, own: Tone[] = []) {
  const key = plain(name)
  const mine = hex(own.find((tone) => tone.name && plain(tone.name) === key)?.color)
  if (mine) return mine
  const padded = ` ${key} `
  const word = Object.keys(NAMED)
    .filter((named) => padded.includes(` ${named} `))
    .sort((a, b) => padded.indexOf(` ${a} `) - padded.indexOf(` ${b} `))[0]
  return word ? NAMED[word] : null
}

const cssString = (text: string) => `"${[...text].map((char) => (/[a-zA-Z0-9 ]/.test(char) ? char : `\\${char.codePointAt(0)!.toString(16)} `)).join('')}"`

export function toneStyles(variations: Variation[], own: Tone[]) {
  const toned: number[] = []
  const pressed: string[] = []
  const hovered: string[] = []
  const colors: string[] = []

  variations.forEach((variation, index) => {
    if (index > 2 || !isToneVariation(variation.name)) return
    const values = variation.values.data
    const found = values.map((value) => hex((value as { color?: unknown }).color) ?? toneColor(value.value, own))
    if (!values.length || found.some((color) => !color)) return
    toned.push(index + 1)
    const options = `.product-info>.options:nth-of-type(${index + 1})`
    values.forEach((value, position) => {
      const button = `button:nth-of-type(${position + 1})`
      colors.push(`${options}>${button}{--tone:${found[position]}}`)
      pressed.push(`${options}:has(>${button}[aria-pressed="true"])>legend::after{content:${cssString(value.value)}}`)
      hovered.push(`${options}:has(>${button}:hover)>legend::after{content:${cssString(value.value)}}`)
    })
  })

  return { toned: toned.join(' '), css: [...colors, ...pressed, ...hovered].join('') }
}
