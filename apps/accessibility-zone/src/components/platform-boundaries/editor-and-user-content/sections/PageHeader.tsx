import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '17장 · 3 / 4',
    title: '콘텐츠 편집기와 사용자 생성 콘텐츠의 접근성 보존하기',
    lead: (
      <>
        개발자가 쓴 화면은 접근 가능해도, 운영자나 사용자가 편집기로 올린 글에서 제목과 대체
        텍스트가 빠질 수 있습니다. 여기서 경계는{' '}
        <strong className="text-text-default">글을 쓰는 단계와 발행된 결과 사이</strong>에 있습니다.
        이 페이지는 작은 구조화 편집기로 편집 · 미리보기 · 발행 · 다시 편집을 거치며 무엇이 남는지
        확인합니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '작성 도구 자체의 접근성과, 접근 가능한 결과물을 돕는 기능을 나누기',
      '이미지의 쓰임에 따라 대체 텍스트를 적거나 빈 alt를 의도해서 두기',
      '초안과 발행 스냅숏을 구분하고 왕복 뒤에도 구조가 남는지 확인하기',
      '붙여넣기 · 정제 · 내보내기에서 사라지는 정보를 고정 사례로 진단하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 17 · 3 of 4',
    title: 'Preserving accessibility in content editors and user-generated content',
    lead: (
      <>
        A screen written by developers may be accessible while a post uploaded through an editor by
        staff or users loses its headings and text alternatives. Here the boundary sits{' '}
        <strong className="text-text-default">
          between the authoring step and the published result
        </strong>
        . This page uses a small structured editor to go through edit, preview, publish, and edit
        again, and checks what survives.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Separating the accessibility of the authoring tool itself from features that support accessible output',
      'Writing a text alternative or deliberately leaving an empty alt, depending on how the image is used',
      'Telling the draft from the published snapshot and checking that structure survives the round trip',
      'Diagnosing information lost in paste, sanitizing, and export with fixed cases',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
