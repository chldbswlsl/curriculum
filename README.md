# 프론트엔드 주니어 학습 커리큘럼

실무에 바로 쓰는 프론트엔드 기초를 15장으로 정리한 자료입니다.
예제는 **바닐라 JavaScript**와 **React**를 함께 다루며, 각 장은 다음 구조를 따릅니다.

> 개념 → 실무 예제 → 흔한 실수 → 실습 과제

## 학습 순서

### 1부. 웹의 기초
- [01. HTML 시맨틱 마크업 & 접근성](./01-html-semantic-a11y.md)
- [02. CSS 핵심: 레이아웃과 반응형](./02-css-core.md)
- [03. JavaScript 기초: 타입·스코프·클로저](./03-javascript-basics.md)
- [04. JavaScript 비동기: 이벤트 루프와 Promise](./04-javascript-async.md)

### 2부. 브라우저와 네트워크
- [05. 브라우저 렌더링과 DOM 조작](./05-browser-dom.md)
- [06. HTTP·네트워크·스토리지](./06-http-network.md)
- [07. TypeScript 실무](./07-typescript.md)

### 3부. React와 상태관리
- [08. React 컴포넌트 기초](./08-react-basics.md)
- [09. React Hooks와 상태관리](./09-react-hooks-state.md)
- [10. 라우팅과 서버 상태(데이터 패칭)](./10-routing-data-fetching.md)

### 4부. 실무 역량
- [11. 빌드 도구와 모듈 시스템](./11-build-tools-modules.md)
- [12. 테스트](./12-testing.md)
- [13. 성능 최적화](./13-performance.md)
- [14. Git과 협업 워크플로우](./14-git-collaboration.md)
- [15. 클린 코드와 디버깅](./15-clean-code-debugging.md)

## 함께 보는 예제 프로젝트

개념을 다 읽었다면, 실제로 동작하는 **상품/재고 관리 관리자 화면**(풀스택)을 만들어 보며
10단계로 손에 익히세요.

- [0에서 끝까지 만들기](../docs/FROM_SCRATCH.md) — `npm create vite`부터 빌드까지 전 과정(명령어 포함)
- [작업 순서](../docs/BUILD_ORDER.md) — 백지에서 어디서부터 무엇을 먼저 만드나
- [예제 프로젝트 가이드 (10단계)](../docs/PROJECT_GUIDE.md) — 코드의 어느 부분이 어떤 개념인지
- [실습 과제](../docs/EXERCISES.md) — 워밍업 → 종합 과제("표준 용어 관리" 직접 만들기)
- [코드 리뷰 체크리스트](../docs/CODE_REVIEW_CHECKLIST.md)
- 코드: [`../client`](../client) (React) · [`../server`](../server) (Express API)

## 학습 가이드
- **1~7장**은 프레임워크와 무관한 기반 지식입니다. React를 쓰든 Vue를 쓰든 평생 쓰입니다. 절대 건너뛰지 마세요.
- **8~10장**은 React 기준이지만, 컴포넌트·상태·데이터 패칭 개념은 모든 프레임워크에 통용됩니다.
- **11~15장**은 "코드를 짜는 것"과 "실무를 하는 것"의 차이를 만드는 부분입니다.
- 각 장 끝의 **실습 과제**를 직접 손으로 쳐서 풀어보세요. 읽기만 하면 남지 않습니다.

## 권장 환경
- Node.js LTS, 패키지 매니저(pnpm 권장), VS Code
- 브라우저는 Chrome(개발자 도구 기준)
