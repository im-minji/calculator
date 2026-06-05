export type ButtonVariant = 'digit' | 'operator' | 'function'

export interface ButtonConfig {
  label: string
  variant: ButtonVariant
  wide?: boolean
}

export const BUTTONS: ButtonConfig[] = [
  { label: 'AC', variant: 'function' },
  { label: '±', variant: 'function' },
  { label: '%', variant: 'function' },
  { label: '÷', variant: 'operator' },
  { label: '7', variant: 'digit' },
  { label: '8', variant: 'digit' },
  { label: '9', variant: 'digit' },
  { label: '×', variant: 'operator' },
  { label: '4', variant: 'digit' },
  { label: '5', variant: 'digit' },
  { label: '6', variant: 'digit' },
  { label: '−', variant: 'operator' },
  { label: '1', variant: 'digit' },
  { label: '2', variant: 'digit' },
  { label: '3', variant: 'digit' },
  { label: '+', variant: 'operator' },
  { label: '0', variant: 'digit', wide: true },
  { label: '.', variant: 'digit' },
  { label: '=', variant: 'operator' },
]
