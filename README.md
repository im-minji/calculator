# 계산기

아이폰 기본 계산기를 본뜬 React 웹 계산기.

현재 1단계: 숫자 버튼 입력이 디스플레이에 표시되고(최대 9자리), AC로 초기화됩니다.
사칙연산 등 계산 기능과 디자인 다듬기는 이후 단계에서 진행 예정.

## 기술 스택

- React 19 + TypeScript
- Vite (개발 서버 / 빌드)
- Vitest + React Testing Library (테스트)

## 명령어

```bash
npm install      # 의존성 설치
npm run dev      # 개발 서버 (http://localhost:5173)
npm test         # 테스트 실행
npm run build    # 프로덕션 빌드
npm run lint     # 린트
```

## 구조

```
src/
├── App.tsx        # 디스플레이 상태 보유, 버튼 클릭 핸들링
├── Display.tsx    # 현재 입력값 표시
├── Button.tsx     # 버튼 1개 (variant/wide 스타일 클래스)
├── buttons.ts     # 아이폰 계산기 버튼 배치 데이터
└── App.css        # 그리드 레이아웃
```

설계 문서: `docs/superpowers/specs/`, 구현 계획: `docs/superpowers/plans/`
