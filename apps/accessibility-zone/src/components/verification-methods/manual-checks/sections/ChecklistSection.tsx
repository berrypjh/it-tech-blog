import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const related = [
  'contrast-conditions',
  'focus-visibility',
  'forced-colors',
  'text-spacing',
  'motion-and-updates',
  'image-alternatives',
  'target-size-and-cancel',
  'shadow-dom-boundaries',
];

const content = {
  ko: {
    intro: [
      '점검 대상은 ',
      '의 음소거 버튼입니다. 표의 한 줄이 점검 하나이고, 마지막 칸은 비어 있습니다. 직접 해 본 뒤에 본 것을 적습니다.',
    ],
    caption: '음소거 버튼의 수동 점검표',
    head: ['점검', '시작 상태', '조작', '볼 곳', '기대', '반례', '복구', '실제 기록'],
    blank: '(직접 적기)',
    rows: [
      [
        '글자 200%',
        '브라우저 기본 글자 크기, 확대 100%',
        '글자 크기를 200%까지 키움',
        '버튼 라벨과 상태 문구',
        '잘리거나 겹치지 않고 다 읽힘',
        '라벨이 버튼 밖으로 넘치거나 잘림',
        '고정 높이와 말줄임을 걷고 줄바꿈을 허용',
      ],
      [
        '리플로',
        '폭 1280 CSS 픽셀 창, 확대 100%',
        '400%까지 확대',
        'main 영역의 스크롤 방향, 실습 틀',
        '세로 스크롤만으로 버튼과 상태 문구에 닿음',
        '버튼이 화면 밖에 있어 가로로 밀어야 보임',
        '고정 폭을 걷고 줄바꿈되는 배치로 바꿈',
      ],
      [
        '가림',
        '400% 확대한 상태',
        'Tab으로 버튼까지 이동',
        '초점을 받은 버튼의 위치',
        '버튼이 고정 영역에 가려지지 않고 보임',
        '머리말 뒤에 숨어 어디에 있는지 모름',
        '스크롤 여백을 주거나 고정 영역의 높이를 줄임',
      ],
      [
        '대비',
        '라이트 테마와 다크 테마 각각, 두 상태 각각',
        '테마를 바꾸고 버튼을 누름',
        '라벨 글자와 배경, 눌림을 알리는 테두리',
        '측정 도구로 읽은 실제 색이 기준을 만족',
        '한 테마의 눌린 상태에서만 테두리가 흐림',
        '그 상태의 색을 테마 토큰으로 바꿈',
      ],
      [
        '포커스 표시',
        '두 테마 각각',
        'Tab으로 버튼에 도달',
        '버튼 둘레의 표시',
        '어느 요소에 있는지 보이고 가려지지 않음',
        '표시가 없거나 배경과 구별되지 않음',
        '전역 포커스 스타일을 덮은 규칙을 걷음',
      ],
      [
        '강제 색',
        '운영체제의 고대비 설정을 켬',
        '버튼을 눌러 두 상태를 봄',
        '눌림과 안 눌림의 구별, 상태 문구',
        '색이 바뀌어도 두 상태가 구별됨',
        '배경색으로만 구별해 차이가 사라짐',
        '테두리 · 굵기 · 문구로도 상태를 드러냄',
      ],
      [
        '모션 축소',
        '이 사이트의 모션 설정과 운영체제 설정 각각',
        '설정을 켜고 버튼을 누름',
        '전환 효과와 상태 문구',
        '움직임이 줄고 정보는 그대로 남음',
        '한쪽 설정만 반영되거나 문구까지 사라짐',
        '두 설정 모두에서 효과를 줄이는 규칙을 둠',
      ],
      [
        '긴 문구와 글자 간격',
        '언어를 영어로 바꾸고 글자 간격을 넓힘',
        '버튼과 상태 문구를 읽음',
        '라벨의 줄바꿈',
        '더 긴 라벨도 다 보임',
        '말줄임으로 뒷부분이 사라짐',
        '줄바꿈을 허용하고 최소 폭을 걷음',
      ],
      [
        '터치와 포인터 취소',
        '실제 터치 기기',
        '버튼을 누른 채 밖으로 끌고 뗌',
        'aria-pressed와 상태 문구',
        '바뀌지 않음. 버튼 위에서 떼면 한 번 바뀜',
        '누르는 순간에 바뀌어 취소할 수 없음',
        '누를 때가 아니라 click에서 처리',
      ],
      [
        '이름의 의미',
        '버튼의 이름을 소리 내어 읽음',
        '화면을 보지 않고 이름만 들음',
        '이름이 가리키는 대상과 동작',
        '어느 회차의 무엇을 하는 버튼인지 알 수 있음',
        '“버튼”이나 아이콘 파일 이름처럼 뜻이 없음',
        '대상과 동작을 담은 보이는 라벨로 바꿈',
      ],
    ],
    after:
      '마지막 줄은 규칙 검사가 답하지 못하는 대표적인 예입니다. 이름 규칙은 이름이 비어 있지 않은지만 보고, 그 이름이 뜻이 통하는지는 사람이 판단합니다. 그림의 대체 텍스트도 같습니다.',
    relatedIntro: '각 점검의 원리는 앞 장에서 다뤘습니다.',
  },
  en: {
    intro: [
      'The target is the mute button in ',
      '. Each row is one check, and the last cell is empty. Do it yourself, then write what you saw.',
    ],
    caption: 'A manual checklist for the mute button',
    head: [
      'Check',
      'Starting state',
      'Action',
      'Where to look',
      'Expected',
      'Counterexample',
      'Recovery',
      'Actual record',
    ],
    blank: '(write here)',
    rows: [
      [
        'Text at 200%',
        'Browser default text size, zoom 100%',
        'Resize text up to 200%',
        'The button label and the state text',
        'Everything reads without being cut off or overlapping',
        'The label overflows the button or is cut off',
        'Remove fixed heights and truncation and allow wrapping',
      ],
      [
        'Reflow',
        'A window 1280 CSS pixels wide, zoom 100%',
        'Zoom up to 400%',
        'Scroll direction of the main area, the exercise frame',
        'The button and the state text are reached with vertical scrolling only',
        'The button is off screen and needs sideways scrolling',
        'Remove fixed widths and use a layout that wraps',
      ],
      [
        'Covering',
        'Zoomed to 400%',
        'Move to the button with Tab',
        'Position of the focused button',
        'The button is visible, not covered by a fixed area',
        'It hides behind the header and cannot be found',
        'Add scroll padding or reduce the height of the fixed area',
      ],
      [
        'Contrast',
        'Light and dark themes, each of the two states',
        'Switch theme and press the button',
        'Label text and background, the border that marks pressed',
        'The real colors read with a measuring tool meet the criterion',
        'The border is faint only in the pressed state of one theme',
        'Replace that state’s color with a theme token',
      ],
      [
        'Focus indication',
        'Each of the two themes',
        'Reach the button with Tab',
        'The indicator around the button',
        'You can see which element has focus, and it is not covered',
        'No indicator, or it cannot be told from the background',
        'Remove the rule that overrides the global focus style',
      ],
      [
        'Forced colors',
        'Turn on the operating system’s high contrast setting',
        'Press the button to see both states',
        'Telling pressed from not pressed, the state text',
        'The two states can be told apart even with colors replaced',
        'Only the background color differs, so the difference disappears',
        'Show the state by border, weight, and text as well',
      ],
      [
        'Reduced motion',
        'This site’s motion setting and the operating system setting, each',
        'Turn the setting on and press the button',
        'Transition effects and the state text',
        'Movement is reduced and the information stays',
        'Only one setting is honored, or the text disappears too',
        'Add rules that reduce effects under both settings',
      ],
      [
        'Long text and letter spacing',
        'Switch the language to English and widen letter spacing',
        'Read the button and the state text',
        'Wrapping of the label',
        'The longer label is fully visible',
        'Truncation hides the end',
        'Allow wrapping and remove the minimum width',
      ],
      [
        'Touch and pointer cancellation',
        'A real touch device',
        'Press the button, drag off it, and release',
        'aria-pressed and the state text',
        'No change. Releasing on the button changes it once',
        'It changes at the moment of pressing and cannot be cancelled',
        'Handle it on click, not on press',
      ],
      [
        'Meaning of the name',
        'Read the button’s name aloud',
        'Hear only the name without looking at the screen',
        'The target and action the name points to',
        'You can tell which session it is and what the button does',
        'It carries no meaning, like “button” or an icon file name',
        'Change it to a visible label with the target and the action',
      ],
    ],
    after:
      'The last row is a typical example of what rule checks cannot answer. A name rule only looks at whether the name is non-empty; whether the name makes sense is a person’s judgment. The same holds for the text alternative of an image.',
    relatedIntro: 'The principle behind each check was covered in earlier chapters.',
  },
};

export const ChecklistSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.checklist.id}>
      <DocH2 {...toc.checklist} />
      <p>
        {c.intro[0]}
        <PageLink locale={locale} id="behavior-tests" hash="path-practice" />
        {c.intro[1]}
      </p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows.map((row) => [...row, c.blank])} />
      <p>{c.after}</p>
      <p>{c.relatedIntro}</p>
      <ul>
        {related.map((id) => (
          <li key={id}>
            <PageLink locale={locale} id={id} />
          </li>
        ))}
      </ul>
    </section>
  );
};
