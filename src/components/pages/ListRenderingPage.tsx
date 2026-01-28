import { useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Guest';
}

const initialUsers: User[] = [
  { id: 1, name: '홍길동', email: 'hong@example.com', role: 'Admin' },
  { id: 2, name: '김철수', email: 'kim@example.com', role: 'User' },
  { id: 3, name: '이영희', email: 'lee@example.com', role: 'User' },
  { id: 4, name: '박민수', email: 'park@example.com', role: 'Guest' },
];

const ListRenderingPage = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [newUser, setNewUser] = useState<{ name: string; email: string; role: User['role'] }>({ name: '', email: '', role: 'User' });
  const [nextId, setNextId] = useState(5);

  const addUser = () => {
    if (!newUser.name || !newUser.email) return;

    const user: User = {
      id: nextId,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    };

    setUsers(prev => [...prev, user]);
    setNextId(prev => prev + 1);
    setNewUser({ name: '', email: '', role: 'User' });
  };

  const removeUser = (id: number) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'Admin': return '#e94560';
      case 'User': return '#00d9a0';
      case 'Guest': return '#a0a0a0';
      default: return '#0f3460';
    }
  };

  return (
    <div className="page-container">
      <h2 className="page-title">List 렌더링</h2>
      <p className="page-description">
        React에서 배열 데이터를 렌더링할 때는 map() 함수를 사용합니다.
        각 항목에는 고유한 key prop이 필요합니다.
      </p>

      <div className="explanation-box">
        <h4>Spring JSTL vs React</h4>
        <ul>
          <li><strong>JSP/JSTL:</strong> <code>&lt;c:forEach items="users" var="user"&gt;</code></li>
          <li><strong>React:</strong> <code>{`{users.map(user => <Component key={user.id} />)}`}</code></li>
          <li>React는 key를 통해 어떤 항목이 변경/추가/삭제되었는지 효율적으로 파악합니다</li>
        </ul>
      </div>

      <div className="split-layout">
        <div>
          <h4 style={{ color: '#ffd700', marginBottom: '10px' }}>Java + JSP (JSTL)</h4>
          <div className="code-block">
            <code>{`// Controller.java
@GetMapping("/users")
public String listUsers(Model model) {
    List<User> users = userService.findAll();
    model.addAttribute("users", users);
    return "userList";
}

<!-- userList.jsp -->
<%@ taglib prefix="c"
   uri="http://java.sun.com/jsp/jstl/core" %>

<table>
  <c:forEach items="\${users}" var="user">
    <tr>
      <td>\${user.name}</td>
      <td>\${user.email}</td>
      <td>\${user.role}</td>
    </tr>
  </c:forEach>
</table>

// 삭제 시 페이지 새로고침 필요
<a href="/users/delete/\${user.id}">
  삭제
</a>`}</code>
          </div>
        </div>

        <div>
          <h4 style={{ color: '#00d9a0', marginBottom: '10px' }}>React + TypeScript</h4>
          <div className="code-block">
            <code>{`// UserList.tsx
const [users, setUsers] = useState<User[]>([]);

// map()으로 리스트 렌더링
<table>
  {users.map(user => (
    <tr key={user.id}> {/* key 필수! */}
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.role}</td>
    </tr>
  ))}
</table>

// 항목 추가 (페이지 새로고침 없이)
setUsers(prev => [...prev, newUser]);

// 항목 삭제 (페이지 새로고침 없이)
setUsers(prev =>
  prev.filter(u => u.id !== targetId)
);`}</code>
          </div>
        </div>
      </div>

      <div className="demo-area">
        <h3 className="demo-title">실습: 사용자 목록 관리</h3>

        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="이름"
              value={newUser.name}
              onChange={e => setNewUser(prev => ({ ...prev, name: e.target.value }))}
              style={{
                padding: '10px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--code-bg)',
                color: 'var(--text-primary)',
                flex: '1',
                minWidth: '120px',
                transition: 'background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease'
              }}
            />
            <input
              type="email"
              placeholder="이메일"
              value={newUser.email}
              onChange={e => setNewUser(prev => ({ ...prev, email: e.target.value }))}
              style={{
                padding: '10px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--code-bg)',
                color: 'var(--text-primary)',
                flex: '2',
                minWidth: '180px',
                transition: 'background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease'
              }}
            />
            <select
              value={newUser.role}
              onChange={e => setNewUser(prev => ({ ...prev, role: e.target.value as User['role'] }))}
              style={{
                padding: '10px',
                borderRadius: '6px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--code-bg)',
                color: 'var(--text-primary)',
                minWidth: '100px',
                transition: 'background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease'
              }}
            >
              <option value="User">User</option>
              <option value="Admin">Admin</option>
              <option value="Guest">Guest</option>
            </select>
            <button className="btn btn-primary" onClick={addUser}>
              추가
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--bg-accent)', transition: 'background-color 0.3s ease' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-primary)' }}>ID</th>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-primary)' }}>이름</th>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-primary)' }}>이메일</th>
                <th style={{ padding: '12px', textAlign: 'left', color: 'var(--text-primary)' }}>역할</th>
                <th style={{ padding: '12px', textAlign: 'center', color: 'var(--text-primary)' }}>삭제</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr
                  key={user.id}
                  style={{
                    borderBottom: '1px solid var(--border-color)',
                    transition: 'background-color 0.2s'
                  }}
                >
                  <td style={{ padding: '12px', color: 'var(--text-muted)' }}>{user.id}</td>
                  <td style={{ padding: '12px', color: 'var(--text-primary)' }}>{user.name}</td>
                  <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{user.email}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      padding: '4px 12px',
                      borderRadius: '20px',
                      backgroundColor: getRoleBadgeColor(user.role),
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }}>
                      {user.role}
                    </span>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <button
                      className="btn btn-danger"
                      onClick={() => removeUser(user.id)}
                      style={{ padding: '6px 12px', fontSize: '14px' }}
                    >
                      삭제
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    사용자가 없습니다. 위 폼에서 추가해보세요.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p style={{ marginTop: '15px', color: 'var(--text-muted)', fontSize: '14px' }}>
          총 {users.length}명의 사용자
        </p>
      </div>

      <div className="explanation-box" style={{ marginTop: '30px' }}>
        <h4>핵심 포인트</h4>
        <ul>
          <li><strong>key prop:</strong> React가 변경된 항목을 효율적으로 식별하기 위해 필요 (DB의 Primary Key처럼)</li>
          <li><strong>불변성:</strong> 배열을 직접 수정하지 않고 새 배열을 만들어 setState</li>
          <li><strong>filter():</strong> 조건에 맞지 않는 항목을 제외한 새 배열 반환</li>
          <li><strong>spread 연산자:</strong> <code>[...prev, newItem]</code>으로 기존 배열에 항목 추가</li>
        </ul>
      </div>
    </div>
  );
};

export default ListRenderingPage;
