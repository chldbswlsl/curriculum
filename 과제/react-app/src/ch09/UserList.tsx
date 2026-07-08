// 과제 3. useEffect로 사용자 목록 받아오기 + 클린업
import { useEffect, useState } from 'react';

interface User {
  id: number;
  name: string;
}

export default function UserList() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    fetch(`${import.meta.env.VITE_API_URL}/users`)
      .then(res => {
        if (!res.ok) throw new Error(`요청 실패: ${res.status}`);
        return res.json();
      })
      .then(data => {
        // 컴포넌트가 이미 사라졌으면 결과를 버린다
        if (!ignore) setUsers(data);
      })
      .catch(err => {
        if (!ignore) setError(err.message);
      });

    // 클린업: 언마운트되면 ignore를 true로
    return () => {
      ignore = true;
    };
  }, []);

  if (error) return <p role="alert">에러: {error}</p>;
  if (!users) return <p>로딩 중...</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
