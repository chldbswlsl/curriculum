// 과제 4. 상태 끌어올리기 - 형제 둘이 공유하는 상태는 부모가 갖는다
import { useState } from 'react';

function MessageInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <label>
      메시지: <input value={value} onChange={e => onChange(e.target.value)} />
    </label>
  );
}

function MessagePreview({ value }: { value: string }) {
  return <p>미리보기: {value} ({value.length}자)</p>;
}

export default function SharedState() {
  // 상태는 공통 부모에 하나만 두고 props로 내려 준다
  const [message, setMessage] = useState('');

  return (
    <section className="demo">
      <h2>상태 끌어올리기</h2>
      <MessageInput value={message} onChange={setMessage} />
      <MessagePreview value={message} />
    </section>
  );
}
