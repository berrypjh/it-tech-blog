import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '20장 · 5 / 5',
    title: '디자인 · 콘텐츠 · 개발의 책임과 변경 · 배포 · 소비 서비스 회귀 연결하기',
    lead: (
      <>
        공용 컴포넌트의 검사가 모두 통과하면, 그것을 쓰는 화면도 괜찮을까요? 알 수 없습니다. 같은
        버튼이 설정 화면에서는 충분하고 목록에서는 구분되지 않을 수 있습니다. 이 페이지는 20장의
        계약을 <strong className="text-text-default">두 소비 화면에 적용하고</strong>, 변경 제안
        하나를 책임과 영향, 검사 시점으로 판정합니다. 결과물은 복사해 쓸 수 있는 계약서입니다.
      </>
    ),
    readingTime: '읽는 시간 약 16분',
    learnItems: [
      '제공자 · 소비자와 디자인 · 콘텐츠 · 개발 · QA의 책임 나누기',
      '변경 전 재현에서 복구 기준까지의 순서 적기',
      '변경 제안을 두 화면 · 두 테마 · 두 언어의 영향으로 판정하기',
      '검사별 담당 · 시점 · 미실행을 남기기',
    ],
  },
  en: {
    eyebrow: 'Chapter 20 · 5 of 5',
    title:
      'Connecting design, content, and development responsibilities to change, release, and consumer regression',
    lead: (
      <>
        If every check on a shared component passes, are the screens that use it fine too? You
        cannot tell. The same button can be sufficient on a settings screen and indistinguishable in
        a list. This page{' '}
        <strong className="text-text-default">
          applies the chapter 20 contract to two consumer screens
        </strong>{' '}
        and judges one proposed change by responsibility, impact, and when to check. The result is a
        contract you can copy and use.
      </>
    ),
    readingTime: 'About 16 min read',
    learnItems: [
      'Dividing responsibility among provider, consumer, design, content, development, and QA',
      'Writing the order from reproduction before a change to a recovery criterion',
      'Judging a proposed change by its impact on two screens, two themes, and two languages',
      'Leaving owner, timing, and not-run for each check',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
