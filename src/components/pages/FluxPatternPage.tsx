import { useState, useEffect } from 'react';

const FluxPatternPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 4);
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const steps = [
    { id: 0, name: 'Action', color: '#e94560', description: '사용자 인터랙션 발생 (클릭, 입력 등)' },
    { id: 1, name: 'Dispatcher', color: '#00d9a0', description: '액션을 적절한 Store로 전달' },
    { id: 2, name: 'Store', color: '#ffd700', description: '상태 업데이트 및 저장' },
    { id: 3, name: 'View', color: '#00bfff', description: 'UI 리렌더링' },
  ];

  return (
    <div className="page-container">
      <h2 className="page-title">Flux Pattern</h2>
      <p className="page-description">
        Flux는 Meta(전 Facebook)에서 만든 단방향 데이터 흐름 아키텍처입니다.
        React와 함께 사용되어 예측 가능한 상태 관리를 제공합니다.
      </p>

      <div className="explanation-box">
        <h4>Spring MVC vs Flux</h4>
        <ul>
          <li><strong>Flux:</strong> Action → Dispatcher → Store → View (클라이언트 중심, 단방향)</li>
          <li>Flux의 핵심은 <strong>단방향 데이터 흐름</strong>으로 상태 변화를 예측 가능하게 만듦</li>
        </ul>
      </div>

      <div className="demo-area">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 className="demo-title" style={{ margin: 0 }}>Flux 데이터 흐름 다이어그램</h3>
          <button
            className={`btn ${isPlaying ? 'btn-danger' : 'btn-success'}`}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? '⏸ 일시정지' : '▶ 재생'}
          </button>
        </div>

        <svg
          viewBox="0 0 800 300"
          style={{
            width: '100%',
            maxWidth: '800px',
            display: 'block',
            margin: '0 auto'
          }}
        >
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#a0a0a0" />
            </marker>
            <marker
              id="arrowhead-active"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#e94560" />
            </marker>
          </defs>

          {/* Boxes */}
          {steps.map((step, index) => {
            const x = 80 + index * 180;
            const isActive = activeStep === index;

            return (
              <g key={step.id}>
                <rect
                  x={x}
                  y={80}
                  width={120}
                  height={60}
                  rx={10}
                  fill={isActive ? step.color : '#16213e'}
                  stroke={step.color}
                  strokeWidth={isActive ? 3 : 2}
                  style={{
                    transition: 'all 0.3s ease',
                    filter: isActive ? `drop-shadow(0 0 10px ${step.color})` : 'none'
                  }}
                />
                <text
                  x={x + 60}
                  y={115}
                  textAnchor="middle"
                  fill={isActive ? '#fff' : step.color}
                  fontSize="16"
                  fontWeight="bold"
                  style={{ transition: 'all 0.3s ease' }}
                >
                  {step.name}
                </text>
              </g>
            );
          })}

          {/* Forward arrows */}
          {[0, 1, 2].map(i => {
            const isActive = activeStep === i;
            return (
              <line
                key={`arrow-${i}`}
                x1={200 + i * 180}
                y1={110}
                x2={255 + i * 180}
                y2={110}
                stroke={isActive ? '#e94560' : '#a0a0a0'}
                strokeWidth={isActive ? 3 : 2}
                markerEnd={isActive ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
                style={{ transition: 'all 0.3s ease' }}
              />
            );
          })}

          {/* Return arrow (View back to Action) */}
          <path
            d="M 740 140 L 740 200 L 80 200 L 80 140"
            fill="none"
            stroke={activeStep === 3 ? '#e94560' : '#a0a0a0'}
            strokeWidth={activeStep === 3 ? 3 : 2}
            markerEnd={activeStep === 3 ? 'url(#arrowhead-active)' : 'url(#arrowhead)'}
            style={{ transition: 'all 0.3s ease' }}
          />

          {/* Step description */}
          <text
            x={400}
            y={260}
            textAnchor="middle"
            fill="#fff"
            fontSize="14"
          >
            {steps[activeStep].description}
          </text>

          {/* Animated dot */}
          <circle
            r={8}
            fill="#e94560"
            style={{
              filter: 'drop-shadow(0 0 5px #e94560)',
            }}
          >
            <animateMotion
              dur="6s"
              repeatCount="indefinite"
              path="M 200 110 L 380 110 L 560 110 L 740 110 L 740 200 L 80 200 L 80 110"
            />
          </circle>
        </svg>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '10px',
          marginTop: '30px'
        }}>
          {steps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => {
                setActiveStep(index);
                setIsPlaying(false);
              }}
              style={{
                padding: '15px',
                backgroundColor: activeStep === index ? step.color : '#16213e',
                border: `2px solid ${step.color}`,
                borderRadius: '8px',
                color: '#fff',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{step.name}</div>
              <div style={{ fontSize: '11px', opacity: 0.8 }}>{step.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="explanation-box" style={{ marginTop: '30px' }}>
        <h4>Flux 구성요소 상세 설명</h4>
        <ul>
          <li>
            <strong style={{ color: '#e94560' }}>Action:</strong>
            사용자 입력이나 이벤트를 나타내는 객체. type과 payload를 포함
            <br />
            <code style={{ fontSize: '12px' }}>{`{ type: 'ADD_TODO', payload: { text: 'Learn React' } }`}</code>
          </li>
          <li style={{ marginTop: '10px' }}>
            <strong style={{ color: '#00d9a0' }}>Dispatcher:</strong>
            액션을 받아서 등록된 모든 Store에 전달하는 중앙 허브
          </li>
          <li style={{ marginTop: '10px' }}>
            <strong style={{ color: '#ffd700' }}>Store:</strong>
            애플리케이션의 상태(데이터)와 비즈니스 로직을 관리. 액션에 따라 상태를 업데이트
          </li>
          <li style={{ marginTop: '10px' }}>
            <strong style={{ color: '#00bfff' }}>View:</strong>
            React 컴포넌트. Store의 상태를 구독하고 변경 시 리렌더링
          </li>
        </ul>
      </div>

      {/* <div className="explanation-box" style={{ marginTop: '20px' }}>
        <h4>Redux와의 관계</h4>
        <p style={{ marginBottom: '10px' }}>
          Redux는 Flux 패턴을 기반으로 만들어진 가장 인기 있는 상태 관리 라이브러리입니다.
        </p>
        <ul>
          <li><strong>Flux:</strong> 개념적 아키텍처 패턴</li>
          <li><strong>Redux:</strong> Flux를 구현한 라이브러리 (단일 Store, 순수 함수 Reducer), Redux 대신에 Redux Toolkit 사용 강력 권장</li>
          <li><strong>Context API:</strong> React 내장 기능으로 간단한 전역 상태 관리</li>
          <li><strong>Zustand, Jotai:</strong> 더 가벼운 최신 상태 관리 라이브러리</li>
        </ul>
      </div> */}
    </div>
  );
};

export default FluxPatternPage;
