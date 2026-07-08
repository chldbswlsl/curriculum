// 과제 4. fetch를 모킹해서 로딩/성공/에러 세 상태 테스트
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import UserList from '../ch09/UserList';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('UserList', () => {
  it('로딩 중에는 로딩 문구가 보인다', () => {
    // 응답이 안 오는 상태를 흉내
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));

    render(<UserList />);
    expect(screen.getByText('로딩 중...')).toBeInTheDocument();
  });

  it('성공하면 사용자 이름이 보인다', async () => {
    vi.stubGlobal('fetch', vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([{ id: 1, name: '김철수' }]),
      }),
    ));

    render(<UserList />);
    // findBy는 나타날 때까지 기다려 준다
    expect(await screen.findByText('김철수')).toBeInTheDocument();
  });

  it('서버 에러면 에러 메시지가 보인다', async () => {
    vi.stubGlobal('fetch', vi.fn(() =>
      Promise.resolve({ ok: false, status: 500 }),
    ));

    render(<UserList />);
    expect(await screen.findByRole('alert')).toHaveTextContent('요청 실패: 500');
  });
});
