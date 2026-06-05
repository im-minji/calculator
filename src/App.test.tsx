import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import App from './App'

function display() {
  return screen.getByTestId('display')
}

async function clickButtons(user: UserEvent, labels: string[]) {
  for (const label of labels) {
    await user.click(screen.getByRole('button', { name: label }))
  }
}

describe('App', () => {
  it('shows 0 initially', () => {
    render(<App />)
    expect(display()).toHaveTextContent('0')
  })

  it('appends digits', async () => {
    const user = userEvent.setup()
    render(<App />)
    await clickButtons(user, ['1', '2'])
    expect(display()).toHaveTextContent('12')
  })

  it('replaces leading 0 instead of appending', async () => {
    const user = userEvent.setup()
    render(<App />)
    await clickButtons(user, ['5'])
    expect(display()).toHaveTextContent(/^5$/)
  })

  it('ignores digits beyond 9 digits', async () => {
    const user = userEvent.setup()
    render(<App />)
    await clickButtons(user, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '5'])
    expect(display()).toHaveTextContent(/^123456789$/)
  })

  it('resets to 0 when AC is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)
    await clickButtons(user, ['7', '7', 'AC'])
    expect(display()).toHaveTextContent(/^0$/)
  })

  it('does nothing for unimplemented buttons', async () => {
    const user = userEvent.setup()
    render(<App />)
    await clickButtons(user, ['1', '+', '±', '%', '.', '='])
    expect(display()).toHaveTextContent(/^1$/)
  })

  it('renders all 19 buttons', () => {
    render(<App />)
    expect(screen.getAllByRole('button')).toHaveLength(19)
  })
})
