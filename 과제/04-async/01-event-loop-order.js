// 과제 1. 출력 순서 예측하기
// 실행 전 내 예측: 1 -> 4 -> 3 -> 2

console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve().then(() => console.log('3'));

console.log('4');

// 실제 결과: 1 -> 4 -> 3 -> 2 (예측 맞음)
//
// 이유 정리:
// - 1, 4: 동기 코드라서 제일 먼저
// - 3: Promise.then은 마이크로태스크 큐 (우선순위 높음)
// - 2: setTimeout은 태스크 큐. 0초여도 마이크로태스크가 다 끝난 뒤에 실행됨
