import VirtualList from './VirtualList';
import DebouncedSearch from './DebouncedSearch';

export default function Ch13Page() {
  return (
    <>
      <h1>13장 - 성능 최적화</h1>
      <p className="muted">코드 스플리팅은 상단 "설정(lazy)" 메뉴에서 확인</p>
      <VirtualList />
      <DebouncedSearch />
    </>
  );
}
