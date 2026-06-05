# 계산기 1단계 (숫자 입력 표시) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 아이폰 기본 계산기 레이아웃의 React 웹 계산기 — 숫자 버튼 입력이 디스플레이에 표시되고 AC로 초기화되는 단계까지 구현.

**Architecture:** Vite + React + TypeScript SPA. `App`이 디스플레이 문자열 상태(`useState<string>`)를 단독 보유하고, `Display`(표시 전용)와 `Button`(버튼 1개 렌더링) 컴포넌트에 props로 전달. 버튼 배치는 `buttons.ts` 데이터 배열로 정의해 그리드로 렌더링. 백엔드 없음 — Node.js는 개발 도구로만 사용.

**Tech Stack:** React 19, TypeScript, Vite, Vitest, @testing-library/react, @testing-library/user-event, @testing-library/jest-dom

**Spec:** `docs/superpowers/specs/2026-06-05-calculator-display-design.md`

---

## 파일 구조

| 파일 | 책임 |
|------|------|
| `src/buttons.ts` | 버튼 배치 데이터 + 타입 (`ButtonConfig`, `ButtonVariant`) |
| `src/Display.tsx` | 디스플레이 값 표시 전용 컴포넌트 |
| `src/Button.tsx` | 버튼 1개 렌더링 (variant/wide에 따른 클래스) |
| `src/App.tsx` | 디스플레이 상태 보유, 클릭 핸들링, 전체 조립 |
| `src/App.css` | 계산기 그리드 레이아웃 (기본 수준) |
| `src/index.css` | 페이지 기본 스타일 (Vite 기본값 교체) |
| `src/setupTests.ts` | jest-dom matcher 등록 |
| `vite.config.ts` | Vite + Vitest 설정 |
| `src/*.test.tsx` | 각 컴포넌트/통합 테스트 |

---

### Task 1: Vite 프로젝트 스캐폴딩 + 테스트 환경 구성

**Files:**
- Create: 프로젝트 루트 전체 (Vite react-ts 템플릿)
- Create: `src/setupTests.ts`
- Modify: `vite.config.ts`
- Modify: `package.json` (test 스크립트)

루트에 이미 `docs/`와 `.git/`이 있으므로 임시 폴더에 스캐폴딩 후 루트로 이동한다.

- [ ] **Step 1: Vite react-ts 템플릿 스캐폴딩**

```bash
cd /Users/imminji/Desktop/workspace/calculator
npm create vite@latest tmp-scaffold -- --template react-ts
mv tmp-scaffold/* tmp-scaffold/.gitignore .
rmdir tmp-scaffold
```

Expected: `package.json`, `vite.config.ts`, `src/`, `index.html` 등이 루트에 생성됨.

- [ ] **Step 2: 의존성 설치**

```bash
npm install
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

Expected: 에러 없이 설치 완료.

- [ ] **Step 3: Vitest 설정**

`vite.config.ts`를 다음 내용으로 교체:

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
})
```

`src/setupTests.ts` 생성:

```ts
import '@testing-library/jest-dom/vitest'
```

`package.json`의 `"scripts"`에 추가:

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 4: 스모크 테스트로 환경 검증**

`src/smoke.test.tsx` 생성:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

describe('test environment', () => {
  it('renders a component and queries it', () => {
    render(<div>hello</div>)
    expect(screen.getByText('hello')).toBeInTheDocument()
  })
})
```

Run: `npm test`
Expected: PASS (1 passed)

- [ ] **Step 5: 스모크 테스트 삭제 후 커밋**

```bash
rm src/smoke.test.tsx
git add -A
git commit -m "chore: Vite react-ts 스캐폴딩 + Vitest/RTL 테스트 환경 구성"
```

---

### Task 2: 버튼 배치 데이터 (`buttons.ts`)

**Files:**
- Create: `src/buttons.ts`
- Test: `src/buttons.test.ts`

- [ ] **Step 1: 실패하는 테스트 작성**

`src/buttons.test.ts`:

```ts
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
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm test`
Expected: FAIL — `Cannot find module './buttons'` 또는 유사 에러

- [ ] **Step 3: 구현**

`src/buttons.ts`:

```ts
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
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm test`
Expected: PASS (3 passed)

- [ ] **Step 5: 커밋**

```bash
git add src/buttons.ts src/buttons.test.ts
git commit -m "feat: 아이폰 계산기 버튼 배치 데이터 추가"
```

---

### Task 3: `Display` 컴포넌트

**Files:**
- Create: `src/Display.tsx`
- Test: `src/Display.test.tsx`

- [ ] **Step 1: 실패하는 테스트 작성**

`src/Display.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Display } from './Display'

