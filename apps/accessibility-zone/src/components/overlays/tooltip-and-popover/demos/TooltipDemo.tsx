'use client';

import { useEffect, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';

import { Tooltip } from '../Tooltip';

const content = {
  ko: {
    practice: '실습',
    instructions:
      'Tab으로 버튼에 가서 tooltip을 열고 Escape로 닫은 뒤, 마우스로도 올려 내용 위까지 옮겨 보세요. 가상의 행사이고 버튼은 횟수만 셉니다.',
    label: '입장권 받기',
    text: '행사 시작 30분 전부터 입장합니다.',
    inline: '입장 안내: 행사 시작 30분 전부터 입장합니다. (tooltip과 같은 글)',
    after: '다음 메모',
    observed: '페이지가 읽은 DOM과 상태',
    role: '설명으로 이은 요소의 역할',
    description: '설명으로 이은 글',
    hidden: 'tooltip의 hidden',
    dismissed: 'Escape로 닫은 상태',
    inside: 'tooltip 안의 링크 · 버튼',
    pressed: '버튼을 누른 횟수',
    count: (n: number) => `${n}개`,
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Tab to the button to open the tooltip and close it with Escape, then hover with a mouse and move onto the content. The event is fictional and the button only counts presses.',
    label: 'Get entry pass',
    text: 'Entry opens 30 minutes before the event.',
    inline: 'Entry: opens 30 minutes before the event. (same text as the tooltip)',
    after: 'Next note',
    observed: 'DOM and state the page read',
    role: 'Role of the element connected as the description',
    description: 'Text connected as the description',
    hidden: 'hidden on the tooltip',
    dismissed: 'Dismissed with Escape',
    inside: 'Links and buttons inside the tooltip',
    pressed: 'Button presses',
    count: (n: number) => `${n}`,
    focus: 'document.activeElement',
  },
};

/** 설명용 tooltip 하나와, 트리거의 설명 관계 · 열림 상태를 밖에서 다시 읽은 관찰 값. 같은 글을 본문에도 둔다. */
export const TooltipDemo = () => {
  const c = useLang(content);
  const box = useRef<HTMLDivElement>(null);
  const [active] = useActiveElement();
  const [pressed, setPressed] = useState(0);
  const [read, setRead] = useState({
    role: '',
    description: '',
    hidden: '',
    dismissed: '',
    inside: 0,
  });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => {
      const trigger = el.querySelector('button');
      const tip = document.getElementById(trigger?.getAttribute('aria-describedby') ?? '');
      setRead({
        role: tip?.getAttribute('role') ?? '',
        description: tip?.textContent ?? '',
        hidden: String(tip?.hidden ?? ''),
        dismissed: trigger?.dataset.dismissed ?? '',
        inside: tip?.querySelectorAll('a, button').length ?? 0,
      });
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(el, { subtree: true, childList: true, attributes: true, characterData: true });
    return () => observer.disconnect();
  }, []);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div ref={box} className="pb-4xl">
        <Tooltip label={c.label} text={c.text} onPress={() => setPressed(pressed + 1)} />
      </div>
      <p className="text-xsm">{c.inline}</p>
      <label className="flex flex-col gap-xs text-xsm">
        {c.after}
        <input className="w-full rounded-sm border border-stroke-light bg-background-surface px-md py-sm" />
      </label>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.role, <code key="r">{read.role}</code>],
          [c.description, read.description],
          [c.hidden, <code key="h">{read.hidden}</code>],
          [c.dismissed, <code key="d">{read.dismissed}</code>],
          [c.inside, c.count(read.inside)],
          [c.pressed, String(pressed)],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
