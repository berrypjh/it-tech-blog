import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '격자에는 두 가지 상태가 있습니다. 이동하는 동안에는 격자가 화살표를 맡고, 편집하는 동안에는 입력 칸이 맡습니다. 두 상태 사이를 오가는 키를 정해 두지 않으면, 숫자를 고치려고 누른 왼쪽 화살표가 옆 칸으로 가 버립니다. 아래는 이 예제가 지원하는 키 전부입니다.',
    caption: '이 예제가 지원하는 키 (교육 예시)',
    head: ['상태', '키', '동작'],
    rows: [
      ['이동', '화살표', '한 칸 옮긴다. 가장자리에서 멈추고 돌아가지 않는다'],
      ['이동', 'Home · End', '그 행의 첫 칸 · 끝 칸'],
      ['이동', 'Ctrl+Home · Ctrl+End', '헤더 행의 첫 칸 · 마지막 행의 끝 칸'],
      ['이동', 'Tab · Shift+Tab', '격자를 떠난다. 가두지 않는다'],
      ['이동', '좌석 칸에서 Enter 또는 F2', '편집을 시작한다. 칸을 누르거나 터치해도 시작한다'],
      ['이동', '버튼 · 체크박스 칸에서 Enter · Space', '그 컨트롤이 실행된다. 격자는 맡지 않는다'],
      ['편집', '화살표 · Home · End · 글자 키', '입력 칸의 편집 키로 동작한다'],
      ['편집', 'Enter 또는 “확정” 버튼', '값이 올바르면 확정하고 그 칸으로 돌아간다'],
      ['편집', 'Escape 또는 “취소” 버튼', '고치던 값을 버리고 그 칸으로 돌아간다'],
      ['편집', 'Tab으로 칸을 떠남', '확정하지 않고 편집을 끝낸다'],
    ],
    invalid: (locale: Locale) => (
      <>
        올바르지 않은 값은 확정하지 않습니다. 편집을 유지한 채 이유를 입력 칸에 이어 알리고(
        <PageLink locale={locale} id="error-summary" />
        ), 사용자는 값을 고치거나 Escape로 원래 값을 되찾을 수 있습니다. 적은 값을 지우지 않고
        초점도 옮기지 않습니다.
      </>
    ),
    note: 'APG Grid 패턴은 Page Up · Page Down과 범위 선택 키도 적습니다. 이 예제는 행이 다섯 개라 구현하지 않았습니다. 구현하지 않은 키는 지원한다고 안내하지 않습니다.',
  },
  en: {
    intro:
      'A grid has two states. While moving, the grid owns the arrow keys; while editing, the input owns them. Unless the keys that switch between the two are settled, a Left Arrow pressed to fix a digit goes to the next cell. Below are all the keys this example supports.',
    caption: 'Keys this example supports (teaching example)',
    head: ['State', 'Key', 'Behavior'],
    rows: [
      ['Moving', 'Arrow keys', 'Move one cell; stop at the edges without wrapping'],
      ['Moving', 'Home and End', 'First and last cell of the row'],
      [
        'Moving',
        'Ctrl+Home and Ctrl+End',
        'First cell of the header row, last cell of the last row',
      ],
      ['Moving', 'Tab and Shift+Tab', 'Leave the grid; no trap'],
      [
        'Moving',
        'Enter or F2 on a seats cell',
        'Start editing; pressing or tapping the cell also starts it',
      ],
      [
        'Moving',
        'Enter and Space on a button or checkbox cell',
        'That control runs; the grid does not handle them',
      ],
      ['Editing', 'Arrow keys, Home, End, characters', 'Work as the input’s editing keys'],
      [
        'Editing',
        'Enter or the “Confirm” button',
        'If the value is valid, commit and return to the cell',
      ],
      ['Editing', 'Escape or the “Cancel” button', 'Discard the edit and return to the cell'],
      ['Editing', 'Leaving the cell with Tab', 'End editing without committing'],
    ],
    invalid: (locale: Locale) => (
      <>
        An invalid value is not committed. Editing stays, the reason is tied to the input (
        <PageLink locale={locale} id="error-summary" />
        ), and the user can fix the value or get the original back with Escape. What was typed is
        not erased and focus does not move.
      </>
    ),
    note: 'The APG Grid pattern also describes Page Up, Page Down, and range selection keys. This example has five rows and does not implement them. Do not advertise keys that are not implemented.',
  },
};

export const KeysSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.keys.id}>
      <DocH2 {...toc.keys} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.invalid(locale)}</p>
      <Callout variant="note">{c.note}</Callout>
    </section>
  );
};
