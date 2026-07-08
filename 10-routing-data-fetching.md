# 10. 라우팅과 서버 상태(데이터 패칭)

## 페이지가 없는데 어떻게 페이지를 옮기나

전통적인 웹은 링크를 누르면 브라우저가 서버에 새 HTML을 요청하고, 화면 전체를 새로 그렸다.
페이지마다 별도의 HTML 파일이 있는 셈이다. 그런데 React로 만든 앱은 보통 **SPA(Single Page
Application)**, 즉 HTML이 사실상 한 장뿐이다. 그렇다면 "홈 → 상세 → 설정"처럼 페이지를
옮기는 건 어떻게 구현할까?

답은 "진짜로 페이지를 옮기지 않는다"이다. 서버에서 새 HTML을 받는 대신, URL만 바꾸고
자바스크립트가 화면의 내용물을 갈아끼운다. 사용자에게는 페이지가 바뀐 것처럼 보이지만,
실제로는 같은 페이지 안에서 컴포넌트만 교체되는 것이다. 이걸 가능하게 하는 게 **클라이언트
사이드 라우팅**이고, React에서는 보통 **React Router**가 그 역할을 한다.

그리고 페이지를 옮기면 거의 항상 따라오는 일이 있다. 서버에서 데이터를 받아오는 것이다. 이
**서버 상태**를 다루는 법이 이 장의 후반부이자, 실무에서 가장 자주 마주치는 주제다.

---

## 클라이언트 사이드 라우팅의 원리

라우팅의 핵심은 "지금 URL이 무엇이냐에 따라 어떤 컴포넌트를 보여 줄지"를 매핑하는 것이다.

```jsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">홈</Link>
        <Link to="/products/42">상품 42</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="*" element={<NotFound />} /> {/* 못 찾으면 404 */}
      </Routes>
    </BrowserRouter>
  );
}
```

여기서 두 가지를 짚자. 첫째, 페이지 이동은 `<a>`가 아니라 `<Link>`로 한다. `<a>`를 쓰면
브라우저가 진짜로 새 요청을 보내 페이지 전체가 새로고침되어 SPA의 장점이 사라진다. `<Link>`는
새로고침 없이 URL만 바꾸고 컴포넌트를 교체한다.

둘째, `path="/products/:id"`의 `:id`는 **동적 세그먼트**다. `/products/42`든 `/products/99`든
하나의 라우트가 처리하고, 컴포넌트 안에서 `useParams`로 그 값을 꺼낸다.

```jsx
function ProductDetail() {
  const { id } = useParams();              // URL의 :id 값
  const navigate = useNavigate();          // 코드로 이동할 때
  // ... id로 데이터를 받아 화면을 그린다
  return <button onClick={() => navigate('/')}>홈으로</button>;
}
```

URL은 그 자체로 **상태**라는 점을 기억하자. "지금 어떤 상품을 보고 있는지"를 URL에 담으면,
사용자가 그 링크를 북마크하거나 공유했을 때 같은 화면이 열린다. 검색 필터, 페이지 번호 같은
것도 URL 쿼리스트링에 담는 게 좋은 이유다.

---

## 서버 상태는 클라이언트 상태와 근본적으로 다르다

9장에서 잠깐 예고했듯, 데이터에는 두 종류가 있다. 입력값·모달 열림 여부 같은 **클라이언트
상태**와, 서버 데이터베이스에 진짜로 존재하는 것을 받아온 **서버 상태**다. 많은 주니어가 이
둘을 똑같이 `useState`로 다루다 수렁에 빠진다.

서버 상태는 클라이언트 상태와 성질이 완전히 다르다.

- 내 것이 아니라 **서버가 진실의 원천**이다. 다른 사용자가 바꿀 수도 있어 내 화면의 데이터는
  언제든 낡을(stale) 수 있다.
- 받아오는 데 **시간이 걸리고 실패할 수 있다.** 그래서 항상 로딩·에러·성공 세 상태를 다뤄야 한다.
- 여러 화면이 **같은 데이터를 공유**한다. 한 곳에서 갱신하면 다른 곳도 맞춰져야 한다.

이걸 `useEffect` + `useState`로 직접 짜면 어떻게 되는지 보자.

```jsx
function Todos() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    fetch('/api/todos')
      .then(res => { if (!res.ok) throw new Error(); return res.json(); })
      .then(setData)
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);
  // 캐싱은? 재요청은? 다른 컴포넌트와 공유는? 포커스 시 갱신은? ... 전부 직접 짜야 한다
}
```

코드가 벌써 길다. 그런데 이건 시작일 뿐이다. 캐싱, 중복 요청 제거, 백그라운드 갱신, 화면
재진입 시 최신화, 같은 데이터를 쓰는 컴포넌트 간 동기화 — 이걸 다 손으로 짜면 매 화면마다
같은 보일러플레이트를 반복하게 된다.

---

## React Query: 서버 상태를 위한 도구

그래서 등장한 게 서버 상태 전용 라이브러리, 대표적으로 **TanStack Query(React Query)** 다.
위의 모든 고민을 라이브러리가 대신 해 준다.

