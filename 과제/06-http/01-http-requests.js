// 과제 2. 공개 API에 GET, POST 요청 보내고 상태 코드 확인하기

async function main() {
  // GET: 조회
  const getRes = await fetch('https://jsonplaceholder.typicode.com/posts/1');
  console.log('GET 상태 코드:', getRes.status); // 200
  const post = await getRes.json();
  console.log('GET 결과:', post.title);

  // POST: 생성
  const postRes = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: '새 글', body: '내용', userId: 1 }),
  });
  console.log('POST 상태 코드:', postRes.status); // 201 (Created)
  const created = await postRes.json();
  console.log('POST 결과:', created); // 서버가 id를 붙여서 돌려준다

  // 없는 리소스: 404
  const notFound = await fetch('https://jsonplaceholder.typicode.com/posts/99999');
  console.log('없는 글 상태 코드:', notFound.status); // 404
  console.log('res.ok:', notFound.ok); // false (fetch는 404여도 reject 안 함)
}

main();

// 상태 코드 메모
// 200 성공 / 201 생성됨
// 401 로그인 필요 -> 로그인 페이지로
// 403 권한 없음 -> 접근 불가 안내
// 404 없음
// 500번대 서버 잘못
