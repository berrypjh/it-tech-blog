import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { ApiSection } from './sections/ApiSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { StatesSection } from './sections/StatesSection';
import { getToc } from './toc';

const points = {
  ko: [
    '보이는 label을 필수로 받으면 이름 없는 버튼이 타입 단계에서 줄어듭니다. 빈 문자열과 번역 누락은 타입이 막지 못합니다.',
    '제어형 하나(pressed와 onPressedChange)로 충분하면 다른 방식을 섞지 않습니다. 밖에서 넘긴 속성이 이름 · 역할 · 이벤트를 덮지 않게 합니다.',
    'disabled는 초점에서 빠지고, aria-disabled는 초점에 남지만 누름을 직접 막아야 합니다. 고른 정책을 문서에 적습니다.',
    '예시 정책에서 확정 상태는 저장이 성공할 때만 바뀝니다. 대기 · 오류 · 확정의 보이는 설명을 구분합니다.',
    '한 항목의 실패가 다른 항목의 이름 · 설명 · 상태 · 초점을 바꾸지 않습니다. 상태는 순서가 아니라 id를 따라갑니다.',
  ],
  en: [
    'Requiring a visible label reduces nameless buttons at the type level. Types cannot stop an empty string or a missing translation.',
    'If one controlled form (pressed and onPressedChange) is enough, do not mix in another. Do not let attributes passed from outside override name, role, or events.',
    'disabled leaves the focus order, and aria-disabled stays in it but you must block the press yourself. Write the chosen policy in the documentation.',
    'In the example policy the confirmed state changes only when saving succeeds. Keep the visible descriptions for waiting, error, and confirmed apart.',
    'A failure in one item does not change the name, description, state, or focus of another. State follows the id, not the order.',
  ],
};

const references: DocReference[] = [
  SOURCES.aria12,
  SOURCES.htmlAria,
  SOURCES.apgButton,
  SOURCES.labelInName,
];

export const ComponentApiDefaultsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ApiSection locale={locale} />
      <StatesSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="external-components" />
    </DocLayout>
  );
};
