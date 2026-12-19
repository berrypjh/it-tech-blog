import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { KindsSection } from './sections/KindsSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { ScopeSection } from './sections/ScopeSection';
import { StylesSection } from './sections/StylesSection';
import { getToc } from './toc';

const points = {
  ko: [
    'Shadow root는 host에 붙은 별도의 트리입니다. for · aria-describedby 같은 id 참조는 같은 트리 안에서만 닿으므로 이름 · 설명 · 입력을 한 트리 안에 둡니다.',
    'ID 참조 속성, 요소 참조 API, ElementInternals는 닿는 범위와 지원 범위가 다릅니다. 하나로 묶어 판정하지 않습니다.',
    '초점이 shadow 트리 안에 있으면 document.activeElement는 host를, host.shadowRoot.activeElement는 안쪽 요소를 돌려줍니다. 두 값을 함께 읽습니다.',
    'host에 역할이나 탭 정지를 겹쳐 두지 않습니다. 안쪽의 네이티브 입력이 그 일을 합니다.',
    '문서의 선택자 규칙은 경계를 넘지 않습니다. 포커스 표시 · 글자 · 대비 · 모션은 경계마다 따로 확인하고, open이라는 사실과 보조기술의 결과는 구별해 적습니다.',
  ],
  en: [
    'A shadow root is a separate tree attached to a host. Id references such as for and aria-describedby reach only within the same tree, so keep name, description, and input in one tree.',
    'ID reference attributes, element reference APIs, and ElementInternals differ in reach and in support. Do not judge them as one.',
    'When focus is inside a shadow tree, document.activeElement returns the host and host.shadowRoot.activeElement returns the inner element. Read both.',
    'Do not stack a role or a tab stop on the host. The native input inside does that job.',
    'Document selector rules do not cross the boundary. Check focus indicator, text, contrast, and motion at each boundary, and record the fact of being open apart from assistive technology results.',
  ],
};

const references: DocReference[] = [
  SOURCES.shadowTrees,
  SOURCES.activeElement,
  SOURCES.customElements,
  SOURCES.reflected,
  SOURCES.accname12,
];

export const ShadowDomBoundariesPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ScopeSection locale={locale} />
      <KindsSection locale={locale} />
      <PracticeSection locale={locale} />
      <StylesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="embedded-frames" />
    </DocLayout>
  );
};
