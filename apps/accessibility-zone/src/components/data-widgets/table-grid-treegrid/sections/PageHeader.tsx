import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '14장 · 4 / 8',
    title: 'Table · Grid · Treegrid를 사용자 작업에 맞게 선택하기',
    lead: (
      <>
        행과 열로 놓인 자료라고 모두 같은 구조를 쓰지 않습니다. 읽기만 하는 표에 grid를 붙이면
        스크린 리더 사용자는 표를 읽는 익숙한 방법을 잃고, 작성자는 모든 키를 직접 구현해야 합니다.
        이 페이지는 같은 <strong className="text-text-default">행사 회차</strong> 자료를 세 가지
        작업으로 나누어 구조를 고릅니다.
      </>
    ),
    readingTime: '읽는 시간 약 10분',
    learnItems: [
      '읽기 · 셀 작업 · 계층 탐색으로 작업을 나누어 구조 고르기',
      '정렬 버튼이 있는 표를 네이티브 table로 유지하기',
      '단일 계층의 tree와 여러 열을 가진 treegrid 구분하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 14 · 4 of 8',
    title: 'Choosing table, grid, or treegrid to fit the user’s task',
    lead: (
      <>
        Not all data laid out in rows and columns uses the same structure. Putting grid on a table
        that is only read takes away the familiar way screen reader users read tables, and makes the
        author implement every key. This page splits the same{' '}
        <strong className="text-text-default">event session</strong> data into three tasks and
        chooses a structure for each.
      </>
    ),
    readingTime: 'About 10 min read',
    learnItems: [
      'Choosing a structure by splitting the task into reading, cell work, and hierarchy navigation',
      'Keeping a table with sort buttons as a native table',
      'Telling apart a tree for a single hierarchy and a treegrid with several columns',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
