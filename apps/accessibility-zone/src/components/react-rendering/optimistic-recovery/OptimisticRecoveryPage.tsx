import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { FocusSection } from './sections/FocusSection';
import { ModelSection } from './sections/ModelSection';
import { PageHeader } from './sections/PageHeader';
import { PolicySection } from './sections/PolicySection';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    '회차 ID · 요청 세대 · 확정값 · 표시 중인 값 · 초안 · 오류를 따로 둡니다. 확정값은 응답만이, 초안은 사용자만이 바꾸고, 표시 중인 값은 그 둘에서 계산합니다.',
    '같은 회차의 가장 최근 유효한 요청 하나가 화면을 가집니다. 새 요청 · 취소 · 재설정으로 무효가 된 요청의 응답은 성공이든 실패든 화면을 바꾸지 않습니다.',
    '기다리던 요청이 실패하면 표시를 확정값으로 되돌리고, 초안과 입력에 연결된 오류와 재시도를 남깁니다. 잘못된 값과 같은 값의 중복 제출은 요청을 보내지 않습니다.',
    '응답 때문에 초점을 옮기지 않습니다. 누른 컨트롤이 사라질 때만 옮기고, 알리는 것은 확정 · 중복 · 취소의 한 문장과 오류뿐입니다.',
    '화면의 정책과 useOptimistic은 서버의 중복 방지 · 버전 충돌 · 다시 조회를 대신하지 못합니다. 취소는 서버 저장의 철회를 보장하지 않고, 보조기술의 결과는 직접 확인하기 전까지 미확인입니다.',
  ],
  en: [
    'Keep session ID, request generation, confirmed value, displayed value, draft, and error apart. Only responses change the confirmed value, only the user changes the draft, and the displayed value is computed from the two.',
    'The single most recent valid request for the same session owns the screen. A response to a request invalidated by a new request, cancel, or reset does not change the screen, success or failure.',
    'When the awaited request fails, put the display back to the confirmed value and keep the draft, the error connected to the field, and retry. An invalid value and a duplicate submit of the same value send no request.',
    'Do not move focus because of a response. Move it only when the pressed control disappears, and announce only the one sentence for confirm, duplicate, and cancel, plus the error.',
    'The screen’s policy and useOptimistic do not replace server-side duplicate prevention, version conflicts, or refetching. Cancel does not guarantee undoing the server save, and assistive technology results are not checked until you check them yourself.',
  ],
};

const references: DocReference[] = [
  SOURCES.useOptimistic,
  SOURCES.statusMessages,
  SOURCES.focusOrder,
];

export const OptimisticRecoveryPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ModelSection locale={locale} />
      <PolicySection locale={locale} />
      <TaskSection locale={locale} />
      <FocusSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="shadow-dom-boundaries" />
    </DocLayout>
  );
};
