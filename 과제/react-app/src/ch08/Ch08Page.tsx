import UserCard from './UserCard';
import KeyBugDemo from './KeyBugDemo';
import AuthStatus from './AuthStatus';

export default function Ch08Page() {
  return (
    <>
      <h1>08장 - 컴포넌트 기초</h1>

      <section className="demo">
        <h2>UserCard (props 재사용)</h2>
        <UserCard name="김철수" role="관리자" avatarUrl="https://i.pravatar.cc/48?img=1" />
        <UserCard name="이영희" role="편집자" avatarUrl="https://i.pravatar.cc/48?img=2" />
        <UserCard name="박민수" role="뷰어" />
      </section>

      <KeyBugDemo />
      <AuthStatus />
    </>
  );
}
