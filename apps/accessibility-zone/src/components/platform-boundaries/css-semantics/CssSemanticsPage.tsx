import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { DisplaySection } from './sections/DisplaySection';
import { EvidenceSection } from './sections/EvidenceSection';
import { GeneratedSection } from './sections/GeneratedSection';
import { PageHeader } from './sections/PageHeader';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    '과업의 답이 되는 상태는 문서의 글자로 쓰고, 생성 콘텐츠에는 없어져도 뜻이 같은 장식만 둡니다. 생성 콘텐츠를 일괄 실패로도, 언제나 읽히는 것으로도 채점하지 않습니다.',
    'display: contents는 요소 자신의 박스만 없애고 DOM과 자손의 박스는 남깁니다. 표준의 의도는 의미에 영향이 없다는 것이지만 구현은 다를 수 있어 대상 브라우저에서 확인합니다.',
    'DOM · 박스 · 브라우저가 노출하는 의미 · 실제 보조기술을 따로 기록합니다. textContent와 계산된 스타일은 이름이나 발화가 아닙니다.',
    '변수는 한 번에 하나만 바꾸고, 근거 문서의 지위(권고 · 초안 · 설명 · 폐기)를 구별해 인용합니다.',
    '과업이 실패하면 어느 경계에서 사라졌는지 좁히고, 관찰과 가설 · 우회 · 조치 주체 · 재검사 조건 · 배제할 다른 원인을 적습니다.',
  ],
  en: [
    'Write the status that answers the task as document text, and keep only decoration that changes nothing when removed in generated content. Do not grade generated content as a blanket failure or as always read.',
    'display: contents removes only the element’s own box and keeps the DOM and descendants’ boxes. The standard’s intent is no effect on semantics, but implementations can differ, so check in target browsers.',
    'Record DOM, boxes, the meaning the browser exposes, and real assistive technology separately. textContent and computed styles are not a name or speech.',
    'Change one variable at a time, and cite source documents by their status: Recommendation, draft, explanation, obsolete.',
    'When a task fails, narrow down the boundary where it disappeared, and write observation and hypothesis, workaround, who acts, retest condition, and another cause to rule out.',
  ],
};

const references: DocReference[] = [
  SOURCES.cssDisplay,
  SOURCES.mdnDisplay,
  SOURCES.f87,
  SOURCES.accname11,
  SOURCES.accname12,
];

export const CssSemanticsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <GeneratedSection locale={locale} />
      <DisplaySection locale={locale} />
      <EvidenceSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="support-matrix" />
    </DocLayout>
  );
};
