import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { FlowSection } from './sections/FlowSection';
import { OwnersSection } from './sections/OwnersSection';
import { PageHeader } from './sections/PageHeader';
import { TaskSection } from './sections/TaskSection';
import { getToc } from './toc';

const points = {
  ko: [
    '계약서는 과업과 문맥, props와 금지 조합, 상태와 초점, 토큰과 번역, 마크업, 책임, 지원 범위, 검사와 시점을 담습니다.',
    '공용 컴포넌트의 제공자와 그것을 쓰는 소비 화면, 별도 패키지의 제공 주체를 구분해 적습니다.',
    '변경은 재현, 계약 검토, 실제 소비 화면 검증, 안내, 배포 뒤 확인, 복구 기준의 순서로 다룹니다.',
    '같은 이름이 여럿인 것 자체를 위반으로 단정하지 않습니다. 대상을 식별할 수 있는가를 계약으로 판단합니다.',
    '검사마다 담당과 시점을 적고, 하지 않은 검사는 미실행으로 남깁니다.',
  ],
  en: [
    'A contract holds task and context, props and forbidden combinations, state and focus, tokens and translation, markup, responsibility, supported scope, and checks with their timing.',
    'Write apart the provider of a shared component, the consumer screens that use it, and the provider of a separate package.',
    'Handle a change in the order of reproduction, contract review, verification on real consumer screens, notice, confirmation after release, and a recovery criterion.',
    'Do not conclude that several identical names are in themselves a violation. Judge by the contract whether the target can be identified.',
    'Write an owner and timing for each check, and leave checks not done as not run.',
  ],
};

const references: DocReference[] = [
  SOURCES.wcag22,
  SOURCES.labelInName,
  SOURCES.aria12,
  SOURCES.apgButton,
  SOURCES.apgReadMe,
];

export const OwnershipAndRegressionPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <OwnersSection locale={locale} />
      <FlowSection locale={locale} />
      <TaskSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="report-reproduction" />
    </DocLayout>
  );
};
