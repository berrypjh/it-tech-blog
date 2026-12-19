'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';

/**
 * 이 예제만 쓰는 생성 콘텐츠 규칙. 글자를 스타일시트에 직접 적은 것이 예제의 내용이라 한곳에 그대로 둔다.
 * 상태 글자는 ::after, 장식 기호는 ::before로 넣는다.
 */
const STYLE = `
.s17-closed-ko::after { content: ' 접수 마감'; font-weight: 700; }
.s17-closed-en::after { content: ' Registration closed'; font-weight: 700; }
.s17-decor::before { content: '◆ '; }
`;

const content = {
  ko: {
    practice: '실습',
    instructions:
      '장식 기호를 켜고 끄며 두 판에서 무엇이 달라지는지 보세요. 한 판은 “접수 마감”을 스타일시트의 생성 콘텐츠로, 다른 판은 문서의 글자로 넣었습니다. 가상의 행사입니다.',
    decor: '장식 기호 표시',
    generated: '생성 콘텐츠 판',
    text: '문서 텍스트 판',
    subject: 'S17 참가 신청',
    closed: '접수 마감',
    closedClass: 's17-closed-ko',
    body: '이 예시의 상태를 글로 적으면: S17 참가 신청은 접수 마감입니다.',
    observed: '페이지가 읽은 DOM과 계산된 스타일',
    generatedText: '생성 콘텐츠 판의 textContent',
    generatedAfter: '생성 콘텐츠 판의 ::after content',
    generatedBefore: '생성 콘텐츠 판의 ::before content',
    textText: '문서 텍스트 판의 textContent',
    textAfter: '문서 텍스트 판의 ::after content',
    note: 'textContent와 계산된 content는 DOM과 스타일의 값입니다. 최종 접근 가능한 이름이나 화면 낭독기의 발화가 아닙니다.',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Turn the decorative mark on and off and see what changes in the two versions. One puts “Registration closed” in the stylesheet as generated content; the other puts it in the document as text. The event is fictional.',
    decor: 'Show the decorative mark',
    generated: 'Generated-content version',
    text: 'Document-text version',
    subject: 'S17 registration',
    closed: 'Registration closed',
    closedClass: 's17-closed-en',
    body: 'The state of this example in words: S17 registration is closed.',
    observed: 'DOM and computed style read by the page',
    generatedText: 'textContent of the generated-content version',
    generatedAfter: '::after content of the generated-content version',
    generatedBefore: '::before content of the generated-content version',
    textText: 'textContent of the document-text version',
    textAfter: '::after content of the document-text version',
    note: 'textContent and the computed content are values of the DOM and the styles. They are not the final accessible name or what a screen reader says.',
  },
};

type Reading = {
  generatedText: string;
  after: string;
  before: string;
  textText: string;
  textAfter: string;
};

const cardClass = 'flex min-w-0 flex-col gap-xs rounded-sm border border-stroke-light p-md';

/** 17.4 실습 1. 필수 상태를 생성 콘텐츠로 넣은 판과 문서 글자로 쓴 판을 나란히 두고, 장식 기호만 켜고 끈다. */
export const StatusBadgeDemo = () => {
  const c = useLang(content);
  const id = useId();
  const generated = useRef<HTMLParagraphElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const [decor, setDecor] = useState(false);
  const [reading, setReading] = useState<Reading | null>(null);

  useEffect(() => {
    const g = generated.current;
    const t = text.current;
    if (!g || !t) return;
    setReading({
      generatedText: g.textContent ?? '',
      after: getComputedStyle(g, '::after').content,
      before: getComputedStyle(g, '::before').content,
      textText: t.textContent ?? '',
      textAfter: getComputedStyle(t, '::after').content,
    });
  }, [decor, c]);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <style>{STYLE}</style>
      <div className="flex flex-col gap-md text-xsm">
        <div className="flex min-h-[2.75rem] items-center gap-sm">
          <input
            id={`${id}-decor`}
            type="checkbox"
            className="h-5 w-5 shrink-0"
            checked={decor}
            onChange={(event) => setDecor(event.target.checked)}
          />
          <label htmlFor={`${id}-decor`}>{c.decor}</label>
        </div>
        <div className="grid gap-md sm:grid-cols-2">
          <div className={cardClass}>
            <h3 className="font-semiBold text-text-default">{c.generated}</h3>
            <p ref={generated} className={cx(c.closedClass, decor && 's17-decor')}>
              {c.subject}
            </p>
          </div>
          <div className={cardClass}>
            <h3 className="font-semiBold text-text-default">{c.text}</h3>
            <p ref={text} className={cx(decor && 's17-decor')}>
              {c.subject} <strong>{c.closed}</strong>
            </p>
          </div>
        </div>
        <p>{c.body}</p>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.generatedText, reading?.generatedText ?? ''],
          [c.generatedAfter, reading?.after ?? ''],
          [c.generatedBefore, reading?.before ?? ''],
          [c.textText, reading?.textText ?? ''],
          [c.textAfter, reading?.textAfter ?? ''],
        ]}
      >
        <p className="mt-sm text-text-light">{c.note}</p>
      </ObservedPanel>
    </PracticeFrame>
  );
};
