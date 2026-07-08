// 과제 5. 통합 테스트: 입력하고 제출하면 목록에 추가된다
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import TodoForm from './TodoForm';

describe('TodoForm', () => {
  it('입력하고 제출하면 목록에 추가되고 입력창이 비워진다', async () => {
    render(<TodoForm />);

    const input = screen.getByLabelText('할 일');
    await userEvent.type(input, '12장 복습하기');
    await userEvent.click(screen.getByRole('button', { name: '추가' }));

    expect(screen.getByText('12장 복습하기')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  it('빈 입력은 추가되지 않는다', async () => {
    render(<TodoForm />);

    await userEvent.click(screen.getByRole('button', { name: '추가' }));

    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });
});
