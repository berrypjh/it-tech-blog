import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '20장 · 3 / 5',
    title: '접근 가능한 기본값과 잘못된 조합을 줄이는 컴포넌트 API',
    lead: (
      <>
        TypeScript 검사를 통과한 버튼에는 이름이 있을까요? 타입은 label이 문자열인지만 봅니다. 빈
        문자열인지, 번역이 빠졌는지는 보지 않습니다. 이 페이지는 19장의 음소거 토글을{' '}
        <strong className="text-text-default">단일 설정과 회차 목록 두 문맥</strong>에 두고, API
        모양과 저장 대기 · 실패 · 재시도의 상태 계약을 정한 뒤 직접 재현합니다. 예제는 이 존 안의
        작은 컴포넌트이며 공개 라이브러리가 아닙니다.
      </>
    ),
    readingTime: '읽는 시간 약 17분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '필수 label과 제어형 prop으로 잘못된 조합 줄이기',
      '타입이 막는 것과 실행 중에 확인할 것 구분하기',
      'disabled와 aria-disabled의 차이와 정책 정하기',
      '한 항목의 대기 · 실패가 다른 항목을 건드리지 않는지 재현하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 20 · 3 of 5',
    title: 'Component APIs with accessible defaults that reduce wrong combinations',
    lead: (
      <>
        Does a button that passed the TypeScript check have a name? Types only see that label is a
        string. They do not see whether it is empty or whether a translation is missing. This page
        places the mute toggle from chapter 19 in{' '}
        <strong className="text-text-default">
          two contexts, a single setting and a session list
        </strong>
        , defines the API shape and a state contract for waiting, failure, and retry, and then
        reproduces them. The example is a small component inside this zone, not a public library.
      </>
    ),
    readingTime: 'About 17 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Reducing wrong combinations with a required label and controlled props',
      'Telling what types block from what to confirm at run time',
      'Knowing how disabled and aria-disabled differ and choosing a policy',
      'Reproducing that waiting or failure in one item does not touch another',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
