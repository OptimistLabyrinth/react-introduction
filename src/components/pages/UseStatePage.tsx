import { useState } from 'react';

const UseStatePage = () => {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="page-container">
      <h2 className="page-title">useState Hook</h2>
      <p className="page-description">
        React에서 컴포넌트의 상태(state)를 관리하는 가장 기본적인 Hook입니다.
        상태가 변경되면 컴포넌트가 자동으로 리렌더링됩니다.
      </p>

      <div className="explanation-box">
        <h4>Spring Boot와 비교</h4>
        <ul>
          <li><strong>Spring:</strong> @SessionAttribute나 Model에 데이터를 저장하고 뷰에 전달</li>
          <li><strong>React:</strong> useState로 컴포넌트 내부에 상태를 저장하고 자동으로 UI 갱신</li>
        </ul>
      </div>

      <div className="split-layout">
        <div>
          <h4 style={{ color: '#ffd700', marginBottom: '10px' }}>Java + JSP (Spring MVC)</h4>
          <div className="code-block">
            <code>{`// Controller.java
@GetMapping("/counter")
public String counter(Model model) {
    int count = 0;
    model.addAttribute("count", count);
    return "counter";
}

@PostMapping("/increment")
public String increment(
    @ModelAttribute("count") int count,
    Model model) {
    model.addAttribute("count", count + 1);
    return "counter";
}

<!-- counter.jsp -->
<div>\${count}</div>
<form action="/increment" method="post">
  <input type="hidden" name="count"
         value="\${count}"/>
  <button type="submit">+1</button>
</form>`}</code>
          </div>
        </div>

        <div>
          <h4 style={{ color: '#00d9a0', marginBottom: '10px' }}>React + TypeScript</h4>
          <div className="code-block">
            <code>{`// Counter.tsx
import { useState } from 'react';

const Counter = () => {
  // 상태 선언
  const [count, setCount] = useState<number>(0);

  // 상태 업데이트 함수
  const increment = () => {
    setCount(prev => prev + 1);
  };

  // JSX 반환 (자동 리렌더링)
  return (
    <div>
      <div>{count}</div>
      <button onClick={increment}>
        +1
      </button>
    </div>
  );
};`}</code>
          </div>
        </div>
      </div>

      <div className="demo-area">
        <h3 className="demo-title">실습: 카운터</h3>
        <div className="display-value">{count}</div>
        <div className="button-group">
          <button className="btn btn-danger" onClick={decrement}>
            - 감소
          </button>
          <button className="btn btn-secondary" onClick={reset}>
            리셋
          </button>
          <button className="btn btn-success" onClick={increment}>
            + 증가
          </button>
        </div>
      </div>

      <div className="explanation-box" style={{ marginTop: '30px' }}>
        <h4>핵심 포인트</h4>
        <ul>
          <li><code>useState</code>는 [현재값, 업데이트함수] 튜플을 반환합니다</li>
          <li>상태 업데이트 시 <code>prev =&gt; prev + 1</code> 형태로 이전 값을 참조하는 것이 안전합니다</li>
          <li>상태가 변경되면 해당 컴포넌트와 자식 컴포넌트가 리렌더링됩니다</li>
          <li>TypeScript에서 <code>useState&lt;number&gt;(0)</code>처럼 타입을 명시할 수 있습니다</li>
        </ul>
      </div>
    </div>
  );
};

export default UseStatePage;
