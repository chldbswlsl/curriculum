// 과제 3 비교용: 같은 데이터를 useEffect + useState로 직접 관리
// state 3개에 클린업까지 직접 짜야 하고, 캐싱은 여전히 없다
import { useEffect, useState } from 'react';
import type { Todo } from './ItemsPage';

export default function TodosWithEffect() {
  const [data, setData] = useState<Todo[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    fetch(`${import.meta.env.VITE_API_URL}/todos?_limit=10`)
      .then(res => {
        if (!res.ok) throw new Error(`요청 실패: ${res.status}`);
        return res.json();
      })
      .then(todos => {
        if (!ignore) setData(todos);
      })
      .catch(err => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  if (isLoading) return <p>로딩 중...</p>;
  if (error) return <p>에러: {error}</p>;

  return (
    <ul>
      {data?.map(todo => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
}
