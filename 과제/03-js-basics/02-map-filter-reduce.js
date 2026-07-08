// 과제 2. 5만 원 이상 주문의 금액 합계 (for문 없이)

const orders = [
  { id: 1, customer: 'Kim', amount: 55000 },
  { id: 2, customer: 'Lee', amount: 24000 },
  { id: 3, customer: 'Park', amount: 99000 },
  { id: 4, customer: 'Choi', amount: 45000 },
  { id: 5, customer: 'Jung', amount: 50000 },
];

const total = orders
  .filter(order => order.amount >= 50000) // 5만 원 이상만 거르고
  .map(order => order.amount) // 금액만 뽑아서
  .reduce((sum, amount) => sum + amount, 0); // 전부 더한다

console.log(total); // 204000 (Kim + Park + Jung)

// 비교: forEach는 변환용이 아니다. 반환값이 없다.
const result = orders.forEach(order => order.amount);
console.log(result); // undefined
