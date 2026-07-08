// 과제 1. setCount(count+1) 세 번 vs 함수형 업데이트 세 번
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  const addThree = () => {
    // 셋 다 같은 count 값을 봐서 결국 +1만 된다
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  const addThreeFn = () => {
    // 함수형 업데이트는 항상 최신 값 기준이라 +3이 된다
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  };

  return (
    <section className="demo">
      <h2>카운터 (함수형 업데이트)</h2>
      <p style={{ fontSize: '2rem' }}>{count}</p>
      <button onClick={addThree}>+3 시도 (실제로는 +1)</button>
      <button onClick={addThreeFn}>+3 (함수형)</button>
      <button onClick={() => setCount(0)}>리셋</button>
    </section>
  );
}
