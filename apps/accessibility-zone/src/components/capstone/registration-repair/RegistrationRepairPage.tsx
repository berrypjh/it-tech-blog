import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { SOURCES as AUDIT_SOURCES } from '@/components/audit/shared/sources';
import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { FixSection } from './sections/FixSection';
import { LimitsSection } from './sections/LimitsSection';
import { PageHeader } from './sections/PageHeader';
import { PatchSection } from './sections/PatchSection';
import { ReferenceSection } from './sections/ReferenceSection';
import { getToc } from './toc';

const points = {
  ko: [
    '풀이를 읽는 것은 수정이 아닙니다. 시작 코드를 내 파일로 옮겨 고치고, 같은 검사로 확인합니다.',
    '참조 화면과 내 화면은 같은 과업과 같은 기대값으로 견줍니다. 기대값은 내 파일에 맞춰 바꾸지 않습니다.',
    '응답은 직접 한 단계씩 전달합니다. 기다리는 시간에 기대지 않아야 같은 순서를 다시 만들 수 있습니다.',
    '한 문서 안의 단계 변경과 문서 이동은 확인하는 것이 다릅니다.',
    '수정마다 대안과 그 비용을 적고, 이 화면이 증명하지 않는 것을 함께 적습니다.',
  ],
  en: [
    'Reading a solution is not a fix. Move the starter code into your own file, fix it, and check with the same checks.',
    'Compare the reference screen and your screen by the same task and the same expectations. Do not change the expectations to suit your file.',
    'Deliver responses yourself, one step at a time. Only by not relying on waiting time can the same order be recreated.',
    'A step change inside one document and document navigation are checked differently.',
    'For each fix, write the alternative and its cost, along with what this screen does not prove.',
  ],
};

const references: DocReference[] = [
  AUDIT_SOURCES.wcag22,
  SOURCES.reactUseId,
  SOURCES.reactState,
  SOURCES.htmlDialog,
  SOURCES.apgDialog,
  SOURCES.nextAccessibility,
];

export const RegistrationRepairPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <FixSection locale={locale} />
      <ReferenceSection locale={locale} />
      <PatchSection locale={locale} />
      <LimitsSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="registration-evidence" />
    </DocLayout>
  );
};
