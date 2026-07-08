// 12장 과제 1의 대상 함수
export function formatPrice(value: number): string {
  if (Number.isNaN(value)) {
    throw new Error('숫자가 아닙니다');
  }
  return value.toLocaleString('ko-KR') + '원';
}
