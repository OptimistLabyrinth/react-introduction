import { createContext, useContext, useState, ReactNode } from 'react';

interface DemoThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const DemoThemeContext = createContext<DemoThemeContextType | undefined>(undefined);

const useDemoTheme = () => {
  const context = useContext(DemoThemeContext);
  if (!context) throw new Error('useDemoTheme must be used within DemoThemeProvider');
  return context;
};

const GrandChild = () => {
  const { theme, toggleTheme } = useDemoTheme();

  return (
    <div style={{
      padding: '20px',
      backgroundColor: theme === 'dark' ? '#1a1a2e' : '#ffffff',
      color: theme === 'dark' ? '#ffffff' : '#1a1a2e',
      borderRadius: '8px',
      border: `2px solid ${theme === 'dark' ? '#e94560' : '#d63850'}`,
      transition: 'all 0.3s ease'
    }}>
      <strong>GrandChild 컴포넌트</strong>
      <p style={{ fontSize: '14px', marginTop: '10px', color: theme === 'dark' ? '#a0a0a0' : '#666' }}>
        props를 통하지 않고 Context에서 직접 theme 값을 가져옴
      </p>
      <button
        onClick={toggleTheme}
        style={{
          marginTop: '10px',
          padding: '8px 16px',
          backgroundColor: theme === 'dark' ? '#e94560' : '#d63850',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}
      >
        테마 변경: {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </div>
  );
};

const Child = () => {
  const { theme } = useDemoTheme();

  return (
    <div style={{
      padding: '20px',
      backgroundColor: theme === 'dark' ? '#16213e' : '#e8e8e8',
      borderRadius: '8px',
      transition: 'all 0.3s ease'
    }}>
      <strong style={{ color: theme === 'dark' ? '#00d9a0' : '#008060' }}>Child 컴포넌트</strong>
      <p style={{ fontSize: '14px', marginTop: '5px', color: theme === 'dark' ? '#a0a0a0' : '#666' }}>
        props로 theme을 받지 않음!
      </p>
      <div style={{ marginTop: '15px' }}>
        <GrandChild />
      </div>
    </div>
  );
};

const Parent = () => {
  const { theme } = useDemoTheme();

  return (
    <div style={{
      padding: '20px',
      backgroundColor: theme === 'dark' ? '#0f3460' : '#d0d0d0',
      borderRadius: '8px',
      transition: 'all 0.3s ease'
    }}>
      <strong style={{ color: theme === 'dark' ? '#ffd700' : '#b8860b' }}>Parent 컴포넌트</strong>
      <p style={{ fontSize: '14px', marginTop: '5px', color: theme === 'dark' ? '#a0a0a0' : '#666' }}>
        props로 theme을 전달하지 않음!
      </p>
      <div style={{ marginTop: '15px' }}>
        <Child />
      </div>
    </div>
  );
};

const DemoThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <DemoThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </DemoThemeContext.Provider>
  );
};

const ContextAPIPage = () => {
  return (
    <div className="page-container">
      <h2 className="page-title">Context API</h2>
      <p className="page-description">
        Context API는 컴포넌트 트리 전체에 데이터를 전달하는 방법입니다.
        props drilling 없이 깊은 레벨의 컴포넌트에서도 데이터에 접근할 수 있습니다.
      </p>

      <div className="explanation-box">
        <h4>Spring과 비교</h4>
        <ul>
          <li><strong>Spring:</strong> @Autowired로 어디서든 Bean 주입</li>
          <li><strong>React (props):</strong> 부모 → 자식으로만 데이터 전달 (수동으로 계속 전달해야 함)</li>
          <li><strong>React (Context):</strong> Provider로 감싸면 하위 어디서든 useContext로 접근</li>
        </ul>
      </div>

      <div className="code-block">
        <code>{`// 1. Context 생성
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 2. Provider 컴포넌트 생성
const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Custom Hook으로 쉽게 사용
const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

// 4. 컴포넌트에서 사용 (props 없이!)
const DeepChild = () => {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>{theme}</button>;
};`}</code>
      </div>

      <div className="demo-area">
        <h3 className="demo-title">실습: Props Drilling 없는 테마 전환</h3>
        <p style={{ marginBottom: '20px', color: '#a0a0a0' }}>
          아래 컴포넌트 구조에서 GrandChild가 props를 통하지 않고 직접 Context에서 theme을 가져옵니다.
        </p>

        <div style={{
          padding: '20px',
          backgroundColor: '#0d1117',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <pre style={{ color: '#c9d1d9', margin: 0, fontSize: '14px' }}>
{`<ThemeProvider>        ← Context Provider
  └─ <Parent>           ← props로 theme 안 받음
       └─ <Child>       ← props로 theme 안 받음
            └─ <GrandChild>  ← useContext로 theme 직접 접근!`}
          </pre>
        </div>

        <DemoThemeProvider>
          <div style={{
            padding: '20px',
            backgroundColor: '#0d1117',
            borderRadius: '8px'
          }}>
            <div style={{ marginBottom: '10px', color: '#e94560', fontWeight: 'bold' }}>
              ThemeProvider (Context Provider)
            </div>
            <Parent />
          </div>
        </DemoThemeProvider>
      </div>

      <div className="explanation-box" style={{ marginTop: '30px' }}>
        <h4>Props Drilling이란?</h4>
        <p style={{ marginBottom: '15px' }}>
          중간 컴포넌트들이 사용하지 않는 props를 단순히 하위로 전달하기 위해 받아야 하는 상황
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <strong style={{ color: '#ff6b6b' }}>Props Drilling (비효율)</strong>
            <pre style={{ fontSize: '12px', marginTop: '10px' }}>
{`<App theme={theme}>
  <Parent theme={theme}>      ← 안 쓰지만 전달
    <Child theme={theme}>     ← 안 쓰지만 전달
      <GrandChild theme={theme} /> ← 실제 사용`}
            </pre>
          </div>
          <div>
            <strong style={{ color: '#00d9a0' }}>Context API (효율)</strong>
            <pre style={{ fontSize: '12px', marginTop: '10px' }}>
{`<ThemeProvider value={{theme}}>
  <Parent>                    ← 전달 불필요
    <Child>                   ← 전달 불필요
      <GrandChild />          ← useContext로 직접 접근`}
            </pre>
          </div>
        </div>
      </div>

      <div className="explanation-box" style={{ marginTop: '20px' }}>
        <h4>Context API 사용 시점</h4>
        <ul>
          <li>테마, 언어 설정 등 앱 전체에서 사용되는 설정</li>
          <li>로그인한 사용자 정보</li>
          <li>전역 상태 관리 (간단한 경우)</li>
          <li>복잡한 경우에는 Redux Toolkit (Redux 지양), Zustand 등 상태 관리 라이브러리 고려</li>
        </ul>
      </div>
    </div>
  );
};

export default ContextAPIPage;
