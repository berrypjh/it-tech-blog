import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '17장 · 4 / 4',
    title: 'CSS 생성 콘텐츠 · display: contents 등 표현 변경의 의미 영향 검증하기',
    lead: (
      <>
        HTML은 그대로 두고 스타일만 고쳤는데 전달되는 뜻이 달라질 수 있을까요? 이 페이지는
        스타일시트로 넣은 글자와 display 값의 변화를{' '}
        <strong className="text-text-default">한 번에 하나씩</strong> 바꿔 가며, DOM · 박스 ·
        브라우저의 의미 노출 · 실제 보조기술을 따로 기록합니다. 마지막에는 17장의 네 경계 가운데
        어디서 S17 공지가 사라졌는지 찾습니다.
      </>
    ),
    readingTime: '읽는 시간 약 17분',
    practices: '브라우저 실습 3개',
    learnItems: [
      '필수 상태는 문서의 글자로, 장식은 생성 콘텐츠로 나누기',
      'display: contents와 display: none에서 DOM · 박스 · 의미 노출을 따로 보기',
      '읽은 값과 문서의 지위를 구별해 일괄 채점하지 않기',
      '사라진 경계를 좁혀 우회 · 조치 주체 · 재검사 조건을 제안하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 17 · 4 of 4',
    title:
      'Verifying how CSS generated content, display: contents, and other presentation changes affect meaning',
    lead: (
      <>
        Can the meaning that gets across change when you leave the HTML alone and only edit styles?
        This page changes text inserted by a stylesheet and display values{' '}
        <strong className="text-text-default">one at a time</strong>, recording DOM, boxes, browser
        exposure, and real assistive technology separately. At the end you find which of chapter
        17’s four boundaries made the S17 notice disappear.
      </>
    ),
    readingTime: 'About 17 min read',
    practices: '3 in-browser exercises',
    learnItems: [
      'Putting an essential status in document text and decoration in generated content',
      'Looking at DOM, boxes, and exposure separately under display: contents and display: none',
      'Telling a read value from a document’s status instead of grading everything at once',
      'Narrowing the boundary and proposing a workaround, who acts, and a retest condition',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
