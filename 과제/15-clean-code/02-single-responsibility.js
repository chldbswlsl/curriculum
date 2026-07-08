// 과제 2. 여러 일을 하는 함수를 작은 함수로 쪼개기

// 가짜 객체들 (실행되게 하려고)
const database = { save: order => ({ ...order, id: 42 }) };
const mailer = { send: (to, msg) => console.log(`메일: ${to} - ${msg}`) };

// --- Before: 검증 + 계산 + 저장 + 메일, 네 가지 일을 한 함수가 다 한다 ---
function submitOrderBefore(order) {
  if (order.items.length === 0) throw new Error('주문이 비어 있습니다');
  let total = 0;
  for (const item of order.items) total += item.price * item.qty;
  const saved = database.save({ ...order, total });
  mailer.send(order.email, `주문 완료 ${total}원`);
  return saved;
}

// --- After: 각 단계를 함수로 나누고, 상위 함수는 조립만 한다 ---
function validateOrder(order) {
  if (order.items.length === 0) throw new Error('주문이 비어 있습니다');
}

function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function saveOrder(order, total) {
  return database.save({ ...order, total });
}

function notifyUser(email, total) {
  mailer.send(email, `주문 완료 ${total}원`);
}

function submitOrder(order) {
  validateOrder(order);
  const total = calculateTotal(order.items);
  const saved = saveOrder(order, total);
  notifyUser(order.email, total);
  return saved;
}

// 동작이 같은지 확인
const order = { email: 'kim@test.com', items: [{ price: 30000, qty: 2 }] };
const before = submitOrderBefore(order);
const after = submitOrder(order);
console.log('결과 동일?', before.total === after.total); // true

// 쪼갠 덕분에 계산 부분만 따로 확인할 수도 있게 됐다
console.log(calculateTotal([{ price: 1000, qty: 3 }])); // 3000