```jsx
import { useQuery } from '@tanstack/react-query';

function Todos() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['todos'],                // 이 데이터의 고유 식별자(캐시 키)
    queryFn: () => fetch('/api/todos').then(res => res.json()),
  });

  if (isLoading) return <Spinner />;
  if (error) return <p>에러가 발생했습니다</p>;
  return <ul>{data.map(t => <li key={t.id}>{t.text}</li>)}</ul>;
}
```

위의 장황한 코드가 이렇게 줄었다. 그리고 코드가 짧아진 것보다 중요한 건, 공짜로 따라오는
기능들이다.

- **캐싱**: 같은 `queryKey`의 데이터는 캐시에서 즉시 보여 주고, 뒤에서 조용히 갱신한다.
- **중복 제거**: 여러 컴포넌트가 같은 데이터를 요청해도 실제 네트워크 요청은 한 번이다.
- **자동 갱신**: 탭에 다시 포커스하거나 네트워크가 복구되면 알아서 최신 데이터를 받는다.
- **로딩·에러 상태**: 직접 만들 필요 없이 제공된다.

> 핵심 교훈: **서버 상태와 클라이언트 상태를 섞지 마라.** 서버에서 온 데이터는 React Query
> 같은 도구에 맡기고, Zustand·Context 같은 클라이언트 상태 도구에는 UI 상태만 둔다. 이
> 구분만 명확히 해도 상태 관리의 복잡도가 절반으로 준다.

---

## 데이터를 바꾸기: 뮤테이션과 낙관적 업데이트

조회(GET)뿐 아니라 생성·수정·삭제(POST/PUT/DELETE)도 다뤄야 한다. React Query에서는 이걸
`useMutation`으로 한다. 그리고 데이터를 바꾼 뒤에는 관련된 조회 데이터를 무효화(invalidate)해
다시 받아오게 한다.

```jsx
const queryClient = useQueryClient();
const addTodo = useMutation({
  mutationFn: (text) => fetch('/api/todos', { method: 'POST', body: JSON.stringify({ text }) }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] }); // 목록을 최신화
  },
});

addTodo.mutate('새 할 일');
```

여기서 한 단계 더 나아간 게 **낙관적 업데이트(optimistic update)** 다. 서버 응답을 기다리지
않고 "성공할 것"이라 가정해 화면을 먼저 바꾸고, 만약 실패하면 되돌린다. 좋아요 버튼처럼 즉각
반응해야 하는 UI에서 체감 속도를 크게 높인다.

---

## 코드 스플리팅과 라우트

라우팅은 성능과도 만난다. 앱의 모든 페이지 코드를 처음에 한꺼번에 내려받으면 첫 로딩이 느리다.
그래서 라우트 단위로 코드를 쪼개, 해당 페이지에 들어갈 때 그 코드만 받아오게 한다. 이게
**코드 스플리팅**이고, React에서는 `lazy`와 `Suspense`로 한다(자세한 성능 이야기는 13장).

```jsx
const Settings = lazy(() => import('./Settings')); // 필요할 때 받아온다

<Suspense fallback={<Spinner />}>
  <Route path="/settings" element={<Settings />} />
</Suspense>
```

---

## 흔한 실수

- 페이지 이동을 `<a href>`로 한다 — 전체 새로고침이 일어나 SPA의 장점이 사라진다. `<Link>`를 쓴다.
- 서버 데이터를 `useState`+`useEffect`로 직접 관리한다 — 로딩·에러·캐싱·동기화를 다 손으로
  짜게 된다. 서버 상태 도구를 쓴다.
- 서버 상태를 전역 클라이언트 상태(Redux 등)에 욱여넣는다 — 캐싱·갱신을 직접 구현하느라 고생한다.
- 검색·필터 상태를 컴포넌트 state로만 둔다 — 새로고침하면 사라지고 공유도 안 된다. URL에 담는다.
- 데이터 변경 후 화면을 직접 수정한다 — 관련 쿼리를 무효화해 서버 기준으로 다시 받는 게 안전하다.

---

## 실습 과제

1. React Router로 홈·목록·상세(`/items/:id`) 세 페이지를 만들고, `<Link>`로 이동하며 새로고침이
   일어나지 않는지 확인해 보자.
2. 상세 페이지에서 `useParams`로 id를 꺼내 그 id의 데이터를 받아 그려 보자. URL을 직접 쳐서
   들어가도 동작하는지 확인한다.
3. 같은 API 호출을 (1) `useEffect`+`useState`로, (2) React Query로 각각 구현하고 코드 길이와
   기능 차이를 비교해 보자.
4. 두 개의 다른 컴포넌트에서 같은 `queryKey`로 데이터를 요청하고, Network 탭에서 실제 요청이
   한 번만 나가는지 확인해 보자.
5. 검색어를 URL 쿼리스트링(`?q=...`)에 담아, 검색 결과 페이지를 새로고침하거나 공유해도 같은
   결과가 나오게 만들어 보자.
