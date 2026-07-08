// 과제 2. useParams로 URL의 :id를 꺼내서 상세 데이터 받아오기
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import type { Todo } from './ItemsPage';

async function fetchTodo(id: string): Promise<Todo> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/todos/${id}`);
  if (!res.ok) throw new Error(`요청 실패: ${res.status}`);
  return res.json();
}

export default function ItemDetail() {
  const { id } = useParams(); // /items/42면 id는 "42"
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ['todo', id], // id마다 캐시가 따로 생긴다
    queryFn: () => fetchTodo(id!),
  });

  if (isLoading) return <p>로딩 중...</p>;

  return (
    <>
      <h1>할 일 #{data?.id}</h1>
      <p>{data?.title}</p>
      <p>{data?.completed ? '완료' : '미완료'}</p>
      <button onClick={() => navigate('/items')}>목록으로</button>
      {/* 주소창에 /items/7을 직접 쳐도 동작한다. URL이 곧 상태라서 */}
    </>
  );
}
