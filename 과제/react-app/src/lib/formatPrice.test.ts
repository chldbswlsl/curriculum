// 과제 1. 순수 함수 단위 테스트 (정상 / 경계값 / 예외)
import { describe, it, expect } from 'vitest';
import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it('천 단위 콤마를 붙인다', () => {
    expect(formatPrice(1000000)).toBe('1,000,000원');
  });

  it('0을 처리한다', () => {
    expect(formatPrice(0)).toBe('0원');
  });

  it('음수도 처리한다', () => {
    expect(formatPrice(-5000)).toBe('-5,000원');
  });

  it('NaN이면 에러를 던진다', () => {
    expect(() => formatPrice(NaN)).toThrow();
  });
});
