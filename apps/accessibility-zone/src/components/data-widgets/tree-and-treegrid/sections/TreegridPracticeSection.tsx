import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { SessionTreegridDemo } from '../demos/SessionTreegridDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro: '지역 둘과 그 아래 회차 열여섯 개를 네 열로 보여 주는 treegrid입니다.',
    steps: [
      'Tab으로 들어갑니다. 첫 지역 행의 첫 칸에서 시작합니다.',
      '오른쪽 화살표를 누릅니다. 행이 펼쳐지지 않고 옆 칸으로 갑니다. Home으로 첫 칸에 돌아옵니다.',
      'Enter를 눌러 펼칩니다. 관찰 값에서 문서에 있는 행의 수가 늘어난 것을 확인합니다.',
      '아래 화살표로 회차 행에 내려가 End로 좌석 칸까지 간 뒤, 같은 열에서 위아래로 움직여 좌석을 견줍니다.',
      '지역 행의 첫 칸으로 돌아가 Enter로 접습니다. 초점은 그 칸에 남습니다.',
    ],
    after:
      '위 tree와 견주어 보세요. tree에서는 회차 하나가 이름 하나였고, 여기서는 회차마다 열 헤더가 붙은 칸이 넷입니다. 열을 읽을 필요가 없다면 tree가 더 단순합니다.',
  },
  en: {
    intro: 'A treegrid showing two regions and the sixteen sessions under them in four columns.',
    steps: [
      'Tab in. It starts on the first cell of the first region row.',
      'Press Right Arrow. The row does not expand; focus goes to the next cell. Return to the first cell with Home.',
      'Press Enter to expand. In the observed values, confirm the number of rows in the document grew.',
      'Go down to a session row with Down Arrow, go to the seats cell with End, then move up and down in the same column to compare seats.',
      'Return to the first cell of the region row and collapse with Enter. Focus stays on that cell.',
    ],
    after:
      'Compare it with the tree above. In the tree a session was one name; here each session is four cells with column headers. If columns need not be read, the tree is simpler.',
  },
};

export const TreegridPracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.treegridPractice.id}>
      <DocH2 {...toc.treegridPractice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <SessionTreegridDemo />
      <p>{c.after}</p>
    </section>
  );
};
