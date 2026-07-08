# 09. React Hooks와 상태관리

## 함수 컴포넌트에 기억을 불어넣다

8장에서 컴포넌트는 "JSX를 반환하는 함수"라고 했다. 그런데 함수에는 문제가 하나 있다. 함수는
호출이 끝나면 안의 모든 것이 사라진다. 그렇다면 사용자가 입력한 값, 카운터의 숫자처럼 "다시
렌더링돼도 기억해야 하는 값"은 어떻게 다룰까?

원래 React에서 이런 상태(state)를 가지려면 클래스 컴포넌트를 써야 했다. 하지만 클래스는
무겁고, `this` 때문에 헷갈리고, 로직 재사용이 어려웠다. 그래서 React 16.8에서 **Hook**이
등장했다. Hook은 함수 컴포넌트가 상태와 생명주기 같은 React 기능에 "고리를 걸 수 있게(hook
into)" 해 주는 함수들이다. 덕분에 이제 거의 모든 React 코드가 함수 컴포넌트와 Hook으로
작성된다.

이름이 `use`로 시작하는 게 Hook이다. `useState`, `useEffect`, `useRef`, `useMemo`… 이 장은
그중 실무에서 매일 쓰는 핵심을 다룬다.

---

## useState: 기억하는 값과 그 값을 바꾸는 함수

`useState`는 가장 기본이 되는 Hook이다. "다시 렌더링돼도 유지되는 값"과 "그 값을 바꾸는
함수"를 한 쌍으로 돌려준다.

```jsx
function Counter() {
  const [count, setCount] = useState(0); // 초기값 0
  //     ^현재 값  ^바꾸는 함수

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}번 클릭됨
    </button>
  );
}
```

핵심 동작은 이렇다. `setCount`로 값을 바꾸면, React는 그 컴포넌트를 **다시 렌더링**한다. 즉
함수가 처음부터 다시 실행되는데, 이번엔 `useState`가 바뀐 값을 돌려준다. 그래서 화면이
갱신된다. 8장의 `UI = f(state)`가 여기서 실제로 작동하는 것이다. 상태가 바뀌면 화면이 다시
그려진다.

> 그래서 절대 `count = count + 1`처럼 변수를 직접 바꾸면 안 된다. 그렇게 하면 React는
> 변경을 모르고, 화면도 안 바뀐다. **상태 변경은 반드시 setter 함수로** 해야 한다.

### 객체와 배열 상태는 불변성을 지켜라

3장에서 배운 불변성이 여기서 결정적으로 중요해진다. React는 "값이 바뀌었는가"를 객체의 주소
비교로 판단하기 때문에, 기존 객체를 직접 고치면 주소가 그대로라 변경을 못 알아챈다.

```jsx
// 나쁜 예: 기존 객체/배열을 직접 변형한다 → 화면이 안 바뀐다
user.name = 'Kim';
setUser(user);
todos.push(newTodo);
setTodos(todos);

// 좋은 예: 새 객체/배열을 만든다
setUser({ ...user, name: 'Kim' });
setTodos([...todos, newTodo]);
setTodos(todos.filter(t => t.id !== id)); // 삭제도 새 배열로
```

### 이전 값에 의존할 때는 함수형 업데이트

연속으로 상태를 바꾸거나 이전 값을 기반으로 계산할 때는, 값 대신 함수를 넘기는 게 안전하다.

```jsx
setCount(prev => prev + 1); // 항상 최신 값을 기반으로 한다
```

`setCount(count + 1)`을 한 핸들러에서 세 번 부르면 1만 증가한다. 세 번 다 같은 `count`를
참조하기 때문이다(클로저!). `setCount(prev => prev + 1)`로 쓰면 3 증가한다. 이것이 3장에서
배운 클로저가 React에서 드러나는 대표적 장면이다.

---

## useEffect: 렌더링 "바깥" 세상과 동기화하기

컴포넌트는 순수하게 화면만 그리는 게 이상적이지만, 실제로는 바깥 세상과 엮여야 한다. 서버에서
데이터를 받고, 타이머를 걸고, 이벤트를 구독하는 일 말이다. 이런 **부수 효과(side effect)** 를
다루는 게 `useEffect`다.

```jsx
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetchUser(userId).then(data => {
      if (!ignore) setUser(data); // 정리: 이미 떠난 요청의 결과는 버린다
    });
    return () => { ignore = true; }; // 클린업 함수
  }, [userId]); // 의존성 배열: userId가 바뀔 때만 다시 실행

  return user ? <p>{user.name}</p> : <p>로딩 중...</p>;
}
```

`useEffect`에서 가장 중요한 건 두 번째 인자인 **의존성 배열**이다. 이게 "언제 이 효과를 다시
실행할지"를 정한다.

- `[userId]` — `userId`가 바뀔 때마다 실행.
- `[]` — 처음 마운트될 때 한 번만 실행.
- 생략 — 매 렌더링마다 실행 (거의 위험. 무한 루프의 원인).

그리고 `return`으로 돌려주는 함수가 **클린업**이다. 다음 효과가 실행되기 전이나 컴포넌트가
사라질 때 호출된다. 타이머 해제, 이벤트 구독 해제, 떠난 요청 무시처럼 "뒷정리"를 한다.
클린업을 빼먹으면 메모리 누수나 "사라진 컴포넌트에 상태 업데이트" 경고가 난다.

