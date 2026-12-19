import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { DirectSection } from './sections/DirectSection';
import { GesturesSection } from './sections/GesturesSection';
import { PageHeader } from './sections/PageHeader';
import { RouteSection } from './sections/RouteSection';
import { StartSection } from './sections/StartSection';
import { getToc } from './toc';

const points = {
  ko: [
    'iOS의 Safari와 VoiceOver, Android의 Chrome과 TalkBack은 별개의 조합입니다. 환경표를 따로 쓰고, 켜기 전에 끄는 길부터 확인합니다.',
    '화면 낭독기를 켜면 만지기는 읽기, 두 번 탭은 실행입니다. 두 번 탭은 손가락이 닿은 자리가 아니라 접근성 초점이 있는 항목을 실행합니다.',
    '제스처는 기기 · 버전 · 사용자 설정에 따라 다릅니다. 기록에는 한 동작을 적고 쓴 제스처를 덧붙입니다.',
    '순서 바꾸기는 비드래그 버튼 경로만 하고 범위를 밝힙니다. 한 번에 한 칸만 움직이는지, 결과 위치를 다시 탐색할 수 있는지를 봅니다.',
    '직접 터치와 보조기술 경로를 따로 기록합니다. 에뮬레이션과 데스크톱 WebKit의 결과를 모바일 기기의 결과로 적지 않습니다.',
  ],
  en: [
    'Safari with VoiceOver on iOS and Chrome with TalkBack on Android are separate combinations. Give each its own environment table, and check the way off before turning one on.',
    'With a screen reader on, a touch reads and a double-tap activates. The double-tap activates the item with accessibility focus, not the spot under the finger.',
    'Gestures differ by device, version, and user settings. In the record, write the action taken and add the gesture used.',
    'For reordering, do only the non-drag button path and state that scope. Look at whether one activation moves one position and whether the result position can be explored again.',
    'Record direct touch and the assistive technology path separately. Do not write results from emulation or desktop WebKit as results from a mobile device.',
  ],
};

const references: DocReference[] = [
  SOURCES.voIosStart,
  SOURCES.voIosGestures,
  SOURCES.voIosApps,
  SOURCES.talkBackOn,
  SOURCES.talkBackGestures,
  SOURCES.talkBackChrome,
];

export const MobileScreenReadersPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <StartSection locale={locale} />
      <GesturesSection locale={locale} />
      <RouteSection locale={locale} />
      <DirectSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="additional-environments" />
    </DocLayout>
  );
};
