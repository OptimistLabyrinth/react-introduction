# React Introduction Guide - Implementation Plan

## Overview
Java/JSP/Spring Boot 개발자를 위한 React 기초 튜토리얼 앱 구현 계획

## Tech Stack
- TypeScript
- React 18
- React Router DOM (v6)
- Axios
- Vite (빌드 도구)

---

## Project Structure

```
react-workspace/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── components/
│   │   ├── Navigation/
│   │   │   ├── TabNavigation.tsx
│   │   │   └── TabNavigation.css
│   │   └── pages/
│   │       ├── FluxPatternPage.tsx       # (1) SVG 애니메이션 포함
│   │       ├── UseStatePage.tsx          # (2)
│   │       ├── StateMutationPage.tsx     # (3)
│   │       ├── ListRenderingPage.tsx     # (4)
│   │       ├── ReRenderingPage.tsx       # (5) SVG 애니메이션 포함
│   │       ├── ContextAPIPage.tsx        # (6)
│   │       └── APIIntegrationPage.tsx    # (7)
│   └── context/
│       └── ThemeContext.tsx              # Context API 예시용
```

---

## Implementation Details

### (0) Tab Navigation
**파일**: `src/components/Navigation/TabNavigation.tsx`

- React Router DOM의 `NavLink` 사용
- 7개 탭 (1~7번 페이지)
- 현재 활성 탭 하이라이트
- 반응형 디자인

```tsx
const tabs = [
  { path: '/flux-pattern', label: '1. Flux Pattern' },
  { path: '/use-state', label: '2. useState' },
  { path: '/state-mutation', label: '3. State Mutation' },
  { path: '/list-rendering', label: '4. List Rendering' },
  { path: '/re-rendering', label: '5. Re-rendering' },
  { path: '/context-api', label: '6. Context API' },
  { path: '/api-integration', label: '7. API Integration' },
];
```

---

### (1) Flux Pattern 설명
**파일**: `src/components/pages/FluxPatternPage.tsx`, `src/components/diagrams/FluxDiagram.tsx`

**SVG 애니메이션 구성**:
- Action → Dispatcher → Store → View 순환 다이어그램
- CSS animation으로 데이터 흐름 표시 (화살표 애니메이션)
- 각 단계별 설명 텍스트

**다이어그램 구조**:
```
┌─────────┐    ┌────────────┐    ┌───────┐    ┌──────┐
│  Action │ →  │ Dispatcher │ →  │ Store │ →  │ View │
└─────────┘    └────────────┘    └───────┘    └──────┘
     ↑                                              │
     └──────────────────────────────────────────────┘
```

**설명 내용**:
- Action: 사용자 인터랙션 또는 이벤트
- Dispatcher: 액션을 적절한 Store로 전달
- Store: 애플리케이션 상태 관리
- View: UI 렌더링 (React 컴포넌트)

---

### (2) useState 예시
**파일**: `src/components/pages/UseStatePage.tsx`

**기능**:
- `useState<number>(0)` 으로 count 상태 관리
- "+" 버튼: count + 1
- "-" 버튼: count - 1
- 현재 값 표시

**코드 구조**:
```tsx
const [count, setCount] = useState<number>(0);

const increment = () => setCount(prev => prev + 1);
const decrement = () => setCount(prev => prev - 1);
```

**UI 구성**:
- 코드 스니펫 표시 영역
- 실제 동작하는 카운터 UI
- 상태 변화 시각적 피드백

---

### (3) State 직접 할당 문제 예시
**파일**: `src/components/pages/StateMutationPage.tsx`

**두 가지 버튼 비교**:
1. **잘못된 방법**: `state = newValue` (직접 할당)
2. **올바른 방법**: `setState(newValue)`

**구현**:
```tsx
const [count, setCount] = useState(0);
let wrongCount = 0;

// 잘못된 방법 - 렌더링 안됨
const wrongIncrement = () => {
  wrongCount += 1;
  console.log('wrongCount:', wrongCount); // 값은 변하지만 UI는 갱신 안됨
};

// 올바른 방법
const correctIncrement = () => setCount(prev => prev + 1);
```

**UI 구성**:
- 좌우 분할 레이아웃
- 왼쪽: 잘못된 예시 (렌더링 안됨)
- 오른쪽: 올바른 예시 (렌더링 됨)
- console.log 출력 표시 영역

---

### (4) List 렌더링 예시
**파일**: `src/components/pages/ListRenderingPage.tsx`

