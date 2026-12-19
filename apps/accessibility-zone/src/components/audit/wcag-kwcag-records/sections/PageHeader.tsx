import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '21장 · 4 / 6',
    title: 'WCAG와 KWCAG의 판정 · 예외 · 미확인을 각각 기록하기',
    lead: (
      <>
        WCAG에서 미충족이면 KWCAG에서도 미충족이라고 적어도 될까요? 안 됩니다. 두 문서는 항목과
        조건이 다르고, 필요한 증거도 다릅니다. 이 페이지는 관찰 하나를{' '}
        <strong className="text-text-default">문서마다 한 행씩</strong> 기록하고, 증거가 하나씩
        더해질 때 판정이 어떻게 달라지는지 봅니다. 값은 모두 교육용으로 정한 가상의 값입니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    learnItems: [
      '판정어 네 가지와 기록 행의 열 정하기',
      '미실행 · 예외 · 유예를 구분하기',
      '같은 대비값을 두 문서에 따로 대조하기',
      'EVT-17의 이름을 기준별로 기록하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 21 · 4 of 6',
    title: 'Recording verdicts, exceptions, and unknowns separately for WCAG and KWCAG',
    lead: (
      <>
        If something is not met under WCAG, may you write not met under KWCAG too? No. The two
        documents differ in items and conditions, and in the evidence they need. This page records
        one observation <strong className="text-text-default">as one row per document</strong> and
        looks at how the verdict changes as evidence is added one piece at a time. All values are
        fictional, set for teaching.
      </>
    ),
    readingTime: 'About 15 min read',
    learnItems: [
      'Setting four verdict words and the columns of a record row',
      'Telling not run, exception, and deferral apart',
      'Checking the same contrast value against two documents separately',
      'Recording the names of EVT-17 per criterion',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
