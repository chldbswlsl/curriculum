// 과제 1. 자바스크립트 함수에 타입 붙이기
// 매개변수와 반환값에만 붙이고 나머지는 추론에 맡긴다

function applyDiscount(price: number, rate: number): number {
  return price * (1 - rate);
}

function getNames(users: { name: string }[]): string[] {
  return users.map(user => user.name);
}

// 변수는 타입을 안 적어도 추론된다
const total = applyDiscount(10000, 0.1); // number로 추론
const names = getNames([{ name: 'Kim' }, { name: 'Lee' }]); // string[]로 추론

console.log(total); // 9000
console.log(names); // ['Kim', 'Lee']

// applyDiscount(10000, '10%'); // 주석 풀면 컴파일 에러: string은 number가 아님

export {};
