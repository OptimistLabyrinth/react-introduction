import { useState } from 'react';
import axios from 'axios';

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

const APIIntegrationPage = () => {
  const [users, setUsers] = useState<User[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get<User[]>(
        'https://jsonplaceholder.typicode.com/users'
      );
      setUsers(response.data);
    } catch (err) {
      setError('데이터를 불러오는데 실패했습니다.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const clearData = () => {
    setUsers(null);
    setError(null);
  };

  return (
    <div className="page-container">
      <h2 className="page-title">API Integration</h2>
      <p className="page-description">
        React에서 외부 API를 호출하고 응답 데이터로 UI를 업데이트하는 방법입니다.
        Axios 라이브러리를 사용하여 HTTP 요청을 처리합니다.
      </p>

      <div className="explanation-box">
        <h4>Spring RestClient vs Axios</h4>
        <ul>
          <li><strong>Spring:</strong> RestClient (Spring 6.1+)로 서버에서 API 호출</li>
          <li><strong>React:</strong> Axios 또는 fetch로 브라우저에서 API 호출</li>
          <li>React에서는 비동기 처리 후 setState로 UI 갱신</li>
        </ul>
      </div>

      <div className="split-layout">
        <div>
          <h4 style={{ color: '#ffd700', marginBottom: '10px' }}>Java + Spring (RestClient)</h4>
          <div className="code-block">
            <code>{`// UserService.java
@Service
public class UserService {
  private final RestClient restClient;

  public UserService(RestClient.Builder builder) {
    this.restClient = builder
      .baseUrl("https://api.example.com")
      .build();
  }

  public List<User> fetchUsers() {
    return restClient.get()
      .uri("/users")
      .retrieve()
      .body(new ParameterizedTypeReference<>() {});
  }
}

// Controller.java
@GetMapping("/users")
public String getUsers(Model model) {
    try {
        List<User> users = userService.fetchUsers();
        model.addAttribute("users", users);
    } catch (Exception e) {
        model.addAttribute("error", "실패");
    }
    return "users";  // JSP 페이지 반환
}`}</code>
          </div>
        </div>

        <div>
          <h4 style={{ color: '#00d9a0', marginBottom: '10px' }}>React + Axios</h4>
          <div className="code-block">
            <code>{`// UserList.tsx
const [users, setUsers] = useState<User[]>([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string>('');

const fetchUsers = async () => {
  setLoading(true);
  setError('');

  try {
    const response = await axios.get<User[]>(
      'https://api.example.com/users'
    );
    setUsers(response.data);
  } catch (err) {
    setError('실패');
  } finally {
    setLoading(false);
  }
};

if (loading) return <Spinner />;
if (error) return <ErrorMsg>{error}</ErrorMsg>;
return users.map(u => <UserCard user={u} />);`}</code>
          </div>
        </div>
      </div>

      <div className="demo-area">
        <h3 className="demo-title">실습: JSONPlaceholder API 호출</h3>
        <p style={{ marginBottom: '20px', color: 'var(--text-muted)' }}>
          버튼을 클릭하면 <code>https://jsonplaceholder.typicode.com/users</code> API를 호출합니다.
        </p>

        <div className="button-group" style={{ marginBottom: '20px' }}>
          <button
            className="btn btn-primary"
            onClick={fetchUsers}
            disabled={loading}
          >
            {loading ? '로딩 중...' : 'Fetch Users'}
          </button>
          <button
            className="btn btn-secondary"
            onClick={clearData}
            disabled={loading}
          >
            Clear
          </button>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              border: '4px solid var(--border-color)',
              borderTop: '4px solid var(--accent-color)',
              borderRadius: '50%',
              margin: '0 auto',
              animation: 'spin 1s linear infinite'
            }} />
            <style>
              {`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}
            </style>
            <p style={{ marginTop: '15px', color: 'var(--text-muted)' }}>API 호출 중...</p>
          </div>
        )}

        {error && (
          <div style={{
            padding: '20px',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            border: '1px solid #ff6b6b',
            borderRadius: '8px',
            color: '#ff6b6b',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        {users && !loading && (
          <div>
            <p style={{ marginBottom: '15px', color: '#00d9a0' }}>
              {users.length}명의 사용자 데이터를 불러왔습니다!
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '15px'
            }}>
              {users.map(user => (
                <div
                  key={user.id}
                  style={{
                    padding: '20px',
                    backgroundColor: 'var(--code-bg)',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    transition: 'background-color 0.3s ease, border-color 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      marginRight: '12px',
                      color: '#fff'
                    }}>
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{user.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>@{user.username}</div>
                    </div>
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    <div style={{ marginBottom: '5px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Email:</span> {user.email}
                    </div>
                    <div style={{ marginBottom: '5px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Phone:</span> {user.phone}
                    </div>
                    <div style={{ marginBottom: '5px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Company:</span> {user.company.name}
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Website:</span>{' '}
                      <span style={{ color: '#00d9a0' }}>{user.website}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!users && !loading && !error && (
          <div style={{
            padding: '40px',
            textAlign: 'center',
            color: 'var(--text-muted)',
            border: '2px dashed var(--border-color)',
            borderRadius: '8px',
            transition: 'color 0.3s ease, border-color 0.3s ease'
          }}>
            버튼을 클릭하여 API를 호출해보세요
          </div>
        )}
      </div>

      <div className="explanation-box" style={{ marginTop: '30px' }}>
        <h4>핵심 포인트</h4>
        <ul>
          <li><strong>loading 상태:</strong> API 호출 중임을 사용자에게 알림 (스피너 표시)</li>
          <li><strong>error 상태:</strong> 실패 시 에러 메시지 표시</li>
          <li><strong>data 상태:</strong> 성공 시 응답 데이터로 UI 렌더링</li>
          <li><strong>try-catch-finally:</strong> 에러 핸들링과 로딩 상태 해제</li>
          <li><strong>TypeScript:</strong> API 응답 타입을 인터페이스로 정의</li>
        </ul>
      </div>

      <div className="explanation-box" style={{ marginTop: '20px' }}>
        <h4>JavaScript Truthy / Falsy</h4>
        <ul>
          <li><strong>truthy:</strong> 조건문에서 true로 평가되는 값</li>
          <li><strong>falsy:</strong> false, 0, '', null, undefined, NaN</li>
          <li><strong>주의:</strong> []와 {"{}"}는 빈 값이어도 truthy</li>
        </ul>
        <h4 style={{ marginTop: '15px' }}>조건부 렌더링 비교</h4>
        <div className="split-layout" style={{ marginTop: '10px' }}>
          <div>
            <h4 style={{ color: '#00d9a0', marginBottom: '10px' }}>early return (배타적)</h4>
            <div className="code-block">
              <code>{`// 첫 번째 매칭 조건만 렌더링
if (loading) return <Spinner />;
if (error) return <ErrorMsg />;
return <UserList users={users} />;`}</code>
            </div>
          </div>
          <div>
            <h4 style={{ color: '#ffd700', marginBottom: '10px' }}>&& 연산자 (동시 렌더링)</h4>
            <div className="code-block">
              <code>{`// 모든 truthy 조건이 동시에 렌더링
{loading && <Spinner />}
{error && <ErrorMsg />}
{users.map(u => <UserCard />)}`}</code>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="explanation-box" style={{ marginTop: '20px' }}>
        <h4>useEffect와 함께 사용 (페이지 로드 시 자동 호출)</h4>
        <div className="code-block" style={{ margin: '10px 0' }}>
          <code>{`// 컴포넌트 마운트 시 자동으로 API 호출
useEffect(() => {
  fetchUsers();
}, []); // 빈 배열: 마운트 시 1회만 실행`}</code>
        </div>
      </div> */}
    </div>
  );
};

export default APIIntegrationPage;
