// 과제 3, 4. React Query로 목록 받아오기
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import TodosWithEffect from './TodosWithEffect';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/todos?_limit=10`);
  if (!res.ok) throw new Error(`요청 실패: ${res.status}`);
  return res.json();
}

// 과제 4: 목록과 같은 queryKey를 쓰는 컴포넌트.
// Network 탭을 보면 요청은 한 번만 나간다 (캐시 공유)
function TodoCount() {
  const { data } = useQuery({ queryKey: ['todos'], queryFn: fetchTodos });
  return <p className="muted">총 {data ? data.length : '?'}개</p>;
}

export default function ItemsPage() {
  // useEffect 버전과 비교하면 로딩/에러/캐싱이 전부 공짜다
  const { data, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });

  if (isLoading) return <p>로딩 중...</p>;
  if (error) return <p>에러가 발생했습니다</p>;

  return (
    <>
      <h1>할 일 목록 (React Query)</h1>
      <ul>
        {data?.map(todo => (
          <li key={todo.id}>
            <Link to={`/items/${todo.id}`}>{todo.title}</Link>
          </li>
        ))}
      </ul>
      <TodoCount />

      <h2>비교: useEffect로 직접 짠 버전</h2>
      <TodosWithEffect />
    </>
  );
}
