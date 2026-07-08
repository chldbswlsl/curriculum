// 과제 1. 나쁜 이름을 의도가 드러나는 이름으로 바꾸기

// --- Before: 주석 없이는 무슨 코드인지 알 수 없다 ---
const d = 86400000; // 하루(ms)
const u = [{ n: 'Kim', a: 20 }, { n: 'Lee', a: 15 }];
const l = u.filter(x => x.a > 18); // 성인만
function calc(p, q) { return p * q * 0.9; } // 10% 할인
const flag = true; // 활성 상태

console.log('before:', d, l.length, calc(1000, 2), flag);

// --- After: 이름만 읽어도 이해돼서 주석이 필요 없어졌다 ---
const MS_PER_DAY = 86400000;
const users = [{ name: 'Kim', age: 20 }, { name: 'Lee', age: 15 }];
const adults = users.filter(user => user.age > 18);

const DISCOUNT_RATE = 0.9;
function applyDiscount(price, quantity) {
  return price * quantity * DISCOUNT_RATE;
}

const isActive = true;

console.log('after:', MS_PER_DAY, adults.length, applyDiscount(1000, 2), isActive);

// 바꾼 것 정리
// d -> MS_PER_DAY (단위가 드러나는 상수)
// u, n, a -> users, name, age (배열은 복수형)
// l -> adults (거른 결과의 의미)
// calc -> applyDiscount (동사 + 하는 일)
// flag -> isActive (불리언은 is로 시작)
