// 과제 2. interface 정의 / 과제 3. 문자열 유니온

interface User {
  id: number;
  name: string;
  email?: string; // 있어도 되고 없어도 됨
  readonly createdAt: Date; // 재할당 불가
}

function greet(user: User): string {
  return `안녕하세요, ${user.name}님`;
}

const kim: User = { id: 1, name: 'Kim', createdAt: new Date() };
console.log(greet(kim));

// console.log(kim.age);        // 에러: User에 age가 없음 (오타도 이렇게 잡힘)
// kim.createdAt = new Date();  // 에러: readonly

// 과제 3. 로딩 상태를 문자열 유니온으로
type Status = 'idle' | 'loading' | 'success' | 'error';

function render(status: Status): string {
  if (status === 'loading') return '불러오는 중...';
  if (status === 'error') return '에러 발생';
  if (status === 'success') return '완료';
  return '대기 중';
}

console.log(render('loading'));
console.log(render('success'));

// render('loadng'); // 에러: 오타가 컴파일 시점에 잡힌다!

export {};
