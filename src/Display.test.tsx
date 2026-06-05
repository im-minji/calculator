import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Display } from './Display'

describe('Display', () => {
  it('shows the given value', () => {
    render(<Display value="123" />)
    expect(screen.getByTestId('display')).toHaveTextContent('123')
  })
})
