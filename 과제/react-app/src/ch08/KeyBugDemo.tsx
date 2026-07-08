// 과제 2, 4. key={index} 버그 확인 + 삭제 버튼
import { useState } from 'react';

const initial = [
  { id: 1, text: '우유 사기' },
  { id: 2, text: '책 반납하기' },
  { id: 3, text: '운동하기' },
];

export default function KeyBugDemo() {
  const [todos, setTodos] = useState(initial);
  const [useIndexKey, setUseIndexKey] = useState(false);
  const [nextId, setNextId] = useState(4);

  const addToFront = () => {
    setTodos([{ id: nextId, text: `새 항목 ${nextId}` }, ...todos]);
    setNextId(nextId + 1);
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <section className="demo">
      <h2>key 버그 실험 + 삭제</h2>
      <label>
        <input
          type="checkbox"
          checked={useIndexKey}
          onChange={e => setUseIndexKey(e.target.checked)}
        />
        key로 index 쓰기 (버그 모드)
      </label>
      <p className="muted">
        입력창에 메모를 적고 "맨 앞에 추가"를 누르면, index key일 때는 메모가
        엉뚱한 항목으로 밀려난다.
      </p>
      <button onClick={addToFront}>맨 앞에 추가</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={useIndexKey ? index : todo.id}>
            {todo.text} <input placeholder="메모" />
            {/* 괄호 붙여서 handleDelete(todo.id)로 쓰면 렌더링하자마자 실행돼 버림 */}
            <button onClick={() => handleDelete(todo.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
