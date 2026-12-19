import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { DialogSection } from './sections/DialogSection';
import { HostSection } from './sections/HostSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { RecordSection } from './sections/RecordSection';
import { TreeSection } from './sections/TreeSection';
import { getToc } from './toc';

const points = {
  ko: [
    'Portal은 DOM 노드의 자리만 바꿉니다. React 이벤트와 context는 React 트리를 따르고, DOM 포함 관계 · Tab 순서 · id 참조 · 스타일 상속은 문서를 따릅니다.',
    'host는 같은 문서와 설정 범위 안에 하나 두고, 화면에 붙은 뒤에 준비합니다. 그리는 중에 document를 읽거나 비어 있는 ref를 넘기지 않고, 열려 있는 동안 host를 바꾸지 않습니다.',
    'Portal을 썼다고 모달이 되지는 않습니다. 이름 있는 dialog를 문서에 연결된 뒤 showModal로 열고, 앱 전체 inert나 직접 만든 Tab 순환을 더하지 않습니다.',
    '닫는 길은 close 이벤트 하나로 모으고 저장은 거기서 한 번만 합니다. React 부모의 핸들러가 같은 일을 다시 하지 않게 합니다.',
    '닫힌 뒤에는 호출한 버튼으로, 그 버튼이 사라졌으면 이웃 → 추가 버튼으로 갑니다. 브라우저가 이미 되돌렸으면 다시 옮기지 않습니다. 보조기술의 결과는 직접 확인하기 전까지 미확인입니다.',
  ],
  en: [
    'A portal only changes where the DOM node sits. React events and context follow the React tree; DOM containment, Tab order, id references, and style inheritance follow the document.',
    'Keep one host inside the same document and settings scope, and prepare it after the screen is attached. Do not read document while rendering or pass an empty ref, and do not change the host while open.',
    'Using a portal does not make a modal. Open a named dialog with showModal after it is connected to the document, and do not add inert on the whole app or a hand-made Tab loop.',
    'Gather every way of closing into the one close event and save once there. Make sure a React parent’s handler does not repeat the same work.',
    'After closing, go to the opening button, or neighbor → add button when that button is gone. If the browser already returned focus, do not move it again. Assistive technology results are not checked until you check them directly.',
  ],
};

const references: DocReference[] = [
  SOURCES.createPortal,
  SOURCES.dialog,
  SOURCES.hydrateRoot,
  SOURCES.useEffect,
];

export const PortalOverlaysPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <TreeSection locale={locale} />
      <HostSection locale={locale} />
      <DialogSection locale={locale} />
      <PracticeSection locale={locale} />
      <RecordSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="route-transitions" />
    </DocLayout>
  );
};
