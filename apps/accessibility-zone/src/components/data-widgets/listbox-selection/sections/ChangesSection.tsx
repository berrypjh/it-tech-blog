import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '목록은 고정되어 있지 않습니다. 항목이 지워지고, 걸러지고, 하나만 남거나 비기도 합니다. 그때마다 선택을 유지할지 풀지를 미리 정해 두지 않으면, 화면에 보이지 않는 값이 제출되거나 고른 것이 말없이 사라집니다. 아래는 이 예제가 정한 기준입니다.',
    caption: '목록이 바뀔 때 이 예제의 기준 (교육 예시)',
    head: ['바뀐 것', '선택', '초점과 Tab이 멈출 자리'],
    rows: [
      [
        '거르기로 항목이 가려짐',
        '유지. 선택은 자료에 속한다. 보이지 않는 선택이 있다는 것을 목록 밖의 글로 항상 보여 준다',
        '보이는 항목 가운데 첫 선택 항목, 없으면 첫 항목',
      ],
      [
        '항목이 자료에서 지워짐',
        '그 항목의 선택은 해제. 없는 값을 선택으로 남기지 않는다',
        '지운 버튼에 그대로. 목록 안에서 지웠다면 다음 → 이전 항목 순서로 옮긴다',
      ],
      ['하나만 남음', '그대로', '화살표 · Home · End가 모두 그 항목에 머문다'],
      ['맞는 항목이 없음', '유지', '빈 listbox를 두지 않고 글로 알린다. Tab은 목록을 건너뛴다'],
    ],
    after: (locale: Locale) => (
      <>
        초점을 가진 요소가 없어질 때 어디로 옮기는지는{' '}
        <PageLink locale={locale} id="focus-return-paths" />
        에서 정한 순서를 그대로 씁니다. 이 실습에서는 거르기와 삭제가 모두 목록 밖의 컨트롤이라,
        초점을 가진 option이 사라지는 일이 없습니다.
      </>
    ),
    pitfall:
      '“결과 없음”이나 “불러오는 중” 같은 안내를 option으로 만들지 않습니다. 고를 수 없는 것이 선택지로 전해지고, 화살표가 그 위에 멈춥니다. 안내는 목록 밖의 글로 둡니다.',
  },
  en: {
    intro:
      'A list is not fixed. Options are removed, filtered, reduced to one, or emptied. Unless it is decided in advance whether selection is kept or released each time, a value not visible on screen gets submitted, or what was chosen disappears silently. Below are the criteria this example set.',
    caption: 'This example’s criteria when the list changes (teaching example)',
    head: ['What changed', 'Selection', 'Focus and where Tab stops'],
    rows: [
      [
        'Options hidden by the filter',
        'Kept. Selection belongs to the data. Text outside the list always shows that hidden selections exist',
        'The first selected option among the visible ones, otherwise the first option',
      ],
      [
        'An option removed from the data',
        'That option’s selection is released. A missing value is not left selected',
        'Stays on the delete button. If removed from inside the list, move to the next, then the previous option',
      ],
      ['Only one left', 'Unchanged', 'Arrow keys, Home, and End all stay on that option'],
      ['No option matches', 'Kept', 'No empty listbox is left; text tells it. Tab skips the list'],
    ],
    after: (locale: Locale) => (
      <>
        Where to move when the focused element disappears follows the order set in{' '}
        <PageLink locale={locale} id="focus-return-paths" />. In this exercise both filtering and
        deleting are controls outside the list, so the focused option never disappears.
      </>
    ),
    pitfall:
      'Do not make notices such as “no results” or “loading” into options. Something that cannot be chosen is conveyed as a choice, and the arrow keys stop on it. Keep notices as text outside the list.',
  },
};

export const ChangesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.changes.id}>
      <DocH2 {...toc.changes} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after(locale)}</p>
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
