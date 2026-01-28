import { useState, useEffect, memo } from 'react';

interface ComponentBoxProps {
  name: string;
  level: 'grandparent' | 'parent' | 'child';
  stateValue?: number;
  renderCount: number;
  isRendering: boolean;
  hasState?: boolean;
  onStateChange?: () => void;
  children?: React.ReactNode;
}

const ComponentBox = ({
  name,
  level,
  stateValue,
  renderCount,
  isRendering,
  hasState,
  onStateChange,
  children
}: ComponentBoxProps) => {
  const colors = {
    grandparent: '#e94560',
    parent: '#00d9a0',
    child: '#00bfff'
  };

  const color = colors[level];

  return (
    <div
      style={{
        padding: '15px',
        backgroundColor: isRendering ? color : '#16213e',
        border: `2px solid ${color}`,
        borderRadius: '8px',
        transition: 'all 0.3s ease',
        boxShadow: isRendering ? `0 0 20px ${color}` : 'none'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <strong style={{ color: isRendering ? '#fff' : color }}>{name}</strong>
        <span style={{
          backgroundColor: '#0d1117',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '12px',
          color: '#a0a0a0'
        }}>
          렌더링: {renderCount}회
        </span>
      </div>

      {hasState && (
        <div style={{ marginBottom: '10px' }}>
          <span style={{ color: '#a0a0a0', fontSize: '12px' }}>state: </span>
          <span style={{ color: '#ffd700', fontWeight: 'bold' }}>{stateValue}</span>
          {onStateChange && (
            <button
              onClick={onStateChange}
              style={{
                marginLeft: '10px',
                padding: '4px 10px',
                backgroundColor: color,
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              state +1
            </button>
          )}
        </div>
      )}

      {children && (
        <div style={{ marginTop: '10px', paddingLeft: '15px', borderLeft: `2px solid ${color}40` }}>
          {children}
        </div>
      )}
    </div>
  );
};

const ReRenderingPage = () => {
  const [grandParentState, setGrandParentState] = useState(0);
  const [parentState, setParentState] = useState(0);
  const [childState, setChildState] = useState(0);

  const [grandParentRenders, setGrandParentRenders] = useState(1);
  const [parentRenders, setParentRenders] = useState(1);
  const [childRenders, setChildRenders] = useState(1);

  const [renderingComponent, setRenderingComponent] = useState<string | null>(null);

  const [activeScenario, setActiveScenario] = useState<number | null>(null);

  const triggerRender = (level: 'grandparent' | 'parent' | 'child') => {
    setRenderingComponent(level);

    if (level === 'grandparent') {
      setGrandParentState(prev => prev + 1);
      setGrandParentRenders(prev => prev + 1);
      setParentRenders(prev => prev + 1);
      setChildRenders(prev => prev + 1);
    } else if (level === 'parent') {
      setParentState(prev => prev + 1);
      setParentRenders(prev => prev + 1);
      setChildRenders(prev => prev + 1);
    } else {
      setChildState(prev => prev + 1);
      setChildRenders(prev => prev + 1);
    }

    setTimeout(() => setRenderingComponent(null), 500);
  };

  const resetAll = () => {
    setGrandParentState(0);
    setParentState(0);
    setChildState(0);
    setGrandParentRenders(1);
    setParentRenders(1);
    setChildRenders(1);
    setRenderingComponent(null);
    setActiveScenario(null);
  };

  const scenarios = [
    {
      title: 'GrandParent state 변경',
      description: 'GrandParent, Parent, Child 모두 리렌더링',
      action: () => { setActiveScenario(0); triggerRender('grandparent'); }
    },
    {
      title: 'Parent state 변경',
      description: 'Parent, Child만 리렌더링 (GrandParent는 안함)',
      action: () => { setActiveScenario(1); triggerRender('parent'); }
    },
    {
      title: 'Child state 변경',
      description: 'Child만 리렌더링',
      action: () => { setActiveScenario(2); triggerRender('child'); }
    }
  ];

  return (
    <div className="page-container">
      <h2 className="page-title">React 리렌더링 조건</h2>
      <p className="page-description">
        React 컴포넌트가 리렌더링되는 조건과 부모-자식 관계에서의 렌더링 전파를 이해합니다.
      </p>

      <div className="explanation-box">
        <h4>리렌더링 트리거 조건</h4>
        <ul>
          <li><strong>State 변경:</strong> 컴포넌트의 useState 값이 변경될 때</li>
          <li><strong>Props 변경:</strong> 부모로부터 받은 props가 변경될 때</li>
          <li><strong>부모 리렌더링:</strong> 부모 컴포넌트가 리렌더링되면 자식도 기본적으로 리렌더링</li>
          <li><strong>Context 변경:</strong> 구독 중인 Context 값이 변경될 때</li>
        </ul>
      </div>

      <div className="demo-area">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
          <h3 className="demo-title" style={{ margin: 0 }}>컴포넌트 계층 구조</h3>
          <button className="btn btn-secondary" onClick={resetAll}>
            리셋
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px'
        }}>
          {/* Component Tree */}
          <div>
            <h4 style={{ color: '#a0a0a0', marginBottom: '15px' }}>컴포넌트 트리</h4>
            <ComponentBox
              name="GrandParent"
              level="grandparent"
              hasState={true}
              stateValue={grandParentState}
              renderCount={grandParentRenders}
              isRendering={renderingComponent === 'grandparent'}
              onStateChange={() => triggerRender('grandparent')}
            >
              <ComponentBox
                name="Parent"
                level="parent"
                hasState={true}
                stateValue={parentState}
                renderCount={parentRenders}
                isRendering={renderingComponent === 'grandparent' || renderingComponent === 'parent'}
                onStateChange={() => triggerRender('parent')}
              >
                <ComponentBox
                  name="Child"
                  level="child"
                  hasState={true}
                  stateValue={childState}
                  renderCount={childRenders}
                  isRendering={renderingComponent !== null}
                  onStateChange={() => triggerRender('child')}
                />
              </ComponentBox>
            </ComponentBox>
          </div>

          {/* Scenario Buttons */}
          <div>
            <h4 style={{ color: '#a0a0a0', marginBottom: '15px' }}>시나리오 테스트</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {scenarios.map((scenario, index) => (
                <button
                  key={index}
                  onClick={scenario.action}
                  style={{
                    padding: '15px',
                    backgroundColor: activeScenario === index ? '#0f3460' : '#16213e',
                    border: `2px solid ${activeScenario === index ? '#e94560' : '#30363d'}`,
                    borderRadius: '8px',
                    color: '#fff',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{scenario.title}</div>
                  <div style={{ fontSize: '12px', color: '#a0a0a0' }}>{scenario.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* SVG Diagram */}
        <div style={{ marginTop: '30px' }}>
          <h4 style={{ color: '#a0a0a0', marginBottom: '15px' }}>렌더링 흐름 다이어그램</h4>
          <svg viewBox="0 0 600 280" style={{ width: '100%', maxWidth: '600px', display: 'block', margin: '0 auto' }}>
            <defs>
              <marker id="arrow-down" markerWidth="10" markerHeight="7" refX="5" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#a0a0a0" />
              </marker>
            </defs>

            {/* GrandParent */}
            <rect x="200" y="20" width="200" height="50" rx="8" fill={renderingComponent === 'grandparent' ? '#e94560' : '#16213e'} stroke="#e94560" strokeWidth="2" />
            <text x="300" y="50" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">GrandParent (state)</text>

            {/* Arrow */}
            <line x1="300" y1="70" x2="300" y2="95" stroke="#a0a0a0" strokeWidth="2" markerEnd="url(#arrow-down)" />
            <text x="310" y="85" fill="#a0a0a0" fontSize="10">props</text>

            {/* Parent */}
            <rect x="200" y="100" width="200" height="50" rx="8"
              fill={renderingComponent === 'grandparent' || renderingComponent === 'parent' ? '#00d9a0' : '#16213e'}
              stroke="#00d9a0" strokeWidth="2"
            />
            <text x="300" y="130" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Parent (state)</text>

            {/* Arrow */}
            <line x1="300" y1="150" x2="300" y2="175" stroke="#a0a0a0" strokeWidth="2" markerEnd="url(#arrow-down)" />
            <text x="310" y="165" fill="#a0a0a0" fontSize="10">props</text>

            {/* Child */}
            <rect x="200" y="180" width="200" height="50" rx="8"
              fill={renderingComponent ? '#00bfff' : '#16213e'}
              stroke="#00bfff" strokeWidth="2"
            />
            <text x="300" y="210" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">Child (state)</text>

            {/* Annotations */}
            <text x="420" y="45" fill="#e94560" fontSize="11">← state 변경 시</text>
            <text x="420" y="60" fill="#a0a0a0" fontSize="10">모든 하위 컴포넌트 리렌더링</text>

            <text x="420" y="125" fill="#00d9a0" fontSize="11">← state 변경 시</text>
            <text x="420" y="140" fill="#a0a0a0" fontSize="10">Parent + Child 리렌더링</text>

            <text x="420" y="205" fill="#00bfff" fontSize="11">← state 변경 시</text>
            <text x="420" y="220" fill="#a0a0a0" fontSize="10">Child만 리렌더링</text>

            {/* Legend */}
            <text x="50" y="260" fill="#a0a0a0" fontSize="12">* 부모가 리렌더링되면 자식은 기본적으로 함께 리렌더링됨</text>
          </svg>
        </div>
      </div>

      <div className="explanation-box" style={{ marginTop: '30px' }}>
        <h4>리렌더링 최적화 방법</h4>
        <ul>
          <li>
            <strong>React.memo():</strong> props가 변경되지 않으면 리렌더링 방지
            <div className="code-block" style={{ margin: '10px 0', padding: '10px' }}>
              <code>{`const MemoizedChild = memo(Child);
// props가 같으면 리렌더링하지 않음`}</code>
            </div>
          </li>
          <li>
            <strong>useMemo():</strong> 계산 비용이 큰 값을 메모이제이션
          </li>
          <li>
            <strong>useCallback():</strong> 함수를 메모이제이션하여 불필요한 props 변경 방지
          </li>
          <li>
            <strong>상태 분리:</strong> 자주 변경되는 상태를 별도 컴포넌트로 분리
          </li>
        </ul>
      </div>

      <div className="explanation-box" style={{ marginTop: '20px' }}>
        <h4>Spring과 비교</h4>
        <ul>
          <li><strong>Spring MVC:</strong> 매 요청마다 전체 HTML 페이지를 새로 렌더링</li>
          <li><strong>React:</strong> 변경된 컴포넌트만 Virtual DOM 비교 후 실제 DOM 업데이트</li>
          <li>React의 리렌더링은 Virtual DOM에서 일어나므로 실제 DOM 조작보다 훨씬 빠름</li>
        </ul>
      </div>
    </div>
  );
};

export default ReRenderingPage;
