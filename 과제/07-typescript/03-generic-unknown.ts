// 과제 4. 제네릭 함수 / 과제 5. unknown으로 안전하게 다루기

// 제네릭: 어떤 타입이 올지 쓸 때 정해진다
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const a = first([1, 2, 3]); // number | undefined
const b = first(['x', 'y']); // string | undefined
console.log(a, b);

// 과제 5. API 응답은 any 말고 unknown으로 받는다
interface Product {
  name: string;
  price: number;
}

function parseProduct(json: string): Product {
  const data: unknown = JSON.parse(json);

  // unknown은 확인하기 전에는 못 쓴다. 하나씩 좁혀 간다
  if (
    typeof data === 'object' &&
    data !== null &&
    'name' in data &&
    'price' in data &&
    typeof (data as Product).name === 'string' &&
    typeof (data as Product).price === 'number'
  ) {
    return data as Product;
  }

  throw new Error('Product 형식이 아닙니다');
}

console.log(parseProduct('{"name":"키보드","price":50000}'));

try {
  parseProduct('{"name":"키보드","price":"오만원"}'); // price가 문자열
} catch (e) {
  console.log('검증 실패:', (e as Error).message);
}

// any로 받았다면 검사 없이 통과되고 나중에 계산할 때 터졌을 것

export {};
