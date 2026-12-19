import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '16장 · 8 / 8',
    title: '비동기 폼 · 낙관적 갱신 · 경쟁 상태 · 실패 복구 구현하기',
    lead: (
      <>
        저장을 누르자마자 화면이 바뀌면 빠르게 느껴집니다. 하지만 그 저장이 나중에 실패하거나, 먼저
        보낸 요청의 응답이 늦게 도착하면 화면은 무엇을 보여 줘야 할까요? 이 페이지는{' '}
        <strong className="text-text-default">
          확정된 값과 화면에 보이는 값과 적던 값을 따로 두고
        </strong>
        , 응답 순서를 직접 정해 가며 뒤늦은 실패에도 값과 입력과 초점이 남는지 확인합니다.
      </>
    ),
    readingTime: '읽는 시간 약 17분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '회차 ID · 요청 세대 · 확정값 · 표시 중인 값 · 초안 · 오류를 따로 두기',
      '같은 회차의 가장 최근 유효한 요청만 화면을 바꾸게 하기',
      '실패하면 확정값으로 되돌리되 초안과 재시도 길을 남기기',
      '응답이 와도 초점을 빼앗지 않고, 누른 컨트롤이 사라질 때만 옮기기',
    ],
  },
  en: {
    eyebrow: 'Chapter 16 · 8 of 8',
    title: 'Building async forms, optimistic updates, race handling, and failure recovery',
    lead: (
      <>
        A screen that changes the moment you press save feels fast. But if that save fails later, or
        the response to an earlier request arrives late, what should the screen show? This page{' '}
        <strong className="text-text-default">
          keeps the confirmed value, the value on screen, and what you were typing apart
        </strong>
        , and has you set the response order yourself to check that value, input, and focus stay
        through a late failure.
      </>
    ),
    readingTime: 'About 17 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Keeping session ID, request generation, confirmed value, displayed value, draft, and error apart',
      'Letting only the latest valid request for the same session change the screen',
      'Going back to the confirmed value on failure while keeping the draft and a way to retry',
      'Not taking focus when a response arrives, and moving it only when the pressed control disappears',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
