import { useState } from 'react'
import { Display } from './Display'
import { Button } from './Button'
import { BUTTONS } from './buttons'
import './App.css'

const MAX_DIGITS = 9

function App() {
  const [display, setDisplay] = useState('0')

  const handleClick = (label: string) => {
    if (/^\d$/.test(label)) {
      setDisplay((prev) => {
        if (prev === '0') return label
        if (prev.length >= MAX_DIGITS) return prev
        return prev + label
      })
    } else if (label === 'AC') {
      setDisplay('0')
    }
    // 그 외 버튼(± % ÷ × − + = .)은 이후 단계에서 구현
  }

  return (
    <div className="calculator">
      <Display value={display} />
      <div className="keypad">
        {BUTTONS.map((b) => (
          <Button
            key={b.label}
            label={b.label}
            variant={b.variant}
            wide={b.wide}
            onClick={() => handleClick(b.label)}
          />
        ))}
      </div>
    </div>
  )
}

export default App
