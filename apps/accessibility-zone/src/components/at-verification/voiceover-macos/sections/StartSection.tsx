import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { Kbd } from '@/components/shared/Kbd';
import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: (
      <>
        과업은 macOS의 Safari에서 VoiceOver로 세 과업과 전이 과업 하나를 끝내는 것입니다.{' '}
        <PageLink locale="ko" id="screen-reader-start" hash="path-voiceover" />
        에서 본 키에 더해, 시작 전에 확인할 것을 먼저 정리합니다. 아래 조작은 Apple의 Mac용
        VoiceOver 사용자 가이드를 기준으로 합니다.
      </>
    ),
    caption: '과업 전에 확인하는 VoiceOver 조작',
    head: ['목적', '조작', '알아 둘 것'],
    rows: [
      [
        '시작과 종료',
        <>
          <Kbd>Command</Kbd>-<Kbd>F5</Kbd>
        </>,
        <>
          같은 키로 켜고 끕니다. Touch ID가 있는 Mac은 <Kbd>Command</Kbd>를 누른 채 Touch ID를
          빠르게 세 번 누릅니다. Siri에게 VoiceOver를 켜 달라고 말할 수도 있습니다
        </>,
      ],
      ['말 멈추기', <Kbd key="k">Control</Kbd>, '말을 잠시 멈춥니다. 다시 누르면 이어 말합니다'],
      [
        'VO 보조키',
        <>
          <Kbd>Caps Lock</Kbd> 또는 <Kbd>Control</Kbd>-<Kbd>Option</Kbd>
        </>,
        <>
          기본으로 둘 다 VO입니다. <Kbd>VO</Kbd>-<Kbd>;</Kbd>는 보조키를 잠그거나 풉니다. 잠근
          상태에서는 다른 키가 VO 명령으로 해석되므로, 잠갔는지 환경표에 적습니다
        </>,
      ],
      [
        '설정 열기',
        <>
          <Kbd>VO</Kbd>-<Kbd>Fn</Kbd>-<Kbd>F8</Kbd>
        </>,
        'VoiceOver 유틸리티를 엽니다. 탐색(Navigation), 웹(Web), 명령(Commands) 범주의 값을 읽어 적습니다',
      ],
      [
        '읽는 위치를 초점으로 옮기기',
        <>
          <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>F4</Kbd>
        </>,
        '길을 잃었을 때 VoiceOver 커서를 키보드 초점이 있는 곳으로 가져옵니다',
      ],
    ],
    settingsCaption: '환경표에 적어 둘 설정 (바꾸지 않고 읽어 적기)',
    settingsHead: ['설정', '위치', '결과에 주는 영향'],
    settings: [
      [
        '키보드 초점과 VoiceOver 커서 동기화 (Synchronize keyboard focus and VoiceOver cursor)',
        'VoiceOver 유틸리티 > Navigation',
        '기본은 서로 따라갑니다. 꺼져 있으면 읽는 위치와 초점이 따로 움직입니다',
      ],
      [
        'Tab 키를 쓸 때 자동으로 상호작용 (Automatically interact when using tab key)',
        'VoiceOver 유틸리티 > Navigation',
        'Tab으로 닿은 항목에 바로 들어가는지가 달라집니다',
      ],
      [
        'Quick Nav',
        <>
          화살표 키 방식은 <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>Q</Kbd>, 한 글자 방식은 <Kbd>VO</Kbd>
          -<Kbd>Q</Kbd>로 켜고 끔
        </>,
        '켜져 있으면 화살표나 글자 키가 탐색 명령이 되어, 입력란에서 기대와 다르게 동작할 수 있습니다',
      ],
      [
        '웹 로터에 보일 항목 (Web Rotor)',
        'VoiceOver 유틸리티 > Web > Web Rotor',
        'Rotor에 어떤 목록이 나오는지가 달라집니다',
      ],
      [
        '키보드 탐색',
        'macOS 시스템 설정의 키보드. 가이드는 VoiceOver를 켜면 이 옵션이 자동으로 선택된다고 적습니다',
        'Tab이 닿는 범위가 달라집니다',
      ],
    ],
    after:
      'Safari에도 Tab으로 이동하는 항목의 범위를 바꾸는 설정이 있을 수 있습니다. 이 글이 참고한 가이드 페이지에는 그 설명이 없었으므로, Safari 설정에서 Tab과 관련된 옵션을 직접 찾아 그 값을 적습니다. 가이드는 Mac에서 Tab이 앱의 모든 초점 가능한 요소에 닿는 방법은 아니라고도 적습니다.',
    calloutTitle: '설정을 매번 강제로 바꾸지 않습니다',
    callout:
      '검증하려는 것은 사용자가 쓰는 상태에서 과업이 끝나는지입니다. 자신의 기기라면 기본값에서 한 번, 바꾼 값에서 한 번처럼 조건을 하나씩 달리해 비교하고 끝나면 되돌립니다. 다른 사람의 기기라면 설정을 건드리지 않고 지금 값을 적기만 합니다.',
  },
  en: {
    intro: (
      <>
        The task is to finish three tasks and one transition task with VoiceOver in Safari on macOS.
        On top of the keys in{' '}
        <PageLink locale="en" id="screen-reader-start" hash="path-voiceover" />, this page first
        restates what to check before starting. The operations below follow Apple’s VoiceOver User
        Guide for Mac.
      </>
    ),
    caption: 'VoiceOver operations to check before a task',
    head: ['Purpose', 'Operation', 'Good to know'],
    rows: [
      [
        'Turn on and off',
        <>
          <Kbd>Command</Kbd>-<Kbd>F5</Kbd>
        </>,
        <>
          The same key turns it on and off. On a Mac with Touch ID, hold <Kbd>Command</Kbd> and
          quickly press Touch ID three times. You can also ask Siri to turn on VoiceOver
        </>,
      ],
      ['Silence speech', <Kbd key="k">Control</Kbd>, 'Pauses speech. Pressing it again continues'],
      [
        'The VO modifier',
        <>
          <Kbd>Caps Lock</Kbd> or <Kbd>Control</Kbd>-<Kbd>Option</Kbd>
        </>,
        <>
          Both are VO by default. <Kbd>VO</Kbd>-<Kbd>;</Kbd> locks or unlocks the modifier. While
          locked, other keys are read as VO commands, so write in the environment table whether you
          locked it
        </>,
      ],
      [
        'Open settings',
        <>
          <Kbd>VO</Kbd>-<Kbd>Fn</Kbd>-<Kbd>F8</Kbd>
        </>,
        'Opens VoiceOver Utility. Read and write down the values in the Navigation, Web, and Commands categories',
      ],
      [
        'Bring the reading position to focus',
        <>
          <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>F4</Kbd>
        </>,
        'When lost, moves the VoiceOver cursor to where keyboard focus is',
      ],
    ],
    settingsCaption: 'Settings to write in the environment table (read them, do not change them)',
    settingsHead: ['Setting', 'Where', 'How it affects results'],
    settings: [
      [
        'Synchronize keyboard focus and VoiceOver cursor',
        'VoiceOver Utility > Navigation',
        'By default they follow each other. When off, the reading position and focus move apart',
      ],
      [
        'Automatically interact when using tab key',
        'VoiceOver Utility > Navigation',
        'Changes whether you step straight into an item reached with Tab',
      ],
      [
        'Quick Nav',
        <>
          Arrow-key Quick Nav toggles with <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>Q</Kbd>, single-key
          Quick Nav with <Kbd>VO</Kbd>-<Kbd>Q</Kbd>
        </>,
        'When on, arrow or letter keys become navigation commands and may behave unexpectedly in a text field',
      ],
      [
        'Items shown in the web rotor (Web Rotor)',
        'VoiceOver Utility > Web > Web Rotor',
        'Changes which lists the rotor offers',
      ],
      [
        'Keyboard navigation',
        'Keyboard in macOS System Settings. The guide says VoiceOver selects this option automatically when turned on',
        'Changes what Tab can reach',
      ],
    ],
    after:
      'Safari may also have a setting that changes which items Tab moves through. The guide pages this page consulted did not describe it, so find the Tab-related option in Safari’s settings yourself and write down its value. The guide also says that on Mac, Tab is not a way to reach all focusable elements in an app.',
    calloutTitle: 'Do not force settings to change every time',
    callout:
      'What you verify is whether the task completes in the state users actually use. On your own device, vary one condition at a time, once at the default and once changed, and put it back afterwards. On someone else’s device, touch no settings and only write down the current values.',
  },
};

export const StartSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.start.id}>
      <DocH2 {...toc.start} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <DocTable caption={c.settingsCaption} head={c.settingsHead} rows={c.settings} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
