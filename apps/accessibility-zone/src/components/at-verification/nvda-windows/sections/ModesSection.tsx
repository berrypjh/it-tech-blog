import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Kbd } from '@/components/shared/Kbd';

import { getToc } from '../toc';

const content = {
  ko: {
    predict: (
      <>
        먼저 예상해 보세요. 웹 페이지를 읽는 중에 <Kbd>H</Kbd>를 누르면 글자 h가 입력될까요, 다음
        제목으로 갈까요?
      </>
    ),
    answer:
      '지금 모드에 따라 다릅니다. NVDA는 웹 문서를 두 가지 모드로 다룹니다. 탐색 모드에서는 문서를 글처럼 화살표 키로 읽고 한 글자 키가 탐색 명령이 됩니다. 포커스 모드에서는 거의 모든 키가 컨트롤로 전달됩니다.',
    caption: '두 모드에서 같은 키가 하는 일',
    head: ['키', '탐색 모드', '포커스 모드'],
    rows: [
      [<Kbd key="k">H</Kbd>, '다음 제목으로 감', '글자가 컨트롤에 입력됨'],
      [
        <>
          <Kbd>↑</Kbd> · <Kbd>↓</Kbd>
        </>,
        '문서를 한 줄씩 읽음',
        '컨트롤이 받음. 예: 콤보박스의 후보 이동',
      ],
      [
        <Kbd key="k">Esc</Kbd>,
        '모드는 그대로. 페이지가 받는지는 직접 확인',
        '자동으로 바뀐 포커스 모드였다면 탐색 모드로 돌아감',
      ],
      [
        <>
          <Kbd>Tab</Kbd> · <Kbd>Shift</Kbd>+<Kbd>Tab</Kbd>
        </>,
        '다음 · 이전 초점 가능한 요소로 감. 그 컨트롤에 필요하면 포커스 모드로 자동 전환',
        '다음 · 이전 초점 가능한 요소로 감',
      ],
    ],
    switchTitle: '모드가 바뀌는 길',
    switches: [
      <>
        자동: 탐색 모드에서 <Kbd>Tab</Kbd>이나 클릭으로 입력란처럼 포커스 모드가 필요한 컨트롤에
        가면 자동으로 바뀝니다.
      </>,
      <>
        컨트롤에서: 탐색 모드로 그런 컨트롤에 닿은 뒤 <Kbd>Enter</Kbd>나 <Kbd>Space</Kbd>를 누르면
        포커스 모드가 됩니다.
      </>,
      <>
        직접: <Kbd>NVDA</Kbd>+<Kbd>Space</Kbd>로 두 모드를 오갑니다. 직접 바꾼 포커스 모드는 다시
        바꿀 때까지 유지됩니다.
      </>,
    ],
    nav: (
      <>
        탐색 모드의 한 글자 키는 <Kbd>H</Kbd> 제목, <Kbd>D</Kbd> 랜드마크, <Kbd>K</Kbd> 링크,{' '}
        <Kbd>F</Kbd> 폼 필드, <Kbd>E</Kbd> 편집 칸, <Kbd>B</Kbd> 버튼, <Kbd>X</Kbd> 체크박스,{' '}
        <Kbd>C</Kbd> 콤보박스입니다. <Kbd>Shift</Kbd>를 함께 누르면 이전 것으로 갑니다.{' '}
        <Kbd>NVDA</Kbd>+<Kbd>F7</Kbd>은 요소 목록을 열어 링크 · 제목 · 폼 필드 · 버튼 · 랜드마크를
        종류별로 보여 줍니다.
      </>
    ),
    settingsCaption: '환경표에 적어 둘 탐색 모드 설정',
    settingsHead: ['설정 이름', '하는 일', '결과에 주는 영향'],
    settings: [
      [
        'Automatic focus mode for focus changes',
        '초점이 바뀔 때 포커스 모드로 들어가게 함',
        '꺼져 있으면 Tab으로 입력란에 가도 탐색 모드에 남아, 글자가 입력되지 않을 수 있음',
      ],
      [
        'Automatic focus mode for caret movement',
        '화살표 키로 움직일 때 포커스 모드에 들어가고 나오게 함',
        '켜져 있으면 화살표로 읽다가 입력란에서 모드가 바뀜',
      ],
      [
        'Audio indication of Focus and Browse modes',
        '모드가 바뀔 때 말 대신 소리로 알림',
        '모드 전환을 무엇으로 알았는지가 달라짐',
      ],
      [
        'Trap non-command gestures from reaching the document',
        'NVDA 명령이 아닌 키가 문서에 닿지 않게 막음. 가이드에는 기본으로 켜져 있다고 적혀 있음',
        '탐색 모드에서 누른 글자 키가 페이지의 단축키로 가는지가 달라짐',
      ],
    ],
    after:
      '이 설정들은 과업을 위해 바꾸라는 것이 아닙니다. 지금 값을 적어 두어야, 나중에 “키가 페이지에 가지 않았다”는 결과를 설정 때문인지 페이지 때문인지 가릴 수 있습니다. 위 네 설정 가운데 앞의 셋은 가이드에 기본값이 적혀 있지 않으므로 자신의 화면에서 읽어 적습니다.',
  },
  en: {
    predict: (
      <>
        Predict first. While reading a web page, does pressing <Kbd>H</Kbd> type the letter h, or go
        to the next heading?
      </>
    ),
    answer:
      'It depends on the current mode. NVDA handles web documents in two modes. In browse mode you read the document like text with the arrow keys, and single letters are navigation commands. In focus mode almost all keys are passed to the control.',
    caption: 'What the same key does in the two modes',
    head: ['Key', 'Browse mode', 'Focus mode'],
    rows: [
      [<Kbd key="k">H</Kbd>, 'Goes to the next heading', 'The letter is typed into the control'],
      [
        <>
          <Kbd>↑</Kbd> / <Kbd>↓</Kbd>
        </>,
        'Reads the document line by line',
        'The control receives it, for example moving through combobox suggestions',
      ],
      [
        <Kbd key="k">Esc</Kbd>,
        'The mode stays. Check yourself whether the page receives it',
        'Returns to browse mode if focus mode was switched to automatically',
      ],
      [
        <>
          <Kbd>Tab</Kbd> / <Kbd>Shift</Kbd>+<Kbd>Tab</Kbd>
        </>,
        'Goes to the next or previous focusable element. Switches to focus mode automatically if that control needs it',
        'Goes to the next or previous focusable element',
      ],
    ],
    switchTitle: 'How the mode changes',
    switches: [
      <>
        Automatically: in browse mode, reaching a control that needs focus mode, such as a text
        field, with <Kbd>Tab</Kbd> or a click switches the mode.
      </>,
      <>
        On the control: after reaching such a control in browse mode, <Kbd>Enter</Kbd> or{' '}
        <Kbd>Space</Kbd> switches to focus mode.
      </>,
      <>
        Manually: <Kbd>NVDA</Kbd>+<Kbd>Space</Kbd> toggles between the two. Focus mode you forced
        stays until you change it again.
      </>,
    ],
    nav: (
      <>
        Single letters in browse mode: <Kbd>H</Kbd> heading, <Kbd>D</Kbd> landmark, <Kbd>K</Kbd>{' '}
        link, <Kbd>F</Kbd> form field, <Kbd>E</Kbd> edit field, <Kbd>B</Kbd> button, <Kbd>X</Kbd>{' '}
        checkbox, <Kbd>C</Kbd> combo box. Adding <Kbd>Shift</Kbd> goes to the previous one.{' '}
        <Kbd>NVDA</Kbd>+<Kbd>F7</Kbd> opens the elements list, which shows links, headings, form
        fields, buttons, and landmarks by type.
      </>
    ),
    settingsCaption: 'Browse mode settings to write in the environment table',
    settingsHead: ['Setting name', 'What it does', 'How it affects results'],
    settings: [
      [
        'Automatic focus mode for focus changes',
        'Lets focus mode be invoked when focus changes',
        'When off, you may stay in browse mode after tabbing to a field, and letters may not be typed',
      ],
      [
        'Automatic focus mode for caret movement',
        'Lets NVDA enter and leave focus mode when using arrow keys',
        'When on, the mode changes at a field while you read with the arrows',
      ],
      [
        'Audio indication of Focus and Browse modes',
        'Plays sounds instead of speaking when the mode switches',
        'Changes how you came to know about a mode switch',
      ],
      [
        'Trap non-command gestures from reaching the document',
        'Keeps keys that are not NVDA commands from reaching the document. The guide says it is enabled by default',
        'Changes whether a letter pressed in browse mode goes to the page’s shortcuts',
      ],
    ],
    after:
      'These settings are not to be changed for the task. Writing down the current values lets you tell later whether “the key did not reach the page” came from a setting or from the page. The guide does not state defaults for the first three, so read them from your own screen.',
  },
};

export const ModesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.modes.id}>
      <DocH2 {...toc.modes} />
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        <strong className="text-text-default">{c.switchTitle}</strong>
      </p>
      <ul>
        {c.switches.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <p>{c.nav}</p>
      <DocTable caption={c.settingsCaption} head={c.settingsHead} rows={c.settings} />
      <p>{c.after}</p>
    </section>
  );
};
