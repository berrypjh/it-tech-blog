import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '13장 · 5 / 5',
    title: '중첩 UI · 열기 요소 삭제 · 비동기 종료에서 복귀 경로 결정하기',
    lead: (
      <>
        창을 닫으면 연 버튼으로 돌아간다는 규칙은, 그 버튼이 남아 있을 때만 성립합니다. 창 안에서 그
        행을 지웠거나, 창이 두 겹이거나, 닫은 뒤에야 저장이 끝났다면 돌아갈 자리를 따로 정해야
        합니다. 이 장의 마지막 페이지는{' '}
        <strong className="text-text-default">닫힌 이유마다 도착지를 정하고</strong>, 초점이 실제로
        그곳에 도착했는지 확인합니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 2개',
    learnItems: [
      '겹친 창을 한 층씩 닫고 층마다 돌아갈 자리 정하기',
      '연 요소가 사라졌을 때 다음 · 이전 · 남는 버튼 순으로 복구하고 도착 확인하기',
      '이전 창의 늦은 완료가 지금 창과 초점을 건드리지 않게 하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 13 · 5 of 5',
    title: 'Deciding the return path for nested UI, a removed opener, and asynchronous closing',
    lead: (
      <>
        The rule that closing a window returns to the button that opened it holds only while that
        button remains. If the row was deleted inside the window, if windows are two deep, or if a
        save finishes only after closing, the place to return to has to be decided separately. This
        last page of the chapter{' '}
        <strong className="text-text-default">
          sets a destination for each reason for closing
        </strong>{' '}
        and checks that focus really arrived there.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '2 in-browser exercises',
    learnItems: [
      'Closing stacked windows one layer at a time and deciding where each returns',
      'Recovering to the next, previous, or remaining button when the opener is gone, and checking arrival',
      'Keeping a late completion from an earlier window away from the current window and focus',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
