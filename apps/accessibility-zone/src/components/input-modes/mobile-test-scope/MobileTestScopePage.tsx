import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, same, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { NORMATIVE } from '../shared/sources';

import { PageHeader } from './sections/PageHeader';
import { RecordSection } from './sections/RecordSection';
import { ScopeSection } from './sections/ScopeSection';
import { TermsSection } from './sections/TermsSection';
import { getToc } from './toc';

const points = {
  ko: [
    '반응형은 조건에 따라 배치를 바꾸는 설계 특성입니다. 모바일과 서로 배제하지 않고, 창을 좁히는 것은 배치 조건 하나만 바꿉니다.',
    '좁힌 데스크톱 창, 모바일 브라우저, 앱 내 웹뷰, 네이티브 화면은 렌더러 · 실제 입력 · 운영체제와 보조기술이 다릅니다. 한 환경의 결과는 그 환경까지만 말해 줍니다.',
    '기록에는 화면 · 렌더러 · 실제 입력 · 운영체제와 보조기술 · 검증한 것 · 미검증을 함께 적습니다. 창을 줄인 결과로 네이티브 지원을 점수 매기지 않습니다.',
  ],
  en: [
    'Responsive is a design trait that changes layout by conditions. It does not exclude mobile, and narrowing a window changes only one layout condition.',
    'A narrowed desktop window, a mobile browser, an in-app web view, and a native screen differ in renderer, real input, and OS and assistive technology. A result in one environment speaks only for that environment.',
    'A record states the screen, renderer, real input, OS and assistive technology, what was checked, and what was not. Do not score native support from a narrowed window.',
  ],
};

const references: DocReference[] = [
  {
    href: 'https://www.w3.org/TR/2024/REC-WCAG22-20241212/',
    source: same('W3C'),
    title: same('Web Content Accessibility Guidelines (WCAG) 2.2'),
    note: NORMATIVE,
  },
];

export const MobileTestScopePage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <TermsSection locale={locale} />
      <ScopeSection locale={locale} />
      <RecordSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="target-size-and-cancel" />
    </DocLayout>
  );
};
