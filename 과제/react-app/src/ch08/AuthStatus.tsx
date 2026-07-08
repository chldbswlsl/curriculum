// 과제 3. 조건부 렌더링 - 삼항 연산자와 &&
import { useState } from 'react';

export default function AuthStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <section className="demo">
      <h2>조건부 렌더링</h2>

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? '로그아웃' : '로그인'}
      </button>
      <button onClick={() => setCount(count === 0 ? 3 : 0)}>
        알림 {count === 0 ? '만들기' : '비우기'}
      </button>

      {/* 삼항: 둘 중 하나 */}
      {isLoggedIn ? <p>환영합니다!</p> : <p>로그인이 필요합니다</p>}

      {/* &&: 있을 때만 */}
      {isLoggedIn && <p className="muted">로그인 상태에서만 보이는 문장</p>}

      {/* count가 0일 때 화면에 0이 찍히는 함정 */}
      <p>나쁜 예: {count && <b>알림 {count}개</b>}</p>
      <p>좋은 예: {count > 0 && <b>알림 {count}개</b>}</p>
    </section>
  );
}
