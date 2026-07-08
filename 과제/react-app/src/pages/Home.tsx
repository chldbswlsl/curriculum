// 11장: math.ts에서 필요한 것만 골라서 import (named import)
import { add, PI } from '../lib/math';

export default function Home() {
  return (
    <>
      <h1>8~13장 실습 과제</h1>
      <p>위 메뉴를 눌러도 페이지 전체가 새로고침되지 않는다 (SPA 라우팅)</p>
      <ul>
        <li>08 컴포넌트 - UserCard, key 버그, 조건부 렌더링</li>
        <li>09 Hooks - 함수형 업데이트, useEffect, Context</li>
        <li>10 목록/검색 - React Query, useParams, URL 쿼리스트링</li>
        <li>13 성능 - 가상화, 디바운스, lazy 로딩</li>
      </ul>

      <p className="muted">
        모듈 테스트: add(1, 2) = {add(1, 2)}, PI = {PI}
      </p>
      {/* 환경 변수는 import.meta.env로 읽는다. 빌드하면 값이 그대로 노출되니 비밀 금지 */}
      <p className="muted">API 주소: {import.meta.env.VITE_API_URL}</p>
    </>
  );
}