**JSON 배열 데이터**:
```tsx
interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Guest';
}

const [users, setUsers] = useState<User[]>([
  { id: 1, name: '홍길동', email: 'hong@example.com', role: 'Admin' },
  { id: 2, name: '김철수', email: 'kim@example.com', role: 'User' },
  { id: 3, name: '이영희', email: 'lee@example.com', role: 'User' },
  { id: 4, name: '박민수', email: 'park@example.com', role: 'Guest' },
]);
```

**기능**:
- `map()` 함수로 리스트 렌더링
- `key` prop의 중요성 설명
- 항목 추가/삭제 기능
- 테이블 또는 카드 형태 UI

---

### (5) React 리렌더링 조건 설명
**파일**: `src/components/pages/ReRenderingPage.tsx`, `src/components/diagrams/ReRenderDiagram.tsx`

**SVG 다이어그램**:
```
     ┌─────────────────┐
     │  GrandParent    │ ← state 변경 시
     │  (state: X)     │
     └────────┬────────┘
              │ props
     ┌────────▼────────┐
     │     Parent      │ ← 리렌더링 됨
     └────────┬────────┘
              │ props
     ┌────────▼────────┐
     │     Child       │ ← 리렌더링 됨
     └─────────────────┘
```

**설명 내용**:
1. State가 변경되면 해당 컴포넌트 리렌더링
2. Props가 변경되면 자식 컴포넌트 리렌더링
3. 부모 리렌더링 시 자식도 기본적으로 리렌더링
4. `React.memo()` 로 최적화 가능

**인터랙티브 요소**:
- 각 레벨의 버튼 클릭 시 해당 컴포넌트 하이라이트
- 리렌더링 카운트 표시

---

### (6) Context API 예시
**파일**: `src/components/pages/ContextAPIPage.tsx`, `src/context/ThemeContext.tsx`

**ThemeContext 구현**:
```tsx
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const themeColors = theme === 'light'
    ? { primaryColor: '#007bff', backgroundColor: '#ffffff', textColor: '#333333' }
    : { primaryColor: '#61dafb', backgroundColor: '#1a1a2e', textColor: '#ffffff' };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, ...themeColors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};
```

**UI 구성**:
- 중첩된 컴포넌트 구조 시각화 (GrandParent > Parent > Child)
- props drilling 없이 테마 전환 데모
- Child 컴포넌트에서 직접 Context 접근하여 테마 토글

---

### (7) API 응답으로 UI 변경
**파일**: `src/components/pages/APIIntegrationPage.tsx`

**사용할 Public API**:
- JSONPlaceholder: `https://jsonplaceholder.typicode.com/users`

**구현**:
```tsx
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

const [users, setUsers] = useState<User[] | null>(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

const fetchUsers = async () => {
  setLoading(true);
  setError(null);
  try {
    const response = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users');
    setUsers(response.data);
  } catch (err) {
    setError('Failed to fetch data');
  } finally {
    setLoading(false);
  }
};
```

**UI 구성**:
- "Fetch Data" 버튼
- 로딩 스피너
- 에러 메시지 표시
- 데이터 테이블/카드 형태로 표시

---

## Implementation Order

| 순서 | 작업 | 설명 |
|------|------|------|
| 1 | 프로젝트 초기 설정 | Vite + React + TypeScript 프로젝트 생성 |
| 2 | 의존성 설치 | react-router-dom, axios 설치 |
| 3 | 기본 구조 | App.tsx 라우팅, TabNavigation 컴포넌트 |
| 4 | UseStatePage | 가장 기본적인 상태 관리 예시 |
| 5 | StateMutationPage | useState 개념 확장 |
| 6 | ListRenderingPage | 배열 상태 관리 |
| 7 | ContextAPIPage | Context 설정 및 사용 |
| 8 | APIIntegrationPage | Axios로 API 호출 |
| 9 | FluxPatternPage | SVG 애니메이션 다이어그램 |
| 10 | ReRenderingPage | SVG 애니메이션 다이어그램 |
| 11 | 스타일링 | 전체 UI 정리 및 반응형 디자인 |

---

## Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "axios": "^1.6.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "typescript": "^5.3.2",
    "vite": "^5.0.8",
    "@vitejs/plugin-react": "^4.2.1"
  }
}
```

---

## Verification

1. `npm run dev` 로 개발 서버 실행
2. 각 탭 클릭하여 페이지 이동 확인
3. 각 페이지 기능 테스트:
   - (1) Flux Pattern SVG 애니메이션 동작 확인
   - (2) +/- 버튼 동작 확인
   - (3) 직접 할당 vs setState 차이 확인
   - (4) 리스트 렌더링 및 추가/삭제 확인
   - (5) 리렌더링 다이어그램 애니메이션 확인
   - (6) 테마 토글 동작 확인
   - (7) API 호출 및 데이터 표시 확인
4. `npm run build` 로 프로덕션 빌드 확인
