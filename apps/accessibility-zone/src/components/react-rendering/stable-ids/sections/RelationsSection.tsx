import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const bad = {
  ko: `// id를 손으로 한 번 적었다. 한 번 그릴 때는 문제가 없다
const SeatEditor = ({ session }) => (
  <>
    <label htmlFor="seats">{session} 좌석</label>
    <input id="seats" aria-describedby="seats-hint" />
    <p id="seats-hint">1 이상의 숫자로 적습니다.</p>
  </>
);

// 두 번 그리면 문서에 id="seats"가 둘이다
<SeatEditor session="S17" />
<SeatEditor session="S18" />`,
  en: `// The id is written by hand once. Rendered once, nothing is wrong
const SeatEditor = ({ session }) => (
  <>
    <label htmlFor="seats">{session} seats</label>
    <input id="seats" aria-describedby="seats-hint" />
    <p id="seats-hint">Write a number of 1 or more.</p>
  </>
);

// Rendered twice, the document has two id="seats"
<SeatEditor session="S17" />
<SeatEditor session="S18" />`,
};

const content = {
  ko: {
    intro:
      '과업은 가상의 회차 S17과 S18의 좌석 편집기를 한 화면에 나란히 그리는 것입니다. 라벨과 입력을 잇는 for, 안내와 오류를 잇는 aria-describedby는 모두 id로 상대를 찾습니다. 이 관계 자체는 ',
    introMid: '와 ',
    introEnd:
      '에서 다뤘습니다. 여기서는 같은 컴포넌트를 여러 번 그릴 때 그 id가 어떻게 되는지를 봅니다.',
    predict:
      '먼저 예상해 보세요. 아래 컴포넌트를 두 번 그린 뒤 “S18 좌석” 라벨을 누르면 초점은 어느 입력으로 갈까요?',
    badLabel: '한 번만 그릴 때만 맞는 id (실행하지 않는 예)',
    answer:
      'id는 문서에서 하나뿐이어야 합니다. 같은 id가 둘이면 for와 aria-describedby는 대개 문서에서 먼저 나오는 요소를 찾습니다. 그래서 “S18 좌석” 라벨이 S17의 입력에 붙고, S18의 입력은 이름과 안내를 잃을 수 있습니다. 눈으로는 두 편집기가 멀쩡해 보입니다.',
    caption: '반복해서 그릴 때 생기는 네 가지 어긋남',
    head: ['어긋남', '사용자가 겪는 일', '확인하는 법'],
    rows: [
      [
        '중복 id',
        '라벨이나 안내가 다른 편집기의 것으로 읽힘',
        '문서에서 같은 id를 가진 요소 수 세기',
      ],
      [
        '다른 입력으로 가는 라벨',
        '라벨을 눌렀는데 엉뚱한 칸에 초점',
        '라벨을 눌러 초점이 가는 칸 보기',
      ],
      [
        '없는 요소를 가리키는 참조',
        '안내나 오류가 읽히지 않음',
        '참조하는 id마다 요소가 있는지 찾기',
      ],
      [
        '지운 뒤에 남은 오류',
        '고친 칸이나 다른 칸이 오류로 남음',
        '오류 표시와 참조가 같은 칸에 있는지 보기',
      ],
    ],
  },
  en: {
    intro:
      'The task is to render seat editors for the fictional sessions S17 and S18 side by side. The for that ties a label to a field and the aria-describedby that ties a hint and an error both find their partner by id. The relationships themselves were covered in ',
    introMid: ' and ',
    introEnd:
      '. Here you look at what happens to those ids when the same component is rendered many times.',
    predict:
      'Predict first. After rendering the component below twice, which field gets focus when you press the “S18 seats” label?',
    badLabel: 'IDs that are right only when rendered once (not run)',
    answer:
      'An id must be unique in the document. With two of the same id, for and aria-describedby usually find the element that comes first in the document. So the “S18 seats” label attaches to the S17 field, and the S18 field may lose its name and hint. Both editors look fine to the eye.',
    caption: 'Four mismatches that appear with repeated rendering',
    head: ['Mismatch', 'What the user experiences', 'How to check'],
    rows: [
      [
        'Duplicate id',
        'A label or hint is read as another editor’s',
        'Count elements with the same id in the document',
      ],
      [
        'A label going to another field',
        'Pressing the label focuses the wrong field',
        'Press the label and see which field takes focus',
      ],
      [
        'A reference to a missing element',
        'The hint or error is not read',
        'Look up an element for every referenced id',
      ],
      [
        'An error left after removal',
        'A fixed field or another field stays in error',
        'Check the error mark and reference are on the same field',
      ],
    ],
  },
};

export const RelationsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.relations.id}>
      <DocH2 {...toc.relations} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="basic-forms" />
        {c.introMid}
        <PageLink locale={locale} id="html-name-sources" />
        {c.introEnd}
      </p>
      <p>{c.predict}</p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
    </section>
  );
};
