# 07. TypeScript 실무

## 자바스크립트는 자유롭고, 그래서 위험하다

3장에서 자바스크립트가 타입의 복잡성을 일부러 피했다고 했다. 변수에 무엇이든 담을 수 있고,
객체에 없는 속성을 읽어도 에러 대신 조용히 `undefined`를 돌려준다. 이 자유로움은 작은 스크립트를
빠르게 짤 때는 축복이지만, 수십 명이 수십만 줄을 함께 다루는 규모에서는 재앙이 된다.

`user.name`을 읽으려 했는데 `user`가 `null`이라 런타임에 터지고, `getPrice()`가 숫자를
돌려주는 줄 알았는데 문자열이라 `"1000" + 500`이 `"1000500"`이 되는 사고가 끊이지 않는다.
그것도 코드를 짤 때가 아니라 사용자가 쓰는 순간에 터진다. 가장 나쁜 타이밍이다.

TypeScript는 이 문제를 해결하려고 태어났다. 자바스크립트에 **타입**이라는 약속을 얹어, 코드를
실행하기 전에 "이건 숫자가 아니라 문자열인데?"를 미리 잡아 준다. 6장까지의 기초 위에
TypeScript를 얹는 순간, 버그의 상당수가 "런타임 사고"에서 "에디터의 빨간 줄"로 앞당겨진다.
이게 TypeScript의 본질이다. **에러를 더 일찍, 더 싼 시점에 발견하게 해 주는 도구다.**

---

## 타입은 "값에 붙이는 약속"이다

기본은 단순하다. 변수나 함수에 "이 자리에는 이런 종류의 값만 온다"는 약속을 붙인다.

```ts
let count: number = 0;
let name: string = 'Kim';
let isActive: boolean = true;
let tags: string[] = ['react', 'ts']; // 문자열 배열

function add(a: number, b: number): number {
  return a + b;
}

add(1, 2);      // OK
add(1, '2');    // 에러: '2'는 number가 아니다 (실행 전에 잡힌다)
```

여기서 중요한 점. **타입을 일일이 다 적을 필요는 없다.** TypeScript는 똑똑해서 대부분 추론한다.
`let count = 0`이라고만 써도 `count`가 `number`임을 안다. 그래서 실무에서는 함수의 매개변수와
반환값, 그리고 추론이 어려운 곳에만 타입을 명시하고 나머지는 추론에 맡기는 게 보통이다.

---

## 객체의 모양을 정의한다: interface와 type

실무에서 가장 많이 다루는 건 객체다. 그 객체가 어떤 모양인지를 `interface`나 `type`으로
정의한다.

```ts
interface User {
  id: number;
  name: string;
  email?: string;       // ?는 "있어도 되고 없어도 됨" (선택적)
  readonly createdAt: Date; // readonly는 한 번 정하면 못 바꿈
}

function greet(user: User) {
  console.log(`안녕하세요, ${user.name}님`);
  // user.age  ← 에러: User에 age는 없다. 오타도 여기서 잡힌다
}
```

이렇게 정의해 두면, `user.`까지 쳤을 때 에디터가 `id`, `name`, `email`을 자동완성으로 띄워
준다. 무엇이 있는지 외울 필요가 없고, 없는 속성을 쓰면 빨간 줄이 뜬다. 이 자동완성과 즉각적인
오류 표시가 TypeScript의 가장 체감되는 이점이다.

`interface`와 `type`은 비슷해서 객체를 정의할 땐 거의 같다. 대략적인 관례는 "객체 모양은
`interface`, 그 외(유니온, 별칭 등)는 `type`"이지만, 팀 컨벤션을 따르면 된다.

---

## 유니온 타입: "이거 아니면 저거"

현실의 데이터는 종종 "여러 경우 중 하나"다. 상태가 로딩 중이거나, 성공이거나, 에러이거나.
이런 걸 표현하는 게 유니온 타입(`|`)이다.

```ts
type Status = 'idle' | 'loading' | 'success' | 'error';

function render(status: Status) {
  if (status === 'loading') return '불러오는 중...';
  if (status === 'error') return '에러 발생';
  // ...
}

render('loadng'); // 에러: 오타! 'loadng'은 Status에 없다
```

문자열 유니온은 특히 강력하다. 정해진 값만 허용하니 오타를 컴파일 시점에 잡고, 자동완성으로
가능한 값을 다 보여 준다. `status`에 아무 문자열이나 들어가던 시절과 비교하면 사고가 극적으로
줄어든다.

---

## 제네릭: 타입을 매개변수처럼 받기

함수에 값을 인자로 넘기듯, 타입에도 타입을 인자로 넘길 수 있다. 이게 제네릭이다. 이름이
어려워 보이지만 아이디어는 단순하다. "어떤 타입이 들어올지는 쓸 때 정해진다"는 것이다.

