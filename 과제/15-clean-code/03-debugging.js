// 과제 4, 5. 디버깅 연습 - 관찰하고 원인을 좁혀 가기

// 버그 상황: 서버가 price를 문자열로 보내줬다
const cart = [
  { name: '키보드', price: '50000', qty: 1 },
  { name: '마우스', price: 20000, qty: 2 },
];

// 누적 금액이 이상하다는 신고가 들어옴
let runningTotal = 0;
for (const item of cart) {
  runningTotal += item.price;
}
console.log('증상:', runningTotal); // "05000020000" ← 숫자가 아니라 문자열 연결!

// 원인 찾기: 값만 찍지 말고 타입도 같이 찍어 본다
for (const item of cart) {
  console.log(item.name, item.price, typeof item.price);
}
// 키보드의 price가 string이다 → 계산 로직이 아니라 데이터가 문제

// 수정: 데이터가 들어오는 지점에서 숫자로 변환한다
const total = cart.reduce((sum, item) => sum + Number(item.price) * item.qty, 0);
console.log('수정 후:', total); // 90000

// --- 과제 5. 스택 트레이스 읽기 ---
function stepC() {
  JSON.parse('{잘못된 json'); // 여기서 에러 발생
}
function stepB() {
  stepC();
}
function stepA() {
  stepB();
}

try {
  stepA();
} catch (err) {
  console.log('\n에러 메시지:', err.message);
  console.log(err.stack.split('\n').slice(0, 4).join('\n'));
  // 스택의 첫 줄이 에러가 난 정확한 위치(stepC),
  // 아래로 갈수록 호출한 쪽(stepB -> stepA)이다
}
