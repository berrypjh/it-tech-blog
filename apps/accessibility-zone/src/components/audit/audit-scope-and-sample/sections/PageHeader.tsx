import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '21장 · 3 / 6',
    title: 'WCAG-EM으로 범위 · 대표 표본 · 완전한 과정 정하기',
    lead: (
      <>
        제보가 들어온 화면 하나를 고치면 감사가 끝날까요? 끝나지 않습니다. 같은 컴포넌트를 쓰는 다른
        화면과, 그 화면이 속한 과정이 남아 있습니다. 이 페이지는 WCAG-EM 2.0의 다섯 단계로{' '}
        <strong className="text-text-default">무엇을 어디까지 볼지</strong>를 정하고, 가상의 행사
        서비스 30개 뷰에서 표본을 고릅니다. 판정은 다음 페이지의 일입니다.
      </>
    ),
    readingTime: '읽는 시간 약 17분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '방법론과 기준, 인증을 구분하기',
      '범위와 접근성 지원 기준선 적기',
      '구조화 표본 · 무작위 표본 · 완전한 과정 고르기',
      '재검토 조건과 표본 수의 한계 알기',
    ],
  },
  en: {
    eyebrow: 'Chapter 21 · 3 of 6',
    title: 'Setting scope, representative sample, and complete processes with WCAG-EM',
    lead: (
      <>
        If you fix the one screen the report came from, is the audit over? It is not. Other screens
        that use the same component, and the process that screen belongs to, remain. This page uses
        the five steps of WCAG-EM 2.0 to decide{' '}
        <strong className="text-text-default">what to look at and how far</strong>, and selects a
        sample from 30 views of a fictional event service. Judgment is the job of the next page.
      </>
    ),
    readingTime: 'About 17 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Telling methodology, criteria, and certification apart',
      'Writing the scope and accessibility support baseline',
      'Selecting a structured sample, a random sample, and complete processes',
      'Knowing the re-examination conditions and the limits of sample size',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
