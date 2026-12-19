import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { CasesSection } from './sections/CasesSection';
import { ModesSection } from './sections/ModesSection';
import { PageHeader } from './sections/PageHeader';
import { RouteSection } from './sections/RouteSection';
import { StartSection } from './sections/StartSection';
import { getToc } from './toc';

const points = {
  ko: [
    '과업 전에 시작(Ctrl+Alt+N), 말 멈추기(Ctrl), 위치 다시 듣기(NVDA+Tab), 종료(NVDA+Q)를 확인합니다. NVDA 키와 키보드 배열은 따로 정해지고, 배열에 따라 같은 명령의 키가 다릅니다.',
    '탐색 모드에서는 한 글자 키가 탐색 명령이고, 포커스 모드에서는 키가 컨트롤로 갑니다. NVDA+Space로 직접 바꿀 수 있고, 자동 전환과 키 전달 설정을 환경표에 적습니다.',
    '세 과업에서 들린 문장이 아니라 과업에 필요한 이름 · 역할 · 상태를 알 수 있었는지와 다음 행동을 기록합니다. 다른 컨트롤에 다녀온 뒤의 위치와 모드도 적습니다.',
    '실패를 읽을 때는 키가 컨트롤까지 갔는지를 먼저 가립니다. 가지 않았으면 모드와 설정, 갔으면 의미를 봅니다.',
    '브라우저를 비교할 때는 브라우저만 바꿉니다. 다른 단계를 적되 원인을 정하지 않고, 기대값으로 고정 문장을 두지 않습니다.',
  ],
  en: [
    'Before a task, check starting (Ctrl+Alt+N), silencing speech (Ctrl), hearing your position again (NVDA+Tab), and quitting (NVDA+Q). The NVDA key and the keyboard layout are set separately, and the same command has different keys by layout.',
    'In browse mode single letters are navigation commands; in focus mode keys go to the control. NVDA+Space switches by hand, and the automatic switching and key trapping settings go in the environment table.',
    'In the three tasks, record not the sentence heard but whether the name, role, and state the task needs could be known, and the next action. Also write the position and mode after visiting another control.',
    'When reading a failure, first settle whether the key reached the control. If not, look at mode and settings; if so, look at meaning.',
    'When comparing browsers, change only the browser. Write the step that differs without deciding the cause, and do not set a fixed sentence as the expected value.',
  ],
};

const references: DocReference[] = [SOURCES.nvdaGuide];

export const NvdaWindowsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <StartSection locale={locale} />
      <ModesSection locale={locale} />
      <RouteSection locale={locale} />
      <CasesSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="voiceover-macos" />
    </DocLayout>
  );
};
