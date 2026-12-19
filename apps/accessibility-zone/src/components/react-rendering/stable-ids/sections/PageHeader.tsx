import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '16장 · 2 / 8',
    title: '안정적인 ID로 라벨 · 설명 · 오류 관계 유지하기',
    lead: (
      <>
        S17 편집기 하나에서는 잘 되던 라벨이, S18 편집기를 나란히 그리자 엉뚱한 입력을 가리킵니다.
        id를 손으로 한 번 적어 둔 컴포넌트를 두 번 그렸기 때문입니다. 이 페이지는{' '}
        <strong className="text-text-default">
          같은 컴포넌트를 몇 번 그려도 라벨 · 안내 · 오류가 제 입력에 붙어 있게
        </strong>{' '}
        만드는 방법을 다룹니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '손으로 적은 id가 반복 렌더에서 겹치는 이유 설명하기',
      'useId를 컴포넌트 맨 위에서 불러 라벨 · 안내 · 오류의 id 만들기',
      'key는 데이터와 인스턴스의 식별자로, useId는 문서 안의 id로 나눠 쓰기',
      '오류가 있을 때만 aria-invalid와 오류 참조를 붙이고 기본 안내는 남기기',
    ],
  },
  en: {
    eyebrow: 'Chapter 16 · 2 of 8',
    title: 'Keeping label, description, and error relationships with stable IDs',
    lead: (
      <>
        A label that worked in one S17 editor points at the wrong field once an S18 editor is
        rendered beside it, because a component with a hand-written id was rendered twice. This page
        covers how to keep{' '}
        <strong className="text-text-default">
          the label, hint, and error attached to their own field however many times the component is
          rendered
        </strong>
        .
      </>
    ),
    readingTime: 'About 13 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Explaining why hand-written ids collide when rendered repeatedly',
      'Calling useId at the top of a component to derive label, hint, and error ids',
      'Using key to identify data and instances, and useId for ids in the document',
      'Attaching aria-invalid and the error reference only while there is an error, keeping the hint',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
