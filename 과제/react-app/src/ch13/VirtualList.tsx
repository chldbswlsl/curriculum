// 과제 4. 리스트 가상화 - react-window 사용
// 10,000개를 다 그리는 버전과 비교. Elements 탭에서 div 개수 차이를 볼 수 있다
import { useState } from 'react';
import { FixedSizeList } from 'react-window';

const items = Array.from({ length: 10000 }, (_, i) => `항목 ${i + 1}`);

export default function VirtualList() {
  const [useVirtual, setUseVirtual] = useState(true);

  return (
    <section className="demo">
      <h2>리스트 가상화 (10,000개)</h2>
      <label>
        <input
          type="checkbox"
          checked={useVirtual}
          onChange={e => setUseVirtual(e.target.checked)}
        />
        가상화 켜기
      </label>

      {useVirtual ? (
        // 화면에 보이는 항목만 렌더링한다
        <FixedSizeList height={300} width="100%" itemCount={items.length} itemSize={32}>
          {({ index, style }) => <div style={style}>{items[index]}</div>}
        </FixedSizeList>
      ) : (
        // 전부 렌더링 - 눈에 띄게 느려진다
        <div style={{ height: 300, overflow: 'auto' }}>
          {items.map((item, i) => (
            <div key={i} style={{ height: 32 }}>{item}</div>
          ))}
        </div>
      )}
    </section>
  );
}
