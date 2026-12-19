'use client';

import { type FormEvent, useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

type Reading = {
  main: string;
  inner: string;
  visual: string | null;
  portrait: boolean;
};

type Problem = 'empty' | 'range' | null;

const content = {
  ko: {
    practice: '실습',
    instructions:
      '참석 인원을 비운 채 보내 오류를 만들고, 고쳐서 다시 보내세요. 그 사이에 화면을 돌리거나 확대해 값이 남아 있는지 봅니다. 가상의 신청이고 어디에도 보내지 않습니다.',
    form: '참석 신청 (교육 예시)',
    name: '이름',
    party: '참석 인원',
    hint: '1에서 9 사이의 숫자로 적습니다.',
    errors: {
      empty: '참석 인원을 적어 주세요.',
      range: '참석 인원은 1에서 9 사이의 숫자로 적어 주세요.',
    },
    submit: '신청 보내기',
    done: (name: string, party: string) =>
      `접수했습니다: ${name || '이름 없음'}, ${party}명. 실제로 보내지는 않았습니다.`,
    observed: '페이지가 읽은 DOM과 상태',
    main: '스크롤 영역 main의 clientHeight / scrollTop',
    inner: 'window.innerWidth × innerHeight',
    visual: 'visualViewport의 height / scale',
    orientation: '화면 방향 (미디어 쿼리)',
    portrait: '세로',
    landscape: '가로',
    unread: '읽기 전',
    unsupported: '이 브라우저에서 읽을 수 없음. 미확인',
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Send with the party size empty to cause an error, fix it, and send again. In between, rotate or zoom the screen and see whether the values remain. The request is fictional and is sent nowhere.',
    form: 'Attendance request (teaching example)',
    name: 'Name',
    party: 'Party size',
    hint: 'Write a number from 1 to 9.',
    errors: {
      empty: 'Enter the party size.',
      range: 'Write the party size as a number from 1 to 9.',
    },
    submit: 'Send request',
    done: (name: string, party: string) =>
      `Received: ${name || 'no name'}, party of ${party}. Nothing was actually sent.`,
    observed: 'DOM and state the page read',
    main: 'clientHeight / scrollTop of the scroll area main',
    inner: 'window.innerWidth × innerHeight',
    visual: 'height / scale of visualViewport',
    orientation: 'Orientation (media query)',
    portrait: 'Portrait',
    landscape: 'Landscape',
    unread: 'Not read yet',
    unsupported: 'Unreadable in this browser; not checked',
    focus: 'document.activeElement',
  },
};

const fieldClass =
  'w-full rounded-sm border border-stroke-light bg-background-surface px-md py-sm aria-[invalid=true]:border-stroke-error';

const read = (): Reading => {
  const main = document.getElementById('main-content');
  const visual = window.visualViewport;
  return {
    main: main ? `${main.clientHeight} / ${Math.round(main.scrollTop)}` : '',
    inner: `${window.innerWidth} × ${window.innerHeight}`,
    visual: visual ? `${Math.round(visual.height)} / ${visual.scale.toFixed(2)}` : null,
    portrait: window.matchMedia('(orientation: portrait)').matches,
  };
};

/**
 * 좁은 참석 신청 폼. 값 · 오류 · 완료 상태는 화면 크기와 무관한 상태로 두어 회전과 확대 뒤에도 남는다.
 * 초점은 제출해서 오류가 났을 때만 옮기고, 화면 크기가 바뀔 때는 값만 다시 읽는다.
 */
export const NarrowFormDemo = () => {
  const c = useLang(content);
  const id = useId();
  const [name, setName] = useState('');
  const [party, setParty] = useState('');
  const [problem, setProblem] = useState<Problem>(null);
  const [done, setDone] = useState('');
  const [reading, setReading] = useState<Reading | null>(null);
  const [active] = useActiveElement();
  const partyField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const update = () => setReading(read());
    const main = document.getElementById('main-content');
    update();
    window.addEventListener('resize', update);
    window.visualViewport?.addEventListener('resize', update);
    main?.addEventListener('scroll', update);
    return () => {
      window.removeEventListener('resize', update);
      window.visualViewport?.removeEventListener('resize', update);
      main?.removeEventListener('scroll', update);
    };
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = party.trim();
    const next: Problem = value === '' ? 'empty' : /^[1-9]$/.test(value) ? null : 'range';
    setProblem(next);
    setDone(next ? '' : c.done(name.trim(), value));
    if (next) partyField.current?.focus();
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <form
        noValidate
        aria-label={c.form}
        className="flex w-full max-w-[20rem] flex-col gap-md text-xsm"
        onSubmit={submit}
      >
        <label className="flex flex-col gap-xs">
          {c.name}
          <input
            className={fieldClass}
            autoComplete="off"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div className="flex flex-col gap-xs">
          <label htmlFor={`${id}-party`}>{c.party}</label>
          <input
            ref={partyField}
            id={`${id}-party`}
            className={fieldClass}
            inputMode="numeric"
            autoComplete="off"
            aria-required="true"
            aria-invalid={problem ? 'true' : undefined}
            aria-describedby={problem ? `${id}-hint ${id}-error` : `${id}-hint`}
            value={party}
            onChange={(event) => setParty(event.target.value)}
          />
          <p id={`${id}-hint`} className="text-text-light">
            {c.hint}
          </p>
          {problem && (
            <p id={`${id}-error`} className="font-semiBold text-text-error">
              {c.errors[problem]}
            </p>
          )}
        </div>
        <div>
          <button type="submit" className={cx(controlClass, 'min-h-[2.75rem]')}>
            {c.submit}
          </button>
        </div>
        <p role="status" className="min-h-[1.5rem] font-semiBold text-text-default">
          {done}
        </p>
      </form>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.main, reading ? reading.main : c.unread],
          [c.inner, reading ? reading.inner : c.unread],
          [c.visual, reading ? (reading.visual ?? c.unsupported) : c.unread],
          [c.orientation, reading ? (reading.portrait ? c.portrait : c.landscape) : c.unread],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
