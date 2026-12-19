import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '19장 · 2 / 6',
    title: 'axe와 Playwright로 페이지와 동적 상태 검사하기',
    lead: (
      <>
        검사 결과의 위반 목록이 비어 있습니다. 통과일까요? 검사할 대상이 없었거나, 판정을 내리지
        못했을 수도 있습니다. 이 페이지는 이 저장소에 설치된 API로{' '}
        <strong className="text-text-default">검사를 주입하고, 결과의 네 배열을 읽고</strong>,
        토글의 상태마다 다시 검사하는 코드를 다룹니다. 이 페이지는 여러분의 브라우저에서 axe를
        돌리지 않으며, 점수나 검사 결과를 만들어 보여 주지 않습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    practices: '브라우저 실습 1개',
    learnItems: [
      'injectAxe와 getAxeResults로 한 규칙을 한 대상에 돌리기',
      '공식 예제의 패키지와 이 저장소의 패키지 구분하기',
      '네 배열의 뜻과 기록에 남길 최소 근거 알기',
      '상태가 바뀐 뒤 다시 검사해야 하는 이유 설명하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 19 · 2 of 6',
    title: 'Checking pages and dynamic states with axe and Playwright',
    lead: (
      <>
        The list of violations in a result is empty. Is that a pass? There may have been nothing to
        check, or no verdict may have been reached. This page covers code that uses the API
        installed in this repository to{' '}
        <strong className="text-text-default">inject a check, read the four result arrays</strong>,
        and check again for each state of a toggle. This page does not run axe in your browser and
        does not make up a score or a check result.
      </>
    ),
    readingTime: 'About 14 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Running one rule on one target with injectAxe and getAxeResults',
      'Telling the package in the official example from the package in this repository',
      'Knowing what the four arrays mean and the minimum evidence to record',
      'Explaining why to check again after the state changes',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
