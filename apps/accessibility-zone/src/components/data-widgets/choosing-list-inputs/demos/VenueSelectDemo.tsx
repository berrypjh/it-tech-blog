'use client';

import { useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';

const content = {
  ko: {
    practice: '실습',
    instructions:
      '키보드로 행사장을 골라 보세요. 화살표, 글자 키, 펼친 목록에서의 Escape가 어떻게 동작하는지 봅니다. 가상의 행사장이고 아무것도 저장하지 않습니다.',
    label: '행사장',
    placeholder: '행사장을 고르세요',
    venues: ['A홀', 'B홀', '세미나실', '야외 무대', '온라인'],
    chosen: (venue: string) => `고른 행사장: ${venue}`,
    notChosen: '아직 고르지 않았습니다.',
    observed: '페이지가 읽은 DOM과 상태',
    name: 'select의 이름 (label의 글자)',
    value: 'select의 value',
    options: 'option의 수',
    custom: '페이지가 추가한 키 처리',
    none: '없음',
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Choose a venue with the keyboard. See how the arrow keys, letter keys, and Escape in the open list behave. The venues are fictional and nothing is stored.',
    label: 'Venue',
    placeholder: 'Choose a venue',
    venues: ['Hall A', 'Hall B', 'Seminar room', 'Outdoor stage', 'Online'],
    chosen: (venue: string) => `Chosen venue: ${venue}`,
    notChosen: 'Nothing chosen yet.',
    observed: 'DOM and state the page read',
    name: 'Name of the select (label text)',
    value: 'value of the select',
    options: 'Number of option elements',
    custom: 'Key handling added by the page',
    none: 'None',
    focus: 'document.activeElement',
  },
};

/** label과 네이티브 select만으로 끝낸 행사장 고르기. 키 처리는 하나도 더하지 않았다. */
export const VenueSelectDemo = () => {
  const c = useLang(content);
  const id = useId();
  const select = useRef<HTMLSelectElement>(null);
  const [active] = useActiveElement();
  const [index, setIndex] = useState('');

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div className="flex flex-col gap-xs text-xsm">
        <label htmlFor={id}>{c.label}</label>
        <select
          id={id}
          ref={select}
          value={index}
          onChange={(event) => setIndex(event.target.value)}
          className="w-full max-w-xs rounded-sm border border-stroke-light bg-background-surface px-md py-sm"
        >
          <option value="">{c.placeholder}</option>
          {c.venues.map((venue, i) => (
            <option key={venue} value={String(i)}>
              {venue}
            </option>
          ))}
        </select>
      </div>
      <p className="text-xsm">{index === '' ? c.notChosen : c.chosen(c.venues[Number(index)])}</p>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.name, select.current?.labels[0]?.textContent ?? c.label],
          [c.value, <code key="v">{index === '' ? '""' : index}</code>],
          [c.options, String(c.venues.length + 1)],
          [c.custom, c.none],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
