import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { PageHeader } from './sections/PageHeader';
import { RowSection } from './sections/RowSection';
import { StatesSection } from './sections/StatesSection';
import { ToggleSection } from './sections/ToggleSection';
import { getToc } from './toc';

const points = {
  ko: [
    '계약의 한 행은 누가, 언제, 어떤 입력으로, 무엇이 바뀌고, 초점과 안내가 어디에 남으며, 어떻게 검증하는지를 담습니다.',
    '네이티브 button과 type="button"에서 시작합니다. 이름에는 대상이 보이도록 문맥을 넣습니다.',
    '토글은 이름이 그대로이고 aria-pressed가 바뀝니다. 이름이 바뀌는 명령 버튼과 섞지 않습니다.',
    '한 번의 동작은 한 번만 바꾸고, 키보드로 누른 뒤 초점은 그 버튼에 남습니다.',
    '눌림 상태가 이미 전한 것을 완료 안내로 다시 읽히지 않게 하고, 컨트롤이 사라질 때 초점이 갈 곳을 적어 둡니다.',
  ],
  en: [
    'One row of a contract holds who, when, with what input, what changes, where focus and notices stay, and how to verify it.',
    'Start from a native button with type="button". Put context in the name so the target is visible.',
    'A toggle keeps its name and changes aria-pressed. Do not mix it with a command button whose name changes.',
    'One action changes the state once, and after a keyboard press focus stays on that button.',
    'Do not have a completion notice read again what the pressed state already conveyed, and write down where focus goes when a control disappears.',
  ],
};

const references: DocReference[] = [
  SOURCES.aria12,
  SOURCES.htmlAria,
  SOURCES.apgButton,
  SOURCES.apgReadMe,
  SOURCES.labelInName,
];

export const AccessibilityContractsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <RowSection locale={locale} />
      <ToggleSection locale={locale} />
      <StatesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="accessible-tokens" />
    </DocLayout>
  );
};
