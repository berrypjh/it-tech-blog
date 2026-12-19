import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '회차마다 지역 · 행사장 · 날짜 · 좌석 수가 있는 자료가 있습니다. 이 자료로 무엇을 하느냐에 따라 구조가 달라집니다. 구조마다 Tab이 멈추는 횟수와 화살표의 주인이 다르기 때문입니다.',
    caption: '같은 회차 자료의 세 작업과 구조 (교육 예시)',
    head: ['사용자 작업', '구조', 'Tab이 멈추는 곳', '화살표 키'],
    rows: (locale: Locale) => [
      [
        '회차를 읽고 견준다. 정렬해 볼 수도 있다',
        <>
          네이티브 table (<PageLink key="a" locale={locale} id="data-tables" />)
        </>,
        '표 안의 링크와 버튼마다',
        '브라우저와 보조기술의 것. 작성자가 맡지 않는다',
      ],
      [
        '셀을 오가며 좌석 수를 고치고 행을 고른다',
        'grid',
        '격자에 한 번',
        '작성자가 구현한다. 셀에서 셀로 옮긴다',
      ],
      [
        '지역 아래 회차를 펼치고 여러 열을 읽는다',
        'treegrid',
        '격자에 한 번',
        '작성자가 구현한다. 셀 이동에 펼침과 접힘이 더해진다',
      ],
    ],
    after:
      '아래로 갈수록 작성자가 구현하고 검증할 키가 늘어납니다. 그리고 grid와 treegrid 안에서는 스크린 리더의 표 읽기 명령 대신 작성자의 키가 쓰이는 일이 많습니다. 위 칸으로 끝나는 작업을 아래 칸으로 만들지 않습니다.',
  },
  en: {
    intro:
      'There is data where each session has a region, a venue, a date, and a seat count. The structure differs by what is done with it, because each structure differs in how many times Tab stops and in who owns the arrow keys.',
    caption: 'Three tasks on the same session data and their structures (teaching example)',
    head: ['User task', 'Structure', 'Where Tab stops', 'Arrow keys'],
    rows: (locale: Locale) => [
      [
        'Read and compare sessions, perhaps sorting them',
        <>
          Native table (<PageLink key="a" locale={locale} id="data-tables" />)
        </>,
        'On each link and button in the table',
        'Belong to the browser and assistive technology; the author does not handle them',
      ],
      [
        'Move among cells to correct seat counts and select rows',
        'grid',
        'Once on the grid',
        'Implemented by the author; move from cell to cell',
      ],
      [
        'Expand sessions under a region and read several columns',
        'treegrid',
        'Once on the grid',
        'Implemented by the author; expanding and collapsing are added to cell movement',
      ],
    ],
    after:
      'Going down, the author has more keys to implement and verify. And inside a grid or treegrid, the author’s keys are often used in place of a screen reader’s table reading commands. Do not build with a lower row a task that an upper row finishes.',
  },
};

export const TasksSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.tasks.id}>
      <DocH2 {...toc.tasks} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <p>{c.after}</p>
    </section>
  );
};
