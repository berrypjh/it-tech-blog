import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '16장 · 6 / 8',
    title: 'Next.js 라우터의 기본 동작과 애플리케이션의 책임 검증하기',
    lead: (
      <>
        “Next.js가 알아서 해 준다”는 말은 어디까지 맞을까요? 라우터는 바뀐 제목을 알리고 새 글이
        보이게 스크롤하지만, 초점을 어디에 둘지까지 정해 주지는 않습니다. 이 페이지는{' '}
        <strong className="text-text-default">같은 글을 두 가지 방법으로 열어 값을 기록하고</strong>
        , 문서의 설명과 설치된 버전의 구현과 직접 본 결과를 따로 적습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    learnItems: [
      '직접 방문과 Link 전환에서 주소 · 제목 · 초점 · 스크롤 기록하기',
      'Next.js 문서 · 설치된 구현 · 직접 관찰 · 제품의 보완을 나눠 적기',
      '고유한 제목처럼 라우터의 기본 동작이 기대는 조건 채우기',
      '전역에서 초점과 스크롤을 강제하지 않고 필요한 곳만 고치기',
    ],
  },
  en: {
    eyebrow: 'Chapter 16 · 6 of 8',
    title: 'Verifying the Next.js router’s defaults and the application’s responsibilities',
    lead: (
      <>
        How far is “Next.js takes care of it” true? The router announces a changed title and scrolls
        so the new page is visible, but it does not decide where focus should be. This page{' '}
        <strong className="text-text-default">
          opens the same page in two ways and records the values
        </strong>
        , writing down the docs, the installed version’s implementation, and what you saw
        separately.
      </>
    ),
    readingTime: 'About 14 min read',
    learnItems: [
      'Recording address, title, focus, and scroll on a direct visit and a Link transition',
      'Writing Next.js docs, installed implementation, observation, and product additions apart',
      'Meeting the conditions the router’s defaults rely on, such as unique titles',
      'Fixing only where needed instead of forcing focus and scroll globally',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
