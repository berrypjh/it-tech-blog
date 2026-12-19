import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { Kbd } from '@/components/shared/Kbd';
import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: (
      <>
        과업은 Windows에서 NVDA와 Firefox 또는 Chrome 하나로 세 과업을 끝내는 것입니다.{' '}
        <PageLink locale="ko" id="screen-reader-start" hash="path-nvda" />
        에서 일곱 과업의 키를 봤다면, 여기서는 시작 전에 확인할 것부터 다시 정리합니다. 아래 키는
        NVDA 2026.3.2 사용자 가이드를 기준으로 합니다.
      </>
    ),
    caption: '과업 전에 확인하는 NVDA 조작',
    head: ['목적', '조작', '알아 둘 것'],
    rows: [
      [
        '시작',
        <>
          <Kbd>Ctrl</Kbd>+<Kbd>Alt</Kbd>+<Kbd>N</Kbd>
        </>,
        '설치할 때 바탕 화면 바로 가기를 만든 경우에만 동작합니다. 아니면 시작 메뉴에서 NVDA를 엽니다',
      ],
      [
        '말 멈추기',
        <Kbd>Ctrl</Kbd>,
        <>
          말하던 것을 바로 멈춥니다. <Kbd>Shift</Kbd>는 잠시 멈췄다가 다시 누르면 이어 말합니다(음성
          엔진이 지원할 때)
        </>,
      ],
      [
        '어디 있는지 다시 듣기',
        <>
          <Kbd>NVDA</Kbd>+<Kbd>Tab</Kbd>, <Kbd>NVDA</Kbd>+<Kbd>T</Kbd>
        </>,
        '앞의 것은 지금 초점을 가진 컨트롤을, 뒤의 것은 창의 제목을 알려 줍니다',
      ],
      [
        '키가 무슨 일을 하는지 묻기',
        <>
          <Kbd>NVDA</Kbd>+<Kbd>1</Kbd>
        </>,
        '입력 도움말을 켭니다. 켜진 동안에는 누른 키의 이름과 하는 일만 알려 주고 명령은 실행하지 않습니다. 같은 키로 끕니다',
      ],
      [
        '메뉴와 설정',
        <>
          <Kbd>NVDA</Kbd>+<Kbd>N</Kbd>
        </>,
        <>
          NVDA 메뉴를 엽니다. 키보드 설정은 <Kbd>NVDA</Kbd>+<Kbd>Ctrl</Kbd>+<Kbd>K</Kbd>, 탐색 모드
          설정은 <Kbd>NVDA</Kbd>+<Kbd>Ctrl</Kbd>+<Kbd>B</Kbd>로 바로 엽니다
        </>,
      ],
      [
        '종료',
        <>
          <Kbd>NVDA</Kbd>+<Kbd>Q</Kbd> 뒤 <Kbd>Enter</Kbd>
        </>,
        '종료 대화상자가 열리고 Enter로 끝냅니다',
      ],
    ],
    keyTitle: 'NVDA 키와 키보드 배열은 따로 정해집니다',
    key: (
      <>
        <Kbd>NVDA</Kbd>는 NVDA 명령에 쓰는 보조키입니다. 가이드는 기본으로 <Kbd>Insert</Kbd>와 숫자
        패드의 <Kbd>Insert</Kbd>가 NVDA 키이고, 키보드 설정의 “Select NVDA Modifier Keys”에서{' '}
        <Kbd>Caps Lock</Kbd>도 고를 수 있다고 적습니다. 키보드 배열은 Desktop과 Laptop 두 가지이고
        기본은 Desktop입니다. Desktop 배열은 숫자 패드를 많이 쓰므로, 숫자 패드가 없는 노트북이면
        Laptop 배열을 고릅니다. 배열에 따라 같은 명령의 키가 다릅니다. 예를 들어 현재 줄 읽기는
        Desktop에서 <Kbd>NVDA</Kbd>+<Kbd>↑</Kbd>, Laptop에서 <Kbd>NVDA</Kbd>+<Kbd>L</Kbd>입니다.
      </>
    ),
    restore:
      '설정을 바꾸기 전에 지금 값(NVDA 키, 배열, 탐색 모드 설정)을 환경표에 적습니다. 과업이 끝나면 그 값으로 되돌립니다. 다른 사람의 기기라면 설정을 바꾸지 않고 그대로 적기만 합니다.',
    calloutTitle: '기대한 대로 되지 않을 때 같은 키를 거듭 누르지 않습니다',
    callout:
      '먼저 Ctrl로 말을 멈추고, NVDA+Tab으로 초점이 어디 있는지 듣습니다. 그다음 지금이 탐색 모드인지 포커스 모드인지 확인합니다(다음 섹션). 키가 무슨 일을 하는지 모르겠으면 입력 도움말을 켜고 눌러 봅니다. 이 세 가지로도 모르겠으면 그 단계를 기록하고 멈춥니다.',
  },
  en: {
    intro: (
      <>
        The task is to finish three tasks on Windows with NVDA and one of Firefox or Chrome. If you
        saw the keys for seven tasks in{' '}
        <PageLink locale="en" id="screen-reader-start" hash="path-nvda" />, this page first restates
        what to check before starting. The keys below follow the NVDA 2026.3.2 User Guide.
      </>
    ),
    caption: 'NVDA operations to check before a task',
    head: ['Purpose', 'Operation', 'Good to know'],
    rows: [
      [
        'Start',
        <>
          <Kbd>Ctrl</Kbd>+<Kbd>Alt</Kbd>+<Kbd>N</Kbd>
        </>,
        'Works only if the desktop shortcut was created during installation. Otherwise open NVDA from the Start menu',
      ],
      [
        'Silence speech',
        <Kbd>Ctrl</Kbd>,
        <>
          Stops speaking at once. <Kbd>Shift</Kbd> pauses, and pressing it again continues (when the
          synthesizer supports it)
        </>,
      ],
      [
        'Hear where you are again',
        <>
          <Kbd>NVDA</Kbd>+<Kbd>Tab</Kbd>, <Kbd>NVDA</Kbd>+<Kbd>T</Kbd>
        </>,
        'The first reports the control that has focus now; the second reports the window title',
      ],
      [
        'Ask what a key does',
        <>
          <Kbd>NVDA</Kbd>+<Kbd>1</Kbd>
        </>,
        'Turns on input help. While it is on, a pressed key is only named and described, and the command does not run. The same key turns it off',
      ],
      [
        'Menu and settings',
        <>
          <Kbd>NVDA</Kbd>+<Kbd>N</Kbd>
        </>,
        <>
          Opens the NVDA menu. Keyboard settings open directly with <Kbd>NVDA</Kbd>+<Kbd>Ctrl</Kbd>+
          <Kbd>K</Kbd>, and browse mode settings with <Kbd>NVDA</Kbd>+<Kbd>Ctrl</Kbd>+<Kbd>B</Kbd>
        </>,
      ],
      [
        'Quit',
        <>
          <Kbd>NVDA</Kbd>+<Kbd>Q</Kbd>, then <Kbd>Enter</Kbd>
        </>,
        'An exit dialog opens, and Enter finishes',
      ],
    ],
    keyTitle: 'The NVDA key and the keyboard layout are set separately',
    key: (
      <>
        <Kbd>NVDA</Kbd> is the modifier key for NVDA commands. The guide says <Kbd>Insert</Kbd> and
        the numpad <Kbd>Insert</Kbd> are NVDA keys by default, and that <Kbd>Caps Lock</Kbd> can
        also be chosen under “Select NVDA Modifier Keys” in keyboard settings. There are two
        keyboard layouts, Desktop and Laptop, and Desktop is the default. The Desktop layout relies
        on the numpad, so choose Laptop on a laptop without one. The same command has different keys
        by layout. For example, reading the current line is <Kbd>NVDA</Kbd>+<Kbd>↑</Kbd> on Desktop
        and <Kbd>NVDA</Kbd>+<Kbd>L</Kbd> on Laptop.
      </>
    ),
    restore:
      'Before changing a setting, write the current values (NVDA key, layout, browse mode settings) in the environment table. Put them back when the task is done. On someone else’s device, change nothing and just write the values down.',
    calloutTitle: 'When it does not go as expected, do not keep pressing the same key',
    callout:
      'First silence speech with Ctrl, and hear where focus is with NVDA+Tab. Then check whether you are in browse mode or focus mode (next section). If you do not know what a key does, turn on input help and press it. If these three do not tell you, record that step and stop.',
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
      <p>
        <strong className="text-text-default">{c.keyTitle}.</strong> {c.key}
      </p>
      <p>{c.restore}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
