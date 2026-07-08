// 과제 2. fullName은 state로 두지 않고 렌더링 중에 계산한다
import { useState } from 'react';

export default function FullName() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  // 다른 state로 계산 가능한 값은 그냥 계산하면 된다 (별도 state 불필요)
  const fullName = lastName + firstName;

  return (
    <section className="demo">
      <h2>파생 상태</h2>
      <label>
        성 <input value={lastName} onChange={e => setLastName(e.target.value)} />
      </label>{' '}
      <label>
        이름 <input value={firstName} onChange={e => setFirstName(e.target.value)} />
      </label>
      <p>전체 이름: {fullName}</p>
    </section>
  );
}
