import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '대안은 같은 기능에 닿는 다른 조작입니다. 결과가 같아야 하고, 한 번에 한 점만 누르는 것으로 끝나야 합니다. 쓸어 넘기기처럼 경로에 기대는 동작으로 끌기를 대신하지도 않습니다.',
    caption: '제스처와 그 단일 포인터 대안 (교육 예시)',
    head: ['원래 조작', '종류', '단일 포인터 대안'],
    rows: [
      ['지도를 두 손가락으로 벌려 확대', '다중 포인터 제스처', '확대 · 축소 버튼'],
      [
        '화면에 경로를 그려 구간 선택',
        '경로 기반 제스처',
        '시작 지점과 종료 지점을 차례로 눌러 선택',
      ],
      ['목록의 항목을 끌어 순서 바꾸기', '드래그', '항목마다 “위로” · “아래로” 버튼'],
      ['분할 막대를 끌어 폭 조절', '드래그', '폭을 늘리고 줄이는 버튼이나 값 입력 칸'],
    ],
    after: '분할 막대의 값과 버튼은 ',
    afterEnd: '에서 다뤘습니다. 이 페이지는 순서 바꾸기를 끝까지 만듭니다.',
  },
  en: {
    intro:
      'An alternative is a different operation that reaches the same function. The result has to be the same, and it has to finish by pressing one point at a time. A path-reliant movement such as swiping does not stand in for dragging either.',
    caption: 'Gestures and their single pointer alternatives (teaching example)',
    head: ['Original operation', 'Kind', 'Single pointer alternative'],
    rows: [
      ['Spreading two fingers to zoom a map', 'Multipoint gesture', 'Zoom in and zoom out buttons'],
      [
        'Drawing a path on screen to select a segment',
        'Path-based gesture',
        'Pressing a start point and then an end point',
      ],
      ['Dragging a list item to reorder', 'Dragging', '“Up” and “down” buttons on each item'],
      [
        'Dragging a splitter to resize',
        'Dragging',
        'Buttons that widen and narrow, or a value field',
      ],
    ],
    after: 'The splitter’s value and buttons were covered in ',
    afterEnd: '. This page builds reordering to the end.',
  },
};

export const AlternativesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.alternatives.id}>
      <DocH2 {...toc.alternatives} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        {c.after}
        <PageLink locale={locale} id="window-splitter" />
        {c.afterEnd}
      </p>
    </section>
  );
};