describe('Display', () => {
  it('shows the given value', () => {
    render(<Display value="123" />)
    expect(screen.getByTestId('display')).toHaveTextContent('123')
  })
})
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm test`
Expected: FAIL — `Cannot find module './Display'`

- [ ] **Step 3: 구현**

`src/Display.tsx`:

```tsx
interface DisplayProps {
  value: string
}

export function Display({ value }: DisplayProps) {
  return (
    <div className="display" data-testid="display">
      {value}
    </div>
  )
}
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm test`
Expected: PASS

- [ ] **Step 5: 커밋**

```bash
git add src/Display.tsx src/Display.test.tsx
git commit -m "feat: Display 컴포넌트 추가"
```

---

### Task 4: `Button` 컴포넌트

**Files:**
- Create: `src/Button.tsx`
- Test: `src/Button.test.tsx`

- [ ] **Step 1: 실패하는 테스트 작성**

`src/Button.test.tsx`:

```tsx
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
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm test`
Expected: FAIL — `Cannot find module './Button'`

- [ ] **Step 3: 구현**

`src/Button.tsx`:

```tsx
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
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm test`
Expected: PASS

- [ ] **Step 5: 커밋**

```bash
git add src/Button.tsx src/Button.test.tsx
git commit -m "feat: Button 컴포넌트 추가"
```

---

### Task 5: `App` 통합 — 숫자 입력 / 9자리 제한 / AC

**Files:**
- Modify: `src/App.tsx` (Vite 기본 내용 교체)
- Test: `src/App.test.tsx`

스펙의 동작 규칙: 숫자는 이어붙임(디스플레이가 `0`이면 교체), 최대 9자리, AC는 `0`으로 초기화, 나머지 버튼은 동작 없음.

- [ ] **Step 1: 실패하는 테스트 작성**

`src/App.test.tsx`:

```tsx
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
```

- [ ] **Step 2: 테스트 실패 확인**

Run: `npm test`
Expected: FAIL — 기본 Vite `App`에는 디스플레이/버튼이 없으므로 `getByTestId('display')` 등에서 실패

- [ ] **Step 3: 구현**

`src/App.tsx`를 다음 내용으로 교체:

```tsx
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
```

- [ ] **Step 4: 테스트 통과 확인**

Run: `npm test`
Expected: PASS (전체 테스트 모두 통과)

- [ ] **Step 5: 커밋**

```bash
git add src/App.tsx src/App.test.tsx
git commit -m "feat: 숫자 입력 표시와 AC 초기화 구현"
```

---

### Task 6: 기본 레이아웃 CSS + 브라우저 확인

**Files:**
- Modify: `src/App.css` (Vite 기본 내용 교체)
- Modify: `src/index.css` (Vite 기본 내용 교체)
- Delete: `src/assets/react.svg` (미사용 보일러플레이트)

- [ ] **Step 1: `src/index.css` 교체**

```css
body {
  margin: 0;
  background: #000;
  font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif;
}
```

- [ ] **Step 2: `src/App.css` 교체**

```css
.calculator {
  width: 320px;
  margin: 40px auto;
}

.display {
  color: #fff;
  font-size: 56px;
  font-weight: 300;
  text-align: right;
  padding: 16px 20px 8px;
  overflow: hidden;
  white-space: nowrap;
}

.keypad {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  padding: 10px;
}

.button {
  aspect-ratio: 1;
  border-radius: 50%;
  border: none;
  font-size: 26px;
  cursor: pointer;
}

.button.digit {
  background: #333;
  color: #fff;
}

.button.operator {
  background: #f90;
  color: #fff;
}

.button.function {
  background: #a5a5a5;
  color: #000;
}

.button.wide {
  grid-column: span 2;
  aspect-ratio: auto;
  border-radius: 36px;
  text-align: left;
  padding-left: 28px;
}
```

- [ ] **Step 3: 미사용 보일러플레이트 삭제**

```bash
rm -f src/assets/react.svg
rmdir src/assets 2>/dev/null || true
```

- [ ] **Step 4: 전체 테스트 + 빌드 확인**

```bash
npm test
npm run build
```

Expected: 테스트 전체 PASS, 빌드 에러 없음

- [ ] **Step 5: 개발 서버로 브라우저 확인**

```bash
npm run dev
```

확인 사항: 4열 그리드에 19개 버튼, `0`이 2칸 폭, 숫자 클릭 시 디스플레이 갱신, AC로 초기화.

- [ ] **Step 6: 커밋**

```bash
git add -A
git commit -m "feat: 아이폰 계산기 스타일 기본 레이아웃 CSS 추가"
```
