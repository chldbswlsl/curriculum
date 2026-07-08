// 과제 4. 순차 await vs Promise.all 시간 비교

// 각각 1초 걸리는 가짜 API 두 개 (서로 무관한 데이터)
const getUser = () =>
  new Promise(resolve => setTimeout(() => resolve({ name: 'Kim' }), 1000));
const getPosts = () =>
  new Promise(resolve => setTimeout(() => resolve(['글1', '글2']), 1000));

async function sequential() {
  const start = Date.now();

  const user = await getUser(); // 1초
  const posts = await getPosts(); // 또 1초

  console.log('순차:', Date.now() - start, 'ms'); // 약 2000ms
}

async function parallel() {
  const start = Date.now();

  // 동시에 출발시키고 같이 기다린다
  const [user, posts] = await Promise.all([getUser(), getPosts()]);

  console.log('병렬:', Date.now() - start, 'ms'); // 약 1000ms
}

async function main() {
  await sequential();
  await parallel();
}

main();

// 정리: 서로 결과가 필요 없는 요청은 Promise.all로 묶으면 시간이 절반이 된다.
// 단, Promise.all은 하나라도 실패하면 전체가 실패한다.
