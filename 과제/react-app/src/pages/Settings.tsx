// 이 페이지는 App.tsx에서 lazy()로 불러온다.
// 빌드하면 별도 파일로 쪼개지고, 처음 들어올 때 Network 탭에서 받아지는 게 보인다.
export default function Settings() {
  return (
    <>
      <h1>설정</h1>
      <p>이 페이지의 코드는 처음 들어올 때 따로 받아온다 (코드 스플리팅)</p>
    </>
  );
}
