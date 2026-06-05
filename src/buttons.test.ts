import { describe, it, expect } from 'vitest'
import { BUTTONS } from './buttons'

describe('BUTTONS', () => {
  it('has 19 buttons in iPhone calculator order', () => {
    expect(BUTTONS.map((b) => b.label)).toEqual([
      'AC', '±', '%', '÷',
      '7', '8', '9', '×',
      '4', '5', '6', '−',
      '1', '2', '3', '+',
      '0', '.', '=',
    ])
  })

  it('marks 0 as wide and no other button', () => {
    const wide = BUTTONS.filter((b) => b.wide)
    expect(wide.map((b) => b.label)).toEqual(['0'])
  })

  it('assigns variants by button role', () => {
    const byLabel = Object.fromEntries(BUTTONS.map((b) => [b.label, b.variant]))
    expect(byLabel['AC']).toBe('function')
    expect(byLabel['÷']).toBe('operator')
    expect(byLabel['=']).toBe('operator')
    expect(byLabel['7']).toBe('digit')
    expect(byLabel['.']).toBe('digit')
  })
})
