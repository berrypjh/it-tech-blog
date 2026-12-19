import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '같은 “행사장 고르기”라도 요구가 달라지면 답이 달라집니다. 아래 표는 세 요구를 네 가지 질문으로 견줍니다. 글자를 편집할 수 있는가, 목록에 없는 값을 직접 넣을 수 있는가, 값이 언제 확정되는가, 그리고 터치 화면에서 치르는 비용입니다.',
    caption: '행사장 고르기의 세 요구와 선택 (교육 예시)',
    head: ['요구', '선택', '편집 · 직접 입력', '확정 방식', '모바일 비용'],
    rows: (locale: Locale) => [
      [
        '행사장 다섯 곳 가운데 하나',
        '네이티브 select',
        '편집 없음. 목록의 값만',
        '값을 바꾸는 순간 확정',
        '낮음. 운영체제의 선택 화면이 열린다',
      ],
      [
        '여러 행사장을 고르고, 고른 것이 항상 보여야 한다',
        <>
          checkbox 묶음(
          <PageLink key="a" locale={locale} id="selection-controls" />
          ). 좁은 자리에 스크롤 목록으로 두어야 하면 다중 선택 listbox
        </>,
        '편집 없음. 목록의 값만',
        '항목마다 따로 켜고 끈다',
        'checkbox는 낮음. listbox는 키 계약을 터치로 옮길 수 없어 누르기로 대신해야 한다',
      ],
      [
        '수백 곳 가운데 이름으로 찾아 하나',
        'combobox (입력 + 후보 목록)',
        '글자를 편집한다. 목록에 없는 값을 받을지는 따로 정한다',
        '후보를 가리킨 뒤 명시적으로 확정',
        '높음. 가상 키보드가 후보를 가리고, 한글 조합과 후보 갱신이 겹친다',
      ],
    ],
    after:
      '표에서 아래로 갈수록 작성자가 구현하고 검증할 것이 늘어납니다. 위 칸으로 풀 수 있는 요구를 아래 칸으로 만들지 않습니다. 값이 스무 개쯤으로 늘어도 먼저 select에 optgroup으로 묶는 것을 검토합니다.',
  },
  en: {
    intro:
      'Even for the same “choose a venue”, a different need gives a different answer. The table compares three needs by four questions: whether text can be edited, whether a value not in the list can be entered, when the value is committed, and what it costs on a touch screen.',
    caption: 'Three needs for choosing a venue and the choices (teaching example)',
    head: ['Need', 'Choice', 'Editing and free entry', 'How it commits', 'Mobile cost'],
    rows: (locale: Locale) => [
      [
        'One of five venues',
        'Native select',
        'No editing; only values in the list',
        'Committed the moment the value changes',
        'Low: the operating system’s picker opens',
      ],
      [
        'Choose several venues, with the chosen ones always visible',
        <>
          A group of checkboxes (
          <PageLink key="a" locale={locale} id="selection-controls" />
          ); a multi-select listbox if it must be a scrolling list in a small space
        </>,
        'No editing; only values in the list',
        'Each item is turned on and off separately',
        'Low for checkboxes. A listbox’s key contract does not carry over to touch, so pressing has to stand in',
      ],
      [
        'One of hundreds, found by name',
        'Combobox (an input plus a list of suggestions)',
        'Text is edited; whether to accept a value not in the list is decided separately',
        'Committed explicitly after pointing at a suggestion',
        'High: the virtual keyboard covers suggestions, and Hangul composition overlaps with suggestion updates',
      ],
    ],
    after:
      'Going down the table, the author has more to implement and verify. Do not build with a lower row a need that an upper row solves. Even when values grow to twenty or so, first consider grouping them with optgroup in a select.',
  },
};

export const VariationsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.variations.id}>
      <DocH2 {...toc.variations} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <p>{c.after}</p>
    </section>
  );
};
