// 과제 5. Context로 테마 전역 관리 (props drilling 없이)
import { createContext, useContext, useState, type ReactNode } from 'react';

const ThemeContext = createContext<{
  theme: string;
  toggle: () => void;
} | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState('light');
  const toggle = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 중간 컴포넌트들은 theme을 전달하지 않는다
function Level1() {
  return <Level2 />;
}
function Level2() {
  return <DeepChild />;
}

// 깊은 곳에서 props 없이 바로 꺼내 쓴다
function DeepChild() {
  const ctx = useContext(ThemeContext);
  if (!ctx) return null;

  const dark = ctx.theme === 'dark';
  return (
    <div
      style={{
        background: dark ? '#111827' : '#f9fafb',
        color: dark ? '#e5e7eb' : '#111827',
        padding: 16,
      }}
    >
      <p>현재 테마: {ctx.theme}</p>
      <button onClick={ctx.toggle}>테마 전환</button>
    </div>
  );
}

export default function ThemeDemo() {
  return (
    <section className="demo">
      <h2>Context 테마</h2>
      <ThemeProvider>
        <Level1 />
      </ThemeProvider>
    </section>
  );
}
