import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '15장 · 1 / 5',
    title: '반응형 웹 · 모바일 웹 · 네이티브 앱의 검증 범위 구분하기',
    lead: (
      <>
        데스크톱 브라우저의 창을 좁혀 과업을 마쳤다면 무엇을 확인한 걸까요? 좁은 폭의 배치는
        확인했지만 손가락, 가상 키보드, 모바일 화면 낭독기는 한 번도 지나가지 않았습니다. 이
        페이지는 <strong className="text-text-default">확인한 것과 확인하지 않은 것의 경계</strong>
        를 환경별로 나눕니다.
      </>
    ),
    readingTime: '읽는 시간 약 9분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '반응형 · 모바일 웹 · 웹뷰 · 네이티브를 서로 다른 축으로 나누기',
      '같은 과업에서 렌더러 · 실제 입력 · 운영체제와 보조기술 구분하기',
      '확인한 범위와 미검증을 한 줄 기록으로 남기기',
    ],
  },
  en: {
    eyebrow: 'Chapter 15 · 1 of 5',
    title: 'Telling apart what responsive web, mobile web, and native app checks cover',
    lead: (
      <>
        If you finished a task in a narrowed desktop browser window, what did you check? The narrow
        layout, yes, but no finger, virtual keyboard, or mobile screen reader ever took part. This
        page splits{' '}
        <strong className="text-text-default">
          the boundary between what was checked and what was not
        </strong>{' '}
        by environment.
      </>
    ),
    readingTime: 'About 9 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Splitting responsive, mobile web, web view, and native into different axes',
      'Telling the renderer, real input, and OS and assistive technology apart for one task',
      'Recording what was checked and what was not in one line',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
