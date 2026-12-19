import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업을 하기 전에 환경마다 들어가는 법, 도움을 얻는 법, 끝내고 되돌리는 법을 확인합니다. 아래 표는 이 글이 공식 도움말에서 확인한 범위만 적었습니다. 확인하지 못한 칸은 그렇게 적었고, 그 칸은 제품의 도움말에서 직접 확인해 환경표에 적습니다.',
    caption: '다섯 환경의 진입 · 도움 · 종료 (도움말에서 확인한 범위)',
    head: ['환경', '진입', '도움', '종료 · 복구', '이 글이 확인한 범위'],
    rows: [
      [
        'JAWS + Windows 브라우저',
        '확인하지 못함',
        '확인하지 못함',
        '확인하지 못함',
        '공식 교육 자료를 열지 못했습니다. 읽기용 커서와 폼 입력 모드 사이를 오가는 방법, 말 멈추기, 종료를 제품 도움말에서 확인합니다',
      ],
      [
        '확대: Windows 돋보기',
        'Windows 로고 키 + 더하기(+)',
        '설정 > 접근성 > 돋보기에서 보기와 따라가기 설정을 확인',
        'Windows 로고 키 + Esc. Ctrl+Alt+스페이스바는 화면 전체를 잠깐 보여 줌',
        'Windows 11 기준. 배율은 Windows 로고 키 + 더하기 · 빼기, 보기는 전체 화면 Ctrl+Alt+F, 렌즈 Ctrl+Alt+L, 도킹 Ctrl+Alt+D',
      ],
      [
        '음성 제어: iPhone',
        '설정 > 손쉬운 사용 > 음성 명령에서 설정. Siri에게 켜 달라고 말할 수 있음',
        '같은 설정의 명령 목록에서 쓸 수 있는 명령을 봄',
        '같은 설정 화면의 스위치. 제어 센터나 손쉬운 사용 단축키에 넣어 두었다면 그것으로도 됨',
        '요약으로 확인. 항목 이름을 붙여 탭을 말하는 명령과, 번호 · 이름 · 격자를 계속 겹쳐 보이는 설정이 있음',
      ],
      [
        '스위치: Android 스위치 제어',
        '설정 > 접근성 > 스위치 제어에서 사용을 켬',
        '스캔 중 메뉴 버튼을 고르면 뒤로 · 홈 같은 이동 메뉴가 열림',
        '설정 > 접근성 > 스위치 제어의 맨 위 켜기/끄기 스위치',
        '자동 스캔은 스위치를 눌러 시작하고 원하는 항목이 강조될 때 선택. 단계 스캔은 “다음” 스위치로 옮기고 “선택” 스위치로 고름',
      ],
      [
        '스위치: iPhone 스위치 제어',
        '설정 > 손쉬운 사용 > 스위치 제어',
        '항목을 고르면 열리는 스캐너 메뉴에서 동작을 고름',
        '켜 둔 동안에는 표준 터치 제스처로 끌 수 없다고 안내함. 손쉬운 사용 단축키에 미리 넣어 둠',
        '요약으로 확인. 자동 스캔이 기본이고, 수동 스캔은 “다음 항목으로 이동” 스위치로 옮김',
      ],
      [
        '점자: Android + TalkBack',
        'TalkBack 메뉴 > 점자 디스플레이 설정에서 사용을 켜고 기기를 골라 연결. Bluetooth 또는 USB',
        '확인하지 못함',
        '확인하지 못함. 디스플레이가 연결을 하나만 지원하면 다른 기기와의 연결을 먼저 끊음',
        'TalkBack 13.0 이상이 필요하다고 적혀 있음. 읽기 · 입력 언어는 TalkBack 설정 > 점자 디스플레이에서 고름',
      ],
    ],
    after:
      '메뉴 이름은 영어 도움말의 경로를 옮긴 것이라 기기의 표기와 다를 수 있습니다. 끄는 방법을 확인하지 못한 환경은 켜기 전에 그 방법부터 찾습니다. 스위치 제어처럼 켠 뒤에 평소 조작이 막히는 환경은 특히 그렇습니다.',
    triesCaption: '환경마다 한 가지 실제 시도',
    triesHead: ['환경', '한 가지 시도', '따로 보는 것', '바꿔 쓰면 안 되는 것'],
    tries: [
      [
        'JAWS',
        '11.3 과업에서 오류 요약의 링크로 이메일 칸에 간 뒤, 입력할 수 있는 상태인지 확인하고 고침',
        '읽기 상태에서 누른 키와 입력 상태에서 누른 키가 각각 어디로 갔는지',
        'NVDA에서 한 결과를 옮겨 적지 않음',
      ],
      [
        '확대',
        '돋보기를 켠 채 11.3의 요약 링크를 누르고, 이메일 칸과 오류 글이 보이는 범위에 들어오는지 봄',
        'OS 돋보기의 따라가기, 브라우저 확대, 텍스트만 키우기를 한 번에 하나씩',
        '브라우저를 200%로 키운 결과를 돋보기의 결과로 적지 않음',
      ],
      [
        '음성 제어',
        '15.5 과업에서 보이는 이름 “B 아래로”를 말해 실행',
        '같은 이름이 여러 개일 때 어떻게 대상을 고르게 되는지, 번호를 겹쳐 보이게 해서 고르는 대안',
        '번호로 성공한 것을 이름으로 부르기가 된 것으로 적지 않음',
      ],
      [
        '스위치',
        '15.5 과업에서 순차 스캔이 “B 아래로”에 닿을 때 골라 B를 옮김',
        '옮긴 뒤 스캔이 어디서 이어지는지, 목록의 처음과 끝에서 어떻게 되는지, 목록에서 나올 수 있는지',
        '키보드의 Tab으로 한 결과를 스위치의 결과로 적지 않음',
      ],
      [
        '점자',
        '11.3의 오류 글이나 16.8의 바뀐 좌석 수로 돌아가 점자로 다시 읽음',
        '한 줄에 다 들어가지 않을 때 이어 읽을 수 있는지, 어느 칸의 오류인지 알 수 있는지',
        '음성으로 들은 내용을 점자에도 같게 나온다고 적지 않음',
      ],
    ],
    calloutTitle: '이 페이지에는 설치를 흉내 낸 조작이 없습니다',
    callout:
      '위 환경들은 화면에 그린 모형으로 대신할 수 없습니다. 스캔 강조나 확대 렌즈를 흉내 낸 화면은 실제 제품의 순서와 속도, 설정을 담지 못합니다. 그래서 이 페이지는 표와 절차만 둡니다.',
  },
  en: {
    intro:
      'Before the task, check for each environment how to enter, how to get help, and how to finish and restore. The table below gives only what this page checked in official help. Cells that could not be checked say so; confirm those in the product’s help and write them in your environment table.',
    caption: 'Entry, help, and exit in five environments (as far as checked in help)',
    head: ['Environment', 'Entry', 'Help', 'Exit and restore', 'What this page checked'],
    rows: [
      [
        'JAWS + a Windows browser',
        'Not confirmed',
        'Not confirmed',
        'Not confirmed',
        'The official training material could not be opened. Confirm in the product help how to move between the reading cursor and the form entry mode, how to silence speech, and how to quit',
      ],
      [
        'Magnification: Windows Magnifier',
        'Windows logo key + Plus (+)',
        'Check views and follow settings in Settings > Accessibility > Magnifier',
        'Windows logo key + Esc. Ctrl+Alt+Spacebar shows the whole screen temporarily',
        'Windows 11. Zoom with Windows logo key + Plus or Minus; views are full screen Ctrl+Alt+F, lens Ctrl+Alt+L, docked Ctrl+Alt+D',
      ],
      [
        'Voice control: iPhone',
        'Set up in Settings > Accessibility > Voice Control. You can ask Siri to turn it on',
        'See available commands in the Commands list in the same settings',
        'The switch on the same settings screen. If you added it to Control Center or the Accessibility Shortcut, those work too',
        'Checked through a summary. There is a command of saying Tap with an item name, and a setting that keeps numbers, names, or a grid overlaid',
      ],
      [
        'Switch: Android Switch Access',
        'Turn on Use Switch Access in Settings > Accessibility > Switch Access',
        'Selecting the Menu button while scanning opens a navigation menu such as Back and Home',
        'The On/Off switch at the top of Settings > Accessibility > Switch Access',
        'Auto-scanning starts when you press the switch, and you select when the item you want is highlighted. Step scanning moves with a Next switch and selects with a Select switch',
      ],
      [
        'Switch: iPhone Switch Control',
        'Settings > Accessibility > Switch Control',
        'Choose an action in the Scanner menu that opens when you select an item',
        'The guide says standard touch gestures cannot exit it while it is on. Add it to the Accessibility Shortcut beforehand',
        'Checked through a summary. Auto scanning is the default, and manual scanning moves with a Move to Next Item switch',
      ],
      [
        'Braille: Android with TalkBack',
        'In TalkBack menu > Braille display settings, turn on its use, choose the device, and connect. Bluetooth or USB',
        'Not confirmed',
        'Not confirmed. If the display supports only one connection, disconnect it from the other device first',
        'It states that TalkBack 13.0 or higher is required. Reading and typing languages are chosen in TalkBack settings > Braille display',
      ],
    ],
    after:
      'Menu wording can differ from what your device shows. For an environment whose way off was not confirmed, find that first before turning it on. That matters most where ordinary operation is blocked once it is on, as with switch control.',
    triesCaption: 'One real attempt per environment',
    triesHead: [
      'Environment',
      'One attempt',
      'What to look at separately',
      'What must not be substituted',
    ],
    tries: [
      [
        'JAWS',
        'In the 11.3 task, follow the error summary link to the email field, confirm you are in a state that can type, and fix it',
        'Where a key pressed in the reading state and a key pressed in the entry state each went',
        'Do not carry over a result obtained with NVDA',
      ],
      [
        'Magnification',
        'With the magnifier on, press the 11.3 summary link and see whether the email field and its error text come inside the visible area',
        'OS magnifier following, browser zoom, and text-only enlargement, one at a time',
        'Do not write a result at 200% browser zoom as the magnifier’s result',
      ],
      [
        'Voice control',
        'In the 15.5 task, say the visible name “Move B down” to activate it',
        'How the target gets chosen when several items share a name, and the alternative of overlaying numbers',
        'Do not write a success by number as calling by name working',
      ],
      [
        'Switch',
        'In the 15.5 task, select when the sequential scan reaches “Move B down” and move B',
        'Where the scan continues after the move, what happens at the start and end of the list, and whether you can leave the list',
        'Do not write a result with keyboard Tab as the switch’s result',
      ],
      [
        'Braille',
        'Return to the 11.3 error text or the changed seat count in 16.8 and read it again in braille',
        'Whether you can read on when it does not fit on one line, and whether you can tell which field the error belongs to',
        'Do not write that braille shows the same as what was heard in speech',
      ],
    ],
    calloutTitle: 'This page has no operation that imitates an installation',
    callout:
      'These environments cannot be replaced by a model drawn on the screen. A screen imitating scan highlighting or a magnifier lens cannot carry the real product’s order, speed, and settings. So this page has only tables and procedures.',
  },
};

export const FiveSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.five.id}>
      <DocH2 {...toc.five} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <DocTable caption={c.triesCaption} head={c.triesHead} rows={c.tries} />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