> 주의: `useEffect`를 남용하지 말자. 초보자는 모든 걸 effect로 처리하려 하는데, "다른 상태로
> 계산할 수 있는 값"은 effect가 아니라 그냥 렌더링 중에 계산하면 된다. effect는 어디까지나
> "React 바깥(네트워크, 타이머, DOM API)과 동기화"할 때 쓰는 도구다.

---

## 파생 상태는 state가 아니다

주니어가 자주 만드는 안티패턴이 있다. 다른 상태로 계산할 수 있는 값을 또 다른 state로 만드는
것이다.

```jsx
// 나쁜 예: fullName을 별도 state로 두고 effect로 동기화한다
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [fullName, setFullName] = useState(''); // 불필요!
useEffect(() => setFullName(firstName + lastName), [firstName, lastName]);

// 좋은 예: 그냥 렌더링 중에 계산한다
const fullName = firstName + ' ' + lastName;
```

`firstName`과 `lastName`이 있으면 `fullName`은 매 렌더링마다 계산하면 그만이다. 별도 state로
두면 동기화 코드가 늘고 버그 가능성만 커진다. 계산 비용이 정말 클 때만 `useMemo`로 캐싱한다.

---

## 상태를 어디에 둘 것인가: 끌어올리기와 전역 상태

상태 관리의 핵심 질문은 "이 상태를 어느 컴포넌트가 가질 것인가"다. 원칙은 **그 상태를 필요로
하는 컴포넌트들의 가장 가까운 공통 부모에 둔다**는 것이다. 두 자식이 같은 상태를 공유해야 하면,
상태를 부모로 끌어올리고(lifting state up) props로 내려 준다.

그런데 앱이 커지면 문제가 생긴다. 로그인 사용자 정보, 테마 같은 건 앱 전체 곳곳에서 필요한데,
이걸 props로 내리려면 중간 컴포넌트들을 거쳐 줄줄이 전달해야 한다. 정작 그 컴포넌트들은 그
값을 쓰지도 않는데 말이다. 이걸 **props drilling(프롭 드릴링)** 이라 한다.

이때 등장하는 게 전역 상태다. 단계별로 선택지가 있다.

- **Context API** — React 내장. 테마, 로그인 정보처럼 자주 안 바뀌는 전역 값에 적합하다.
  자주 바뀌는 값에 쓰면 불필요한 리렌더링이 많아질 수 있다.
- **Zustand, Jotai** — 가볍고 단순한 외부 상태 라이브러리. 요즘 실무에서 인기.
- **Redux (Toolkit)** — 크고 복잡한 앱, 엄격한 데이터 흐름이 필요할 때. 보일러플레이트가 많아
  작은 앱엔 과하다.

> 중요한 분별: 위 도구들은 모두 **클라이언트 상태**(UI 상태, 폼 입력 등)를 위한 것이다.
> 서버에서 받아오는 데이터는 사실 상태 관리 라이브러리가 아니라 **서버 상태 도구**(React
> Query 등)로 다루는 게 맞다. 이 구분은 다음 10장에서 자세히 다룬다. 초보자가 모든 걸 전역
> 상태에 욱여넣다 복잡해지는 경우가 많은데, "이건 서버 데이터인가 UI 상태인가"를 먼저 묻자.

---

## Hook의 규칙

Hook에는 어기면 안 되는 두 가지 규칙이 있다. 첫째, **최상위에서만 호출한다.** 조건문, 반복문,
중첩 함수 안에서 Hook을 부르면 안 된다. React가 Hook을 호출 순서로 식별하기 때문에, 순서가
들쭉날쭉하면 상태가 엉킨다. 둘째, **React 함수 안에서만 호출한다.** 컴포넌트나 커스텀 Hook
안에서만 쓴다.

```jsx
// 나쁜 예
if (isLoggedIn) {
  const [name, setName] = useState(''); // 조건부 Hook 호출 금지
}

// 좋은 예: Hook은 위에서, 조건은 그 안에서
const [name, setName] = useState('');
if (isLoggedIn) { /* ... */ }
```

---

## 흔한 실수

- 상태를 setter 없이 직접 바꾼다 — 화면이 안 갱신된다. 항상 setter로.
- 객체/배열 상태를 직접 변형한다 — 주소가 안 바뀌어 React가 못 알아챈다. 새 객체를 만든다.
- `useEffect` 의존성 배열을 빼먹거나 잘못 넣는다 — 무한 루프나 stale 값 버그가 난다.
- 다른 상태로 계산 가능한 값을 또 state로 둔다 — 렌더링 중 계산으로 충분하다.
- 서버 데이터를 `useState` + `useEffect`로 직접 관리한다 — 로딩·에러·캐싱을 다 손으로 짜게
  된다. 서버 상태 도구를 쓰자(10장).

---

## 실습 과제

1. `useState`로 카운터를 만들되, `setCount(count+1)`을 한 핸들러에서 세 번 부른 버전과
   `setCount(prev => prev+1)`로 세 번 부른 버전의 결과 차이를 직접 확인해 보자.
2. 입력창 두 개(`firstName`, `lastName`)와 그 둘을 합친 `fullName`을 만들되, `fullName`을
   별도 state로 두지 말고 렌더링 중 계산으로 처리해 보자.
3. `useEffect`로 API에서 사용자 목록을 받아 렌더링하고, 클린업으로 "이미 떠난 요청 무시"를
   구현해 보자.
4. 형제 컴포넌트 둘이 공유하는 상태를 부모로 끌어올려 props로 내려 보자.
5. 테마(라이트/다크)를 Context API로 전역 관리하고, 깊은 곳의 컴포넌트에서 props 없이 꺼내
   써 보자.
