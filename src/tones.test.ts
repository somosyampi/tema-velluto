import assert from 'node:assert/strict'
import { test } from 'node:test'
import { toneColor, toneStyles } from './tones.ts'

test('a cor vem da lista do lojista, do nome ou de nenhum dos dois', () => {
  assert.equal(toneColor('Pillow Talk', [{ name: 'pillow talk', color: '#c88b83' }]), '#c88b83')
  assert.equal(toneColor('Rosé Nude'), '#d89a9e')
  assert.equal(toneColor('Off-White'), '#efe8dc')
  assert.equal(toneColor('Vermelho Cereja'), '#b3202a')
  assert.equal(toneColor('Pillow Talk'), null)
})

test('só a variação de cor com todos os tons conhecidos vira bolinhas, com o nome escapado', () => {
  const values = (...names: string[]) => ({ data: names.map((value, id) => ({ id, value })) })
  const { toned, css } = toneStyles(
    [
      { id: 1, name: 'Tamanho', values: values('P', 'M') },
      { id: 2, name: 'Cor', values: values('Bordô', 'Nude</style>') },
      { id: 3, name: 'Tons', values: values('Nude', 'Pillow Talk') },
    ],
    [],
  )
  assert.equal(toned, '2')
  assert.match(css, /\.options:nth-of-type\(2\)>button:nth-of-type\(1\)\{--tone:#6e1f2f\}/)
  assert.ok(!css.includes('<'))
  assert.ok(css.includes('"Bord\\f4 "'))
})
