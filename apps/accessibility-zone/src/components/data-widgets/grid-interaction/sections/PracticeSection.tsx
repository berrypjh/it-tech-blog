import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { EditGridDemo } from '../demos/EditGridDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '회차 다섯 개의 편집 격자입니다. 조작할 때마다 관찰 값에서 활성 셀, Tab 정지의 수, 정렬과 선택이 어떻게 달라지는지 봅니다.',
    steps: [
      'Tab으로 격자에 들어갑니다. “회차” 정렬 버튼에서 시작합니다. 아래 화살표와 오른쪽 화살표로 S17의 좌석 칸까지 갑니다.',
      'Enter를 눌러 편집하고, 값을 바꾼 뒤 Escape를 누릅니다. 12가 그대로이고 초점이 그 칸에 있습니다.',
      'F2로 다시 편집해 “abc”를 넣고 Enter를 누릅니다. 이유가 나오고 편집이 유지됩니다. 15로 고쳐 Enter를 누릅니다.',
      'Ctrl+Home으로 헤더에 간 뒤 “좌석” 정렬 버튼에서 Enter를 누릅니다. 초점은 버튼에 남고 aria-sort가 옮겨집니다.',
      '아래 화살표로 내려가 행의 순서가 바뀐 것을 확인하고, Home으로 가서 Space로 행을 고릅니다.',
      'End로 가서 “삭제”를 누릅니다. 초점이 다음 행의 삭제 버튼으로 갑니다. 마지막 행까지 지우면 “처음 상태로”로 갑니다.',
      'Tab으로 나갔다가 Shift+Tab으로 돌아와, 마지막으로 있던 칸에서 다시 시작하는지 봅니다.',
    ],
    after:
      '좁은 화면에서는 격자가 옆으로 스크롤됩니다. 초점을 받은 칸은 브라우저가 보이는 범위로 스크롤합니다. 확대하거나 320 CSS 픽셀 폭에서 활성 칸이 가려지지 않는지는 실제 화면에서 확인합니다.',
  },
  en: {
    intro:
      'An editable grid of five sessions. On each action, see in the observed values how the active cell, the number of Tab stops, sorting, and selection change.',
    steps: [
      'Tab into the grid. It starts on the “Session” sort button. Go to the seats cell of S17 with Down Arrow and Right Arrow.',
      'Press Enter to edit, change the value, and press Escape. The 12 is unchanged and focus is on that cell.',
      'Edit again with F2, type “abc”, and press Enter. A reason appears and editing stays. Fix it to 15 and press Enter.',
      'Go to the header with Ctrl+Home, then press Enter on the “Seats” sort button. Focus stays on the button and aria-sort moves.',
      'Go down with Down Arrow to see the row order changed, go to the start with Home, and select the row with Space.',
      'Go to the end with End and press “Delete”. Focus goes to the next row’s delete button. Deleting through the last row sends it to “Reset”.',
      'Tab out and return with Shift+Tab to see it start again at the cell it was last on.',
    ],
    after:
      'On a narrow screen the grid scrolls sideways. The browser scrolls the focused cell into view. Check on a real screen that the active cell is not covered when zoomed or at 320 CSS pixels wide.',
  },
};

export const PracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.practice.id}>
      <DocH2 {...toc.practice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <EditGridDemo />
      <p>{c.after}</p>
    </section>
  );
};
