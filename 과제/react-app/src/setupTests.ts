import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// 테스트마다 렌더링한 DOM을 정리
afterEach(cleanup);
