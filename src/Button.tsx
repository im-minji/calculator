import type { ButtonVariant } from './buttons'

interface ButtonProps {
  label: string
  variant: ButtonVariant
  wide?: boolean
  onClick: () => void
}

export function Button({ label, variant, wide = false, onClick }: ButtonProps) {
  const className = `button ${variant}${wide ? ' wide' : ''}`
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  )
}
