import { describe, it, expect } from 'vitest'
import { parseCommand } from '@/utils/parseCommand'

describe('parseCommand', () => {
  it.each([
    ['saluda', 'greet'],
    ['Saluda!', 'greet'],
    ['  si us plau saluda  ', 'greet'],
    ['ajuda', 'help'],
    ['AJUDA', 'help'],
    ['esborra', 'clear'],
    ['Esborra!', 'clear'],
    ['borrar', 'clear'],
    ['BORRAR.', 'clear'],
    ['mode fosc', 'dark'],
    ['Mode fosc.', 'dark'],
    ['MODE FOSC!', 'dark'],
    ['mode clar', 'light'],
    ['Mode clar.', 'light'],
    ['MODE CLAR!', 'light']
  ])('"%s" és una comanda de tipus %s', (text, type) => {
    expect(parseCommand(text).type).toBe(type)
  })

  it('retorna unknown amb el text original si no reconeix la comanda', () => {
    expect(parseCommand('fes un cafè')).toEqual({ type: 'unknown', text: 'fes un cafè' })
  })
})
