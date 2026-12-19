'use client';

import { useEffect, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { controlClass } from '@/components/widgets/shared/styles';

const content = {
  ko: {
    practice: '실습',
    instructions:
      '버튼을 누른 채 밖으로 끌어 놓아 보고, 그다음 제자리에서 눌렀다 떼어 보세요. 가상의 행사이고 어디에도 저장하지 않습니다.',
    favorite: 'B 기조 강연 즐겨찾기',
    undo: '되돌리기',
    saved: '즐겨찾기에 넣었습니다.',
    removed: '즐겨찾기에서 뺐습니다.',
    undone: '되돌렸습니다.',
    observed: '페이지가 읽은 DOM과 상태',
    downs: '누름 (pointerdown) 횟수',
    clicks: '실행 (click) 횟수',
    cancels: '브라우저가 거둔 포인터 (pointercancel) 횟수',
    pressed: '즐겨찾기 상태 (aria-pressed)',
    size: '즐겨찾기 버튼의 실제 영역',
    unmeasured: '측정 전',
    px: 'CSS px',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Press the button, drag out, and release; then press and release in place. The event is fictional and nothing is saved anywhere.',
    favorite: 'Favorite B Keynote',
    undo: 'Undo',
    saved: 'Added to favorites.',
    removed: 'Removed from favorites.',
    undone: 'Undone.',
    observed: 'DOM and state the page read',
    downs: 'Presses (pointerdown)',
    clicks: 'Activations (click)',
    cancels: 'Pointers the browser took away (pointercancel)',
    pressed: 'Favorite state (aria-pressed)',
    size: 'Actual area of the favorite button',
    unmeasured: 'Not measured yet',
    px: 'CSS px',
  },
};

const targetClass = 'min-h-[2.75rem] aria-disabled:border-dashed aria-disabled:text-text-light';

/**
 * 즐겨찾기 토글. 상태는 버튼의 click에서만 한 번 바뀌고, 누르는 순간(pointerdown)에는 횟수만 센다.
 * 바꾼 직후에는 되돌리기로 직전 상태를 되찾는다.
 */
export const FavoriteDemo = () => {
  const c = useLang(content);
  const [saved, setSaved] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [counts, setCounts] = useState({ downs: 0, clicks: 0, cancels: 0 });
  const [status, setStatus] = useState('');
  const [size, setSize] = useState('');
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const box = button.current?.getBoundingClientRect();
    if (box) setSize(`${Math.round(box.width)} × ${Math.round(box.height)}`);
  }, []);

  const count = (name: keyof typeof counts) =>
    setCounts((previous) => ({ ...previous, [name]: previous[name] + 1 }));

  const toggle = () => {
    count('clicks');
    setSaved(!saved);
    setCanUndo(true);
    setStatus(saved ? c.removed : c.saved);
  };

  const undo = () => {
    if (!canUndo) return;
    setSaved(!saved);
    setCanUndo(false);
    setStatus(c.undone);
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-wrap items-center gap-md">
        <button
          ref={button}
          type="button"
          aria-pressed={saved}
          className={cx(controlClass, targetClass)}
          onPointerDown={() => count('downs')}
          onPointerCancel={() => count('cancels')}
          onClick={toggle}
        >
          {c.favorite}
        </button>
        <button
          type="button"
          aria-disabled={!canUndo || undefined}
          className={cx(controlClass, targetClass)}
          onClick={undo}
        >
          {c.undo}
        </button>
      </div>
      <p role="status" className="min-h-[1.5rem] text-xsm font-semiBold text-text-default">
        {status}
      </p>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.downs, String(counts.downs)],
          [c.clicks, String(counts.clicks)],
          [c.cancels, String(counts.cancels)],
          [c.pressed, String(saved)],
          [c.size, size ? `${size} ${c.px}` : c.unmeasured],
        ]}
      />
    </PracticeFrame>
  );
};
