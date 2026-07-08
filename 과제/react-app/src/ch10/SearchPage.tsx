// 과제 5. 검색어를 URL 쿼리스트링(?q=)에 담기
// 새로고침하거나 주소를 공유해도 검색 상태가 유지된다
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchTodos } from './ItemsPage';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';

  const { data } = useQuery({ queryKey: ['todos'], queryFn: fetchTodos });

  const filtered = (data ?? []).filter(todo => todo.title.includes(q));

  return (
    <>
      <h1>검색</h1>
      <input
        value={q}
        onChange={e => setSearchParams(e.target.value ? { q: e.target.value } : {})}
        placeholder="검색어 (예: aut)"
      />
      <p className="muted">현재 URL: /search?q={q}</p>

      <ul>
        {filtered.map(todo => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  );
}
