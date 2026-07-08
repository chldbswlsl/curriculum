// 과제 3. res.ok 검사 + try/catch 에러 처리
// (Node 18 이상이면 fetch 내장)

async function getTodo(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);

  // fetch는 404, 500도 성공으로 치기 때문에 직접 확인해야 한다
  if (!res.ok) {
    throw new Error(`요청 실패: ${res.status}`);
  }

  return res.json();
}

async function main() {
  // 정상 케이스
  try {
    const todo = await getTodo(1);
    console.log('성공:', todo.title);
  } catch (err) {
    console.error(err.message);
  }

  // 일부러 없는 id를 요청해서 에러 경로 확인
  try {
    await getTodo(99999999);
  } catch (err) {
    console.log('에러 잡힘:', err.message); // 요청 실패: 404
  }
}

main();
