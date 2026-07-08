import Counter from './Counter';
import FullName from './FullName';
import UserList from './UserList';
import SharedState from './SharedState';
import ThemeDemo from './ThemeContext';

export default function Ch09Page() {
  return (
    <>
      <h1>09장 - Hooks와 상태관리</h1>
      <Counter />
      <FullName />
      <section className="demo">
        <h2>useEffect 데이터 패칭</h2>
        <UserList />
      </section>
      <SharedState />
      <ThemeDemo />
    </>
  );
}
