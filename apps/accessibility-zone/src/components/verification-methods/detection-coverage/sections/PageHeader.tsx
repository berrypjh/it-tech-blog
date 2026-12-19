import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '19장 · 1 / 6',
    title: 'Lint · DOM 검사 · 브라우저 검사 · 사용자 평가의 탐지 범위',
    lead: (
      <>
        “음소거가 켜지지 않는다”는 제보가 들어왔습니다. 자동 검사는 모두 통과한 상태입니다. 어느
        검사가 틀린 걸까요? 틀린 검사는 없을 수 있습니다. 검사마다{' '}
        <strong className="text-text-default">묻는 질문이 다르기</strong> 때문입니다. 이 페이지는
        여섯 가지 방법이 무엇을 찾고 무엇을 놓치는지 한 표로 견주고, 두 가지 결함을 어느 도구가
        놓칠지 예상해 봅니다. 예제의 S17은 가상의 회차입니다.
      </>
    ),
    readingTime: '읽는 시간 약 12분',
    learnItems: [
      '여섯 가지 검사 방법의 질문과 놓치는 범위 견주기',
      'DOM을 읽는지와 실제 브라우저인지를 따로 보기',
      '설치된 규칙과 실제로 적용된 규칙 구분하기',
      '이름 없는 버튼과 바뀌지 않는 버튼을 어느 도구가 놓치는지 예상하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 19 · 1 of 6',
    title: 'What lint, DOM checks, browser checks, and user evaluation can detect',
    lead: (
      <>
        A report comes in: “mute does not turn on.” Every automated check has passed. Which check is
        wrong? Possibly none, because each check{' '}
        <strong className="text-text-default">asks a different question</strong>. This page compares
        what six methods find and miss in one table, then predicts which tool misses two defects.
        S17 in the examples is a fictional session.
      </>
    ),
    readingTime: 'About 12 min read',
    learnItems: [
      'Comparing the question and the missed range of six methods',
      'Looking separately at reading the DOM and running in a real browser',
      'Telling installed rules from the rules actually applied',
      'Predicting which tool misses a button with no name and a button that does not change',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
