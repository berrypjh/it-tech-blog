import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        <PageLink locale={locale} id="composite-focus" />
        에서 만든 단일 선택 목록은 화살표로 움직여도 선택이 따라오지 않았습니다. 그때 나눈 값을
        여기서 다시 씁니다. listbox에는 서로 다른 값이 셋 있고, 하나를 바꿀 때 나머지가 함께
        바뀌어야 하는지는 작성자가 정합니다.
      </>
    ),
    caption: 'listbox가 가진 세 값',
    head: ['값', '뜻', 'DOM에서 읽는 곳'],
    rows: [
      ['DOM 포커스', '키 입력을 받는 요소', 'document.activeElement'],
      [
        '활성 항목',
        '화살표가 가리키는 항목. 다음 키가 여기서 출발한다',
        'roving이면 포커스를 가진 option, aria-activedescendant면 그 속성이 가리키는 ID',
      ],
      ['선택', '사용자가 고른 값. 하나이거나 여럿', 'option의 aria-selected'],
    ],
    after:
      '단일 선택에서는 초점을 옮길 때 선택도 함께 옮기는 방식이 허용됩니다(APG는 선택 사항으로 둡니다). 다중 선택에서는 그렇게 하면 이동만으로 고른 것이 바뀌므로, 이동과 선택을 나눕니다.',
    note: (
      <>
        <code>aria-activedescendant</code> 방식에서 option은 DOM 포커스를 받지 않습니다. 포커스는
        listbox에 그대로 있고 속성이 ID로 항목을 가리킬 뿐입니다. 그래서 “option에 포커스가 갔다”가
        아니라 “option이 활성 항목이 되었다”고 적습니다. 이 페이지의 실습은 roving tabindex를 쓰므로
        포커스가 실제로 option에 있습니다.
      </>
    ),
  },
  en: {
    intro: (locale: Locale) => (
      <>
        In the single-select list built in <PageLink locale={locale} id="composite-focus" />,
        selection did not follow when you moved with the arrow keys. The values separated there are
        used again here. A listbox has three different values, and whether changing one should
        change the others is the author’s decision.
      </>
    ),
    caption: 'Three values a listbox holds',
    head: ['Value', 'Meaning', 'Where to read it in the DOM'],
    rows: [
      ['DOM focus', 'The element that receives key input', 'document.activeElement'],
      [
        'Active option',
        'The option the arrow keys point at; the next key starts from here',
        'With roving, the option that has focus; with aria-activedescendant, the ID that attribute refers to',
      ],
      ['Selection', 'The value the user chose; one or several', 'aria-selected on the option'],
    ],
    after:
      'In single selection, moving selection along with focus is allowed (APG leaves it optional). In multiple selection that would change what was chosen just by moving, so moving and selecting are separated.',
    note: (
      <>
        With <code>aria-activedescendant</code>, an option does not receive DOM focus. Focus stays
        on the listbox and the attribute only refers to an option by ID. So write “the option became
        the active option”, not “focus moved to the option”. The exercise on this page uses roving
        tabindex, so focus really is on an option.
      </>
    ),
  },
};

export const SeparateSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.separate.id}>
      <DocH2 {...toc.separate} />
      <p>{c.intro(locale)}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="note">{c.note}</Callout>
    </section>
  );
};
