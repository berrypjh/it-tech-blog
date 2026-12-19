import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '16장 · 1 / 8',
    title: 'JSX · props · 합성 컴포넌트에서 최종 DOM 계약 확인하기',
    lead: (
      <>
        잘 동작하던 “S17 저장” 버튼을 재사용 컴포넌트로 옮겼더니, 옆의 보조 버튼이 폼을 제출해
        버립니다. 브라우저와 보조기술은 컴포넌트 이름을 보지 않습니다. 이 페이지는{' '}
        <strong className="text-text-default">문서에 실제로 남은 button</strong>의 type, 이름, 속성,
        폼 소유자로 동작을 확인합니다. React가 처음이어도 버튼 하나로 따라올 수 있습니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    practices: '브라우저 실습 1개',
    learnItems: [
      'JSX와 컴포넌트가 문서에 남기는 실제 노드와 속성 읽기',
      'props 전개 순서와 핸들러 결합이 type · 동작을 바꾸는 자리 찾기',
      'ref · 폼 소유자 · disabled로 버튼의 계약 확인하기',
      '클릭 · Enter · Space 한 번에 정확히 한 동작인지 검증하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 16 · 1 of 8',
    title: 'Checking the final DOM contract in JSX, props, and composed components',
    lead: (
      <>
        You move a working “Save S17” button into a reusable component, and now the helper button
        next to it submits the form. Browsers and assistive technology never see a component name.
        This page checks behavior by the type, name, attributes, and form owner of{' '}
        <strong className="text-text-default">
          the button that actually ends up in the document
        </strong>
        . If React is new to you, one button is enough to follow along.
      </>
    ),
    readingTime: 'About 13 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Reading the real nodes and attributes that JSX and components leave in the document',
      'Finding where spread order and handler combining change type and behavior',
      'Checking a button’s contract by ref, form owner, and disabled',
      'Verifying that one click, Enter, or Space does exactly one thing',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
