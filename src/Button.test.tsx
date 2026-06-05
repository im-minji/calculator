import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('renders label and calls onClick when clicked', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<Button label="7" variant="digit" onClick={onClick} />)

    await user.click(screen.getByRole('button', { name: '7' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('applies variant class', () => {
    render(<Button label="+" variant="operator" onClick={() => {}} />)
    expect(screen.getByRole('button', { name: '+' })).toHaveClass('button', 'operator')
  })

  it('applies wide class only when wide', () => {
    render(<Button label="0" variant="digit" wide onClick={() => {}} />)
    expect(screen.getByRole('button', { name: '0' })).toHaveClass('wide')
  })

  it('does not apply wide class by default', () => {
    render(<Button label="1" variant="digit" onClick={() => {}} />)
    expect(screen.getByRole('button', { name: '1' })).not.toHaveClass('wide')
  })
})
