// 과제 2. 콜백 지옥 -> Promise 체인 -> async/await 세 번 고쳐 쓰기
// 시나리오: 사용자 조회 -> 글 목록 조회 -> 첫 글의 댓글 조회

// setTimeout으로 서버 응답 흉내낸 가짜 API들
function getUserCb(id, callback) {
  setTimeout(() => callback({ id, name: 'Kim' }), 100);
}
function getPostsCb(userId, callback) {
  setTimeout(() => callback([{ id: 10, title: '첫 글' }]), 100);
}
function getCommentsCb(postId, callback) {
  setTimeout(() => callback(['좋아요', '감사합니다']), 100);
}

const getUser = id =>
  new Promise(resolve => setTimeout(() => resolve({ id, name: 'Kim' }), 100));
const getPosts = userId =>
  new Promise(resolve => setTimeout(() => resolve([{ id: 10, title: '첫 글' }]), 100));
const getComments = postId =>
  new Promise(resolve => setTimeout(() => resolve(['좋아요', '감사합니다']), 100));

// 1) 콜백 지옥 버전 - 점점 오른쪽으로 밀려난다
getUserCb(1, user => {
  getPostsCb(user.id, posts => {
    getCommentsCb(posts[0].id, comments => {
      console.log('콜백:', comments);
    });
  });
});

// 2) Promise 체인 버전 - 평평해지고 catch 하나로 에러 처리
getUser(1)
  .then(user => getPosts(user.id))
  .then(posts => getComments(posts[0].id))
  .then(comments => console.log('Promise:', comments))
  .catch(err => console.error(err));

// 3) async/await 버전 - 그냥 위에서 아래로 읽힌다
async function main() {
  try {
    const user = await getUser(1);
    const posts = await getPosts(user.id);
    const comments = await getComments(posts[0].id);
    console.log('async/await:', comments);
  } catch (err) {
    console.error(err);
  }
}
main();
