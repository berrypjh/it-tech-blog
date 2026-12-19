import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { DutySection } from './sections/DutySection';
import { NamesSection } from './sections/NamesSection';
import { OriginSection } from './sections/OriginSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { getToc } from './toc';

const points = {
  ko: [
    'iframe의 title은 프레임의 목적을, 안쪽 문서의 title과 lang은 그 문서를, 안쪽 조작의 이름은 안쪽 요소를 알립니다. 한 속성이 나머지를 대신하지 않습니다.',
    '프레임 앞뒤로 키보드가 양방향으로 드나들어야 하고, 같은 정보의 대체 경로는 프레임이 실패하기 전부터 본문에 있어야 합니다.',
    '저작 통제와 출처는 다른 축입니다. 우리가 쓴 문서도 sandbox로 불투명 출처가 되면 부모가 읽지 못하고, 우리가 쓴 프레임을 확인한 것은 교차 출처 검증이 아닙니다.',
    '부모의 activeElement는 초점이 프레임 안에 있다는 것까지만 말합니다. load 이벤트는 쓸 수 있다는 증거가 아닙니다.',
    '서드파티라는 이유로 통과시키거나 제외하지 않습니다. 통합자와 공급자의 조치를 나누고, 적합성 진술의 조건은 원문에서 확인합니다.',
  ],
  en: [
    'The iframe’s title tells the frame’s purpose, the inner document’s title and lang tell about that document, and inner control names tell about the inner elements. One attribute does not replace the others.',
    'The keyboard must move in and out of the frame in both directions, and a fallback path for the same information must be in the page before the frame ever fails.',
    'Authoring control and origin are different axes. A document we wrote becomes unreadable to the parent once sandbox makes it opaque-origin, and checking a frame we wrote is not a cross-origin check.',
    'The parent’s activeElement only says that focus is inside the frame. The load event is not evidence that the frame can be used.',
    'Do not pass or exclude something because it is third-party. Split the integrator’s and the supplier’s actions, and check the conditions of a conformance statement in the original text.',
  ],
};

const references: DocReference[] = [
  SOURCES.iframe,
  SOURCES.activeElement,
  SOURCES.h64,
  SOURCES.conformance,
  SOURCES.partial,
];

export const EmbeddedFramesPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <NamesSection locale={locale} />
      <PracticeSection locale={locale} />
      <OriginSection locale={locale} />
      <DutySection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="editor-and-user-content" />
    </DocLayout>
  );
};
