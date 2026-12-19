import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { CompareSection } from './sections/CompareSection';
import { DutySection } from './sections/DutySection';
import { PageHeader } from './sections/PageHeader';
import { SourcesSection } from './sections/SourcesSection';
import { getToc } from './toc';

const points = {
  ko: [
    '같은 글을 직접 방문과 Link 전환으로 열어 주소 · 제목 · 초점 · 다음 Tab · 본문 영역의 스크롤 · window.scrollY · 모바일 메뉴를 같은 표에 기록합니다.',
    '근거를 Next.js 문서의 설명, 설치된 버전의 구현, 직접 관찰, 제품의 보완으로 나눠 적습니다. 문서와 구현이 다르면 설치된 태그의 소스를 기준으로 삼고 버전을 함께 적습니다.',
    '설치된 v16.1.7의 안내는 제목이나 첫 h1이 이전과 달라졌을 때만 나옵니다. 그래서 글마다 고유한 제목을 주고, 제목이 그대로인 변경은 상태 메시지로 알립니다.',
    '기본 스크롤과 안내는 초점 복원을 보장하지 않습니다. 전역에서 focus와 scrollTo를 강제하지 않고, 필요한 흐름만 그 화면에서 고칩니다.',
    '소스를 읽은 것은 관찰이 아닙니다. 보조기술에서 실제로 읽히는지와 엔진별 초점 · 스크롤은 확인하기 전까지 미확인으로 남깁니다.',
  ],
  en: [
    'Open the same page by direct visit and by Link transition, and record address, title, focus, next Tab, main-region scroll, window.scrollY, and the mobile menu in one table.',
    'Write evidence apart as Next.js docs, installed implementation, your observation, and product additions. Where docs and implementation differ, go by the source at the installed tag and note the version.',
    'The installed v16.1.7 announces only when the title or first h1 differs from before. So give each page a unique title, and tell changes that keep the title with a status message.',
    'Default scroll and announcement do not guarantee focus restore. Do not force focus and scrollTo globally; fix only the flows that need it, in that screen.',
    'Reading the source is not observing. What assistive technology actually reads, and focus and scroll per engine, stay not checked until you check them.',
  ],
};

const references: DocReference[] = [
  SOURCES.nextAccessibility,
  SOURCES.nextLink,
  SOURCES.nextLinking,
  SOURCES.nextMetadata,
  SOURCES.announcerSource,
  SOURCES.layoutRouterSource,
];

export const RouterDefaultsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <CompareSection locale={locale} />
      <SourcesSection locale={locale} />
      <DutySection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="streaming-states" />
    </DocLayout>
  );
};
