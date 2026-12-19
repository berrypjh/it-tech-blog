import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '16장 · 5 / 8',
    title: 'SPA 경로 전환의 제목 · 안내 · 포커스 · 뒤로 가기 설계하기',
    lead: (
      <>
        링크를 눌렀는데 화면만 바뀌고 페이지는 새로 열리지 않습니다. 브라우저가 문서를 새로 읽을 때
        해 주던 일, 곧 제목을 알리고 초점을 문서 처음에 두는 일이 저절로 일어나지 않습니다. 이
        페이지는{' '}
        <strong className="text-text-default">
          이동의 종류마다 제목 · 안내 · 초점 · 스크롤을 먼저 정하고
        </strong>
        , 실제 쿼리 링크와 뒤로 가기로 확인합니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '문서 전체의 변경과 같은 문서 안의 쿼리 · 해시 변경 구분하기',
      '이동마다 제목 · 안내 · 기대 초점 · 스크롤 · 다음 Tab 목적지 정하기',
      '쿼리 필터에서 초점은 그대로 두고 적용 결과를 글로 한 번 알리기',
      '실제 뒤로 · 앞으로 이동에서 쿼리와 위치가 되돌아오는지 기록하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 16 · 5 of 8',
    title: 'Designing title, announcement, focus, and Back for SPA route transitions',
    lead: (
      <>
        You press a link and the screen changes, but no new page is loaded. What the browser did
        when it read a new document, announcing the title and putting focus at the start, no longer
        happens by itself. This page{' '}
        <strong className="text-text-default">
          decides title, announcement, focus, and scroll for each kind of move first
        </strong>
        , then checks with real query links and the Back button.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Telling a change of the whole document from a query or hash change in the same document',
      'Deciding title, announcement, expected focus, scroll, and the next Tab stop for each move',
      'Keeping focus in place on a query filter and telling the applied result once in text',
      'Recording whether query and position come back on real Back and Forward moves',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
