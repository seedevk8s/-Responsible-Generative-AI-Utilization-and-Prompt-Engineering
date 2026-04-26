// ...existing code...
// React 훅: 상태와 사이드 이펙트 사용
import { useState, useEffect } from 'react'
// 로고 및 이미지 불러오기
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// 컴포넌트 스타일
import './App.css'

function App() {
  // 사용자 목록 상태
  const [users, setUsers] = useState([]);
  // 로딩 상태
  const [loading, setLoading] = useState(true);
  // 에러 상태
  const [error, setError] = useState(null);

  // 컴포넌트 마운트 시 사용자 데이터를 가져옵니다
  useEffect(() => {
    // API 호출
    fetch("http://localhost:8080/api/users")
      .then(res => {
        // 응답이 성공인지 확인
        if (!res.ok) throw new Error(res.statusText);
        return res.json();
      })
      // 받은 데이터를 상태에 저장
      .then(data => setUsers(data))
      // 에러 발생 시 에러 상태에 메시지 저장
      .catch(err => setError(err.message))
      // 호출이 끝나면 로딩 종료
      .finally(() => setLoading(false));
  }, []);

  // 로딩 중 표시
  if (loading) return <p>로딩 중...</p>;
  // 에러 표시
  if (error) return <p>오류: {error}</p>;

  return (
    <>
      {/* 제목 */}
      <h1>시작</h1>
      {/* 사용자 목록이 비어있으면 메시지, 아니면 목록 출력 */}
      {users.length === 0 ? (
        <p>유저가 없습니다.</p>
      ) : (
        users.map((u, i) => (
          // 유저가 객체면 JSON으로, 아니면 값 그대로 표시
          <p key={u.id ?? i}>{typeof u === 'object' ? JSON.stringify(u) : u}</p>
        ))
      )}
    </>
  )
}

export default App
// ...existing code...