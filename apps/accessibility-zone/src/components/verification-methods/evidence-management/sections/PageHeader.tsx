import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '19장 · 6 / 6',
    title: 'ACT 판정 · 미확인 결과 · 오탐 · 예외와 회귀 근거 관리하기',
    lead: (
      <>
        이번 배포에서는 고치지 않기로 한 결함이 있습니다. 검사 결과를 통과로 바꿔도 될까요? 바꾸지
        않습니다. 결과와, 그 결과를 어떻게 다루기로 했는지는 다른 기록입니다. 이 페이지는 ACT 규칙
        하나를 읽고{' '}
        <strong className="text-text-default">다섯 가지 결과와 오탐 주장, 예외, 유예</strong>를
        구분한 뒤, 음소거 버튼의 수정 전후 근거를 같은 조건으로 묶습니다. 사례는 모두 교육용이며 이
        페이지는 점수나 합격 여부를 내지 않습니다.
      </>
    ),
    readingTime: '읽는 시간 약 18분',
    practices: '브라우저 실습 1개',
    learnItems: [
      'ACT 규칙의 적용 대상 · 기대 · 가정 · 매핑 읽기',
      '통과 · 실패 · 해당 없음 · 판단 불가 · 미검사 구분하기',
      '오탐 주장을 재확인하고 예외와 유예를 나눠 적기',
      '수정 전후의 규칙 · 동작 · 수동 근거를 한 묶음으로 쓰기',
    ],
  },
  en: {
    eyebrow: 'Chapter 19 · 6 of 6',
    title:
      'Managing ACT outcomes, unconfirmed results, false positives, exceptions, and regression evidence',
    lead: (
      <>
        There is a defect the team decided not to fix in this release. May the check result be
        changed to passed? No. A result and how you decided to handle it are different records. This
        page reads one ACT rule, tells apart{' '}
        <strong className="text-text-default">
          the five outcomes, false-positive claims, exceptions, and waivers
        </strong>
        , and then bundles the evidence before and after fixing the mute button under the same
        conditions. Every case is for teaching, and this page gives no score and no pass or fail.
      </>
    ),
    readingTime: 'About 18 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Reading the applicability, expectations, assumptions, and mapping of an ACT rule',
      'Telling apart passed, failed, inapplicable, cantTell, and untested',
      'Rechecking a false-positive claim and writing exceptions apart from waivers',
      'Writing rule, behavior, and manual evidence before and after a fix as one bundle',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
