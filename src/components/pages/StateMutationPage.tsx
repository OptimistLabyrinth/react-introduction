import { useState, useRef } from 'react';

const StateMutationPage = () => {
  const [correctCount, setCorrectCount] = useState(0);
  const wrongCountRef = useRef(0);
  const isShowMessage = useRef(false);
  const [renderCount, setRenderCount] = useState(0);

  // 잘못된 방법: ref만 업데이트하고 setState를 호출하지 않음 -> 리렌더링 없음
  const wrongIncrement = () => {
    wrongCountRef.current += 1;
    // setState를 호출하지 않으므로 리렌더링이 발생하지 않음
    // 콘솔에서만 값 확인 가능
    console.log('wrongCount (콘솔에서만 확인):', wrongCountRef.current);
  };

  // 올바른 방법: setState 호출 -> 리렌더링 발생
  const correctIncrement = () => {
    setCorrectCount(prev => prev + 1);
    setRenderCount(prev => prev + 1);
    isShowMessage.current = false;
  };

  // 강제로 리렌더링을 트리거하여 현재 ref 값을 화면에 표시
  const forceRender = () => {
    setRenderCount(prev => prev + 1);
    isShowMessage.current = true;
  };

  const resetAll = () => {
    wrongCountRef.current = 0;
    setCorrectCount(0);
    setRenderCount(prev => prev + 1);
    isShowMessage.current = false;
  };

  return (
    <div className="page-container">
      <h2 className="page-title">State 직접 할당 vs setState</h2>
      <p className="page-description">
        React에서 상태를 직접 변경하면 리렌더링이 발생하지 않습니다.
        반드시 setState 함수를 통해 상태를 업데이트해야 합니다.
      </p>

      <div className="explanation-box">
        <h4>왜 직접 할당이 안되나요?</h4>
        <ul>
          <li>React는 setState 호출을 감지해서 리렌더링을 트리거합니다</li>
          <li>직접 변수에 값을 할당하면 React가 변경을 알 수 없습니다</li>
          <li>Spring의 @ModelAttribute처럼 자동 바인딩이 아닙니다</li>
        </ul>
      </div>

      <div className="code-block">
        <code>{`// 잘못된 방법 - UI가 갱신되지 않음
let wrongCount = 0;
const wrongIncrement = () => {
  wrongCount += 1;  // 값은 변하지만 리렌더링 안됨
  console.log(wrongCount);  // 콘솔에는 증가된 값 출력
};

// 올바른 방법 - UI가 갱신됨
const [count, setCount] = useState(0);
const correctIncrement = () => {
  setCount(prev => prev + 1);  // 리렌더링 트리거
};`}</code>
      </div>

      <div className="split-layout">
        <div className="demo-area" style={{ borderColor: '#ff6b6b' }}>
          <h3 className="demo-title" style={{ color: '#ff6b6b' }}>
            잘못된 방법 (직접 할당)
          </h3>
          <div className="display-value" style={{ color: '#ff6b6b' }}>
            {wrongCountRef.current}
          </div>
          <div className="button-group">
            <button className="btn btn-danger" onClick={wrongIncrement}>
              wrongCount += 1
            </button>
          </div>
          <p style={{ textAlign: 'center', marginTop: '15px', color: '#a0a0a0', fontSize: '14px' }}>
            버튼을 눌러도 화면의 숫자가 변하지 않습니다!
            <br />
            <span style={{ fontSize: '12px' }}>(개발자 도구 콘솔에서 실제 값 확인)</span>
          </p>
        </div>

        <div className="demo-area" style={{ borderColor: '#00d9a0' }}>
          <h3 className="demo-title" style={{ color: '#00d9a0' }}>
            올바른 방법 (setState)
          </h3>
          <div className="display-value" style={{ color: '#00d9a0' }}>
            {correctCount}
          </div>
          <div className="button-group">
            <button className="btn btn-success" onClick={correctIncrement}>
              setCount(prev =&gt; prev + 1)
            </button>
          </div>
          <p style={{ textAlign: 'center', marginTop: '15px', color: '#a0a0a0', fontSize: '14px' }}>
            버튼을 누르면 화면이 즉시 갱신됩니다
          </p>
        </div>
      </div>

      <div className="demo-area" style={{ marginTop: '20px' }}>
        <h3 className="demo-title">실제 값 확인</h3>
        <p style={{ color: '#a0a0a0', marginBottom: '15px' }}>
          왼쪽 "잘못된 방법" 버튼을 여러 번 클릭한 후, 아래 버튼을 눌러보세요.
          <br />
          강제로 리렌더링하면 그제서야 실제 값이 화면에 표시됩니다.
        </p>
        <div className="button-group">
          <button className="btn btn-primary" onClick={forceRender}>
            강제 리렌더링 (실제 값 확인)
          </button>
          <button className="btn btn-secondary" onClick={resetAll}>
            모두 리셋
          </button>
        </div>
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#0d1117',
          borderRadius: '8px',
          fontFamily: 'monospace',
          fontSize: '14px'
        }}>
          <div style={{ color: '#ff6b6b' }}>
            wrongCount 실제 값: <strong>{wrongCountRef.current}</strong>
            {wrongCountRef.current > 0 &&
              isShowMessage.current && (
                <span style={{ color: '#ffd700', marginLeft: '10px' }}>
                  ← 값은 변해있지만 리렌더링 전까지 화면에 안 보였음!
                </span>
              )}
          </div>
          <div style={{ color: '#00d9a0', marginTop: '8px' }}>
            correctCount 값: <strong>{correctCount}</strong>
          </div>
          <div style={{ color: '#a0a0a0', marginTop: '8px' }}>
            렌더링 횟수: {renderCount}
          </div>
        </div>
      </div>

      <div className="explanation-box" style={{ marginTop: '30px' }}>
        <h4>핵심 포인트</h4>
        <ul>
          <li><strong>직접 할당:</strong> 메모리상 값은 변하지만 React가 인지하지 못해 화면이 갱신되지 않음</li>
          <li><strong>setState:</strong> React가 상태 변경을 감지하고 해당 컴포넌트를 리렌더링함</li>
          <li><strong>리렌더링:</strong> 다른 이유로 리렌더링이 발생하면 그때서야 변경된 값이 보임</li>
        </ul>
      </div>
    </div>
  );
};

export default StateMutationPage;
