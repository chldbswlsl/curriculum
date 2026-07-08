// 과제 5. 디바운스 - 입력이 멈추고 300ms 뒤에 한 번만 요청
import { useEffect, useState } from 'react';

interface Todo {
  id: number;
  title: string;
}

export default function DebouncedSearch() {
  const [keyword, setKeyword] = useState('');
  const [debounced, setDebounced] = useState('');
  const [results, setResults] = useState<Todo[]>([]);

  // keyword가 바뀌고 300ms 동안 잠잠하면 debounced에 반영
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(keyword), 300);
    // 300ms 안에 또 바뀌면 이전 타이머를 취소한다 (이게 디바운스의 핵심)
    return () => clearTimeout(timer);
  }, [keyword]);

  // debounced가 바뀔 때만 요청이 나간다
  useEffect(() => {
    if (!debounced) {
      setResults([]);
      return;
    }

    fetch(`${import.meta.env.VITE_API_URL}/todos?title_like=${debounced}&_limit=5`)
      .then(res => res.json())
      .then(setResults);
  }, [debounced]);

  return (
    <section className="demo">
      <h2>디바운스 검색</h2>
      <input
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        placeholder="빠르게 타이핑해 보기"
      />
      <p className="muted">Network 탭을 보면 입력을 멈춘 뒤에만 요청이 나간다</p>
      <ul>
        {results.map(todo => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </section>
  );
}