배열에서 첫 요소를 꺼내는 함수를 생각해 보자. 숫자 배열이면 숫자를, 문자열 배열이면 문자열을
돌려줘야 한다. 제네릭이 없으면 타입마다 함수를 따로 만들거나 `any`로 도망쳐야 한다.

```ts
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const a = first([1, 2, 3]);       // a는 number로 추론된다
const b = first(['x', 'y']);      // b는 string으로 추론된다
```

`<T>`는 "타입 자리표시자"다. `first([1,2,3])`처럼 숫자 배열을 넘기면 `T`가 `number`로 정해지고,
반환 타입도 `number`가 된다. 한 번 정의로 모든 타입에 안전하게 동작한다. React의 `useState<T>`,
데이터 패칭 라이브러리의 응답 타입 등 실무 곳곳에서 제네릭을 만나게 된다.

---

## any를 피하고 unknown을 쓰는 이유

타입이 막히면 가장 쉬운 탈출구가 `any`다. `any`는 "타입 검사를 끄겠다"는 선언이다. 그런데
이걸 남발하면 TypeScript를 쓰는 의미가 사라진다. `any`는 전염된다. `any` 값을 다른 곳에 넘기면
거기서도 검사가 풀린다.

```ts
const data: any = JSON.parse(res);
data.foo.bar.baz; // 에러 안 남. 하지만 런타임에 터진다. TS를 쓰는 의미가 없다
```

정말 타입을 모를 때는 `any` 대신 `unknown`을 쓰는 게 안전하다. `unknown`은 "뭔지 모른다"는
점은 같지만, 쓰기 전에 반드시 타입을 확인하도록 강제한다.

```ts
const data: unknown = JSON.parse(res);
if (typeof data === 'object' && data !== null && 'name' in data) {
  // 여기서는 안전하게 좁혀진 타입으로 다룰 수 있다
}
```

> 원칙: `any`는 "검사를 포기"하는 것이고 `unknown`은 "검사를 미루는" 것이다. 외부에서 들어온
> 정체불명의 값(API 응답, JSON 파싱 결과)은 `unknown`으로 받아 검증한 뒤 쓰는 게 정석이다.

---

## 타입 좁히기: TypeScript가 흐름을 읽는다

TypeScript의 진짜 영리한 점은 코드의 흐름을 따라가며 타입을 자동으로 좁힌다는 것이다.

```ts
function printLength(value: string | null) {
  if (value === null) return;
  // 이 아래에서 value는 string이다 (null 가능성이 제거됨)
  console.log(value.length); // 안전하다
}
```

`if (value === null) return`을 지나면, 그 아래에서 TypeScript는 `value`가 더 이상 `null`이
아님을 안다. 이런 "흐름 기반 타입 좁히기" 덕분에 `value?.length` 같은 방어 코드를 곳곳에
도배하지 않아도 된다. `typeof`, `in`, `Array.isArray` 같은 검사도 똑같이 타입을 좁혀 준다.

---

## 흔한 실수

- 막히면 `any`로 도망친다 — 타입 안전이 그 지점부터 무너지고 전염된다. `unknown` + 검증을 쓴다.
- 모든 변수에 타입을 일일이 적는다 — 추론에 맡길 곳은 맡겨야 코드가 읽기 쉽다. 함수 경계에 집중한다.
- API 응답을 검증 없이 타입 단언(`as User`)으로 우긴다 — 실제 데이터가 다르면 런타임에 터진다.
  `as`는 "내가 책임진다"는 뜻이지 검증이 아니다.
- 선택적 속성(`?`)을 확인 없이 바로 쓴다 — `undefined` 가능성을 옵셔널 체이닝이나 분기로 처리한다.
- TypeScript가 에러를 잡았는데 `@ts-ignore`로 묻는다 — 대부분 진짜 버그를 숨기는 것이다.

---

## 실습 과제

1. 자바스크립트로 짠 작은 함수 몇 개에 타입을 붙여 보자. 매개변수와 반환값부터 시작하고,
   추론이 잘 되는 곳은 비워 둔다.
2. `User` 같은 객체를 `interface`로 정의하고, 일부러 없는 속성을 읽거나 오타를 내서 에디터가
   어떻게 잡아 주는지 확인해 보자.
3. 로딩 상태를 문자열 유니온(`'idle' | 'loading' | ...`)으로 정의하고, 잘못된 값을 넣었을 때
   에러가 나는지 본다.
4. `first<T>` 같은 제네릭 함수를 직접 만들고, 서로 다른 타입의 배열을 넘겨 반환 타입이 어떻게
   달라지는지 확인해 보자.
5. API 응답을 `unknown`으로 받아 타입을 좁혀 안전하게 사용하는 함수를 작성해 보자.
