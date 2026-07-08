// 과제 3. deepClone 직접 구현 + structuredClone과 비교

// 먼저 얕은 복사가 왜 부족한지 확인
const state = {
  user: { name: 'Kim', address: { city: 'Seoul' } },
};

const shallow = { ...state };
shallow.user.name = 'Lee';
console.log(state.user.name); // 'Lee' ← 원본까지 바뀜! (한 겹만 복사돼서)

// 직접 구현: 재귀로 안쪽까지 전부 새로 만든다
function deepClone(value) {
  // 원시 타입은 그대로 반환해도 됨 (값 자체가 복사되니까)
  if (value === null || typeof value !== 'object') {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map(item => deepClone(item));
  }

  const result = {};
  for (const key of Object.keys(value)) {
    result[key] = deepClone(value[key]);
  }
  return result;
}

const original = {
  user: { name: 'Kim', address: { city: 'Seoul' } },
  tags: ['a', 'b'],
};

const copied = deepClone(original);
copied.user.address.city = 'Busan';
copied.tags.push('c');

console.log(original.user.address.city); // 'Seoul' ← 원본이 안전하다
console.log(original.tags); // ['a', 'b']

// 내장 함수 structuredClone과 비교
const copied2 = structuredClone(original);
copied2.user.name = 'Park';
console.log(original.user.name); // 'Kim' ← 역시 안전
