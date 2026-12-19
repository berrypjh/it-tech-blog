import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '18장 · 6 / 6',
    title: '음성 문장 차이와 의미 · 상태 · 과업 실패를 구분해 기록하기',
    lead: (
      <>
        두 조합에서 같은 버튼을 읽는 말의 순서가 다릅니다. 이것은 결함일까요? 이름과 역할, 상태가
        모두 전해지고 과업이 끝났다면 표현의 차이입니다. 이 페이지는 두 조건의 기록을{' '}
        <strong className="text-text-default">실행 근거 · 과업 결과 · 차이의 세 축</strong>으로 나눠
        적고, 직접 본 것과 제보, 교육 사례, 실행하지 않은 것을 섞지 않은 결함 보고서를 씁니다.
        사례는 모두 가상이며 실제 제품의 결과나 실제 발화가 아닙니다.
      </>
    ),
    readingTime: '읽는 시간 약 17분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '실행 근거 · 과업 결과 · 차이를 서로 다른 축으로 적기',
      '표현 차이와 필수 정보 누락, 조작 문제 구분하기',
      '제보와 미실행을 지우지 않고 그대로 남기기',
      '두 조건의 증거를 나란히 적어 결함 보고서 쓰기',
    ],
  },
  en: {
    eyebrow: 'Chapter 18 · 6 of 6',
    title: 'Recording speech wording differences apart from meaning, state, and task failures',
    lead: (
      <>
        Two combinations read the same button with the words in a different order. Is that a defect?
        If the name, role, and state all come through and the task finishes, it is a difference in
        wording. This page writes the records of two conditions on{' '}
        <strong className="text-text-default">
          three axes: the basis, the task outcome, and the difference
        </strong>
        , and writes a defect report that does not mix what was seen directly with reports, teaching
        cases, and what was not run. Every case is fictional, not a real product result or real
        speech.
      </>
    ),
    readingTime: 'About 17 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Writing the basis, the task outcome, and the difference on separate axes',
      'Telling a wording difference from missing required information and an operation problem',
      'Keeping reports and not-run entries as they are instead of erasing them',
      'Writing a defect report with the evidence of two conditions side by side',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
