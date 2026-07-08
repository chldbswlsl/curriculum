// 과제 5의 대상: 폼 제출 -> 목록 추가
import { useState, type FormEvent } from 'react';

export default function TodoForm() {
  const [todos, setTodos] = useState<string[]>([]);
  const [text, setText] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setTodos([...todos, text.trim()]);
    setText('');
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="new-todo">할 일</label>
        <input id="new-todo" value={text} onChange={e => setText(e.target.value)} />
        <button type="submit">추가</button>
      </form>
      <ul>
        {todos.map(todo => (
          <li key={todo}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}
