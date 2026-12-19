import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { CursorSection } from './sections/CursorSection';
import { PageHeader } from './sections/PageHeader';
import { RotorSection } from './sections/RotorSection';
import { StartSection } from './sections/StartSection';
import { TransitionSection } from './sections/TransitionSection';
import { getToc } from './toc';

const points = {
  ko: [
    '과업 전에 켜고 끄기(Command-F5), 말 멈추기(Control), VO 보조키와 잠금 상태를 확인합니다. 동기화 · Tab 자동 상호작용 · Quick Nav · Web Rotor 설정은 바꾸지 않고 읽어 적습니다.',
    'VoiceOver 커서는 읽는 항목, 키보드 초점은 키 입력을 받는 요소, 현재 그룹은 들어가 있는 영역입니다. 그룹은 VO-Shift-↓로 들어가고 VO-Shift-↑로 나옵니다.',
    'Rotor(VO-U)로 제목과 폼 컨트롤을 찾습니다. Rotor에 없는 항목은 범주 설정을 보고 순차 탐색으로 대조한 뒤에 판단합니다.',
    '읽는 위치만 바뀐 경우와 실제로 입력할 수 없는 경우를 따로 재현합니다. 읽을 수 있었는지와 조작할 수 있었는지를 다른 줄에 적습니다.',
    '프레임 전이 과업은 진입 · 조작 · 이탈을 따로 기록하고, 나오지 못하면 글로 된 대체 경로로 끝낸 사실을 남깁니다.',
  ],
  en: [
    'Before a task, check turning on and off (Command-F5), silencing speech (Control), and the VO modifier and its lock state. Read and write down the synchronization, Tab auto-interaction, Quick Nav, and Web Rotor settings without changing them.',
    'The VoiceOver cursor is the item being read, keyboard focus is the element receiving key input, and the current group is the area you are inside. Enter a group with VO-Shift-↓ and leave with VO-Shift-↑.',
    'Find headings and form controls with the rotor (VO-U). For an item missing from the rotor, look at the category settings and cross-check by reading in order before judging.',
    'Reproduce separately a reading position that moved alone and input that is really impossible. Write whether you could read and whether you could operate on different lines.',
    'In the frame transition task, record entering, operating, and leaving apart, and if you cannot leave, note that you finished with the text alternative.',
  ],
};

const references: DocReference[] = [
  SOURCES.voMacWelcome,
  SOURCES.voMacOnOff,
  SOURCES.voMacCommands,
  SOURCES.voMacRotor,
  SOURCES.voMacTracking,
  SOURCES.voMacTab,
];

export const VoiceOverMacosPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <StartSection locale={locale} />
      <CursorSection locale={locale} />
      <RotorSection locale={locale} />
      <TransitionSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="mobile-screen-readers" />
    </DocLayout>
  );
};
