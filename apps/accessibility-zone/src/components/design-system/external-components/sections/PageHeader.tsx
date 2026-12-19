import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '20장 · 4 / 5',
    title: 'Headless 라이브러리 · 외부 컴포넌트의 지원 범위 평가하기',
    lead: (
      <>
        외부 컴포넌트의 소개에 “접근성 지원”이라고 적혀 있으면 충분할까요? 충분하지 않습니다. 어떤
        과업을 어떤 조합에서 확인했는지가 없기 때문입니다. 이 페이지는 이 블로그의 설정 팝오버가
        실제로 쓰는 외부 컴포넌트를{' '}
        <strong className="text-text-default">근거의 종류별로 나눠</strong> 평가합니다. 새
        라이브러리를 설치하거나 순위를 매기지 않습니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    learnItems: [
      '동작 도구 · 완성형 UI · 네이티브를 과업 단위로 비교하기',
      '소스 근거 · 문서 약속 · 실측 · 미확인 나누기',
      '소비자가 넘기는 값의 책임 찾기',
      '도입 · 보류 · 교체 조건과 최소 재현 적기',
    ],
  },
  en: {
    eyebrow: 'Chapter 20 · 4 of 5',
    title: 'Evaluating the support scope of headless libraries and external components',
    lead: (
      <>
        If an external component’s introduction says “supports accessibility”, is that enough? It is
        not, because it does not say which task was confirmed in which combination. This page
        evaluates the external components the settings popover of this blog actually uses,{' '}
        <strong className="text-text-default">separated by kind of evidence</strong>. It installs no
        new library and ranks nothing.
      </>
    ),
    readingTime: 'About 13 min read',
    learnItems: [
      'Comparing behavior tools, finished UI, and native per task',
      'Separating source evidence, documented promises, measurement, and unknowns',
      'Finding the responsibility for values the consumer passes',
      'Writing conditions to adopt, hold, or replace, and a minimal reproduction',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
