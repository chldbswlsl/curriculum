// 과제 2. 사용자가 쓰는 방식대로 테스트하기
// getByRole로 찾고 userEvent로 클릭한다 (내부 구현은 안 본다)
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import SimpleCounter from './SimpleCounter';

describe('SimpleCounter', () => {
  it('버튼을 누르면 카운트가 올라간다', async () => {
    render(<SimpleCounter />);

    const button = screen.getByRole('button', { name: '증가' });
    expect(screen.getByText('0')).toBeInTheDocument();

    await userEvent.click(button);
    await userEvent.click(button);

    expect(screen.getByText('2')).toBeInTheDocument();
  });
});
