import { lazy, Suspense } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Ch08Page from './ch08/Ch08Page';
import Ch09Page from './ch09/Ch09Page';
import ItemsPage from './ch10/ItemsPage';
import ItemDetail from './ch10/ItemDetail';
import SearchPage from './ch10/SearchPage';
import Ch13Page from './ch13/Ch13Page';

// 13장: 설정 페이지는 필요할 때만 코드를 받아온다 (코드 스플리팅)
const Settings = lazy(() => import('./pages/Settings'));

export default function App() {
  return (
    <>
      {/* a 태그 대신 Link/NavLink를 써야 새로고침 없이 이동한다 */}
      <nav className="global">
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/ch08">08 컴포넌트</NavLink>
        <NavLink to="/ch09">09 Hooks</NavLink>
        <NavLink to="/items">10 목록</NavLink>
        <NavLink to="/search">10 검색</NavLink>
        <NavLink to="/ch13">13 성능</NavLink>
        <NavLink to="/settings">설정(lazy)</NavLink>
      </nav>

      <main>
        <Suspense fallback={<p>로딩 중...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ch08" element={<Ch08Page />} />
            <Route path="/ch09" element={<Ch09Page />} />
            <Route path="/items" element={<ItemsPage />} />
            <Route path="/items/:id" element={<ItemDetail />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/ch13" element={<Ch13Page />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<h1>404 - 페이지 없음</h1>} />
          </Routes>
        </Suspense>
      </main>
    </>
  );
}
