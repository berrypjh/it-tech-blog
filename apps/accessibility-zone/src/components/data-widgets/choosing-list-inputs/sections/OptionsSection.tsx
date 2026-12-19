import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const bad = {
  ko: `<ul role="listbox" aria-label="행사장">
  <li role="option" aria-selected="false">
    A홀
    <a href="/venues/a">약도</a>
    <button type="button">삭제</button>
  </li>
</ul>`,
  en: `<ul role="listbox" aria-label="Venues">
  <li role="option" aria-selected="false">
    Hall A
    <a href="/venues/a">Map</a>
    <button type="button">Delete</button>
  </li>
</ul>`,
};

const good = {
  ko: `<ul role="listbox" aria-label="행사장">
  <li role="option" aria-selected="true">A홀</li>
  <li role="option" aria-selected="false">B홀</li>
</ul>
<button type="button">선택한 행사장 삭제</button>
<a href="/venues">행사장 약도 모아 보기</a>`,
  en: `<ul role="listbox" aria-label="Venues">
  <li role="option" aria-selected="true">Hall A</li>
  <li role="option" aria-selected="false">Hall B</li>
</ul>
<button type="button">Delete selected venues</button>
<a href="/venues">See all venue maps</a>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        항목마다 “약도” 링크나 “삭제” 버튼을 달고 싶어지면 listbox가 맞는지 다시 봅니다.{' '}
        <code>option</code>은 이름과 선택 상태만 전하는 역할이고, 그 안의 요소는 따로 전달되지
        않습니다. 보조기술 사용자에게 option 안의 링크와 버튼은 글자의 일부로만 들리고, listbox는
        Tab 순서에 한 번만 들어가므로 키보드로도 닿을 수 없습니다(
        <PageLink locale={locale} id="composite-focus" />
        ).
      </>
    ),
    badLabel: 'option 안에 링크와 버튼을 넣은 코드',
    fix: '고치는 길은 둘입니다. 선택한 항목에 적용하는 조작을 목록 밖에 따로 두거나, 항목마다 여러 조작이 꼭 필요하다면 listbox가 아니라 행마다 링크와 버튼을 가진 일반 목록이나 표로 만듭니다.',
    goodLabel: '조작을 목록 밖으로 뺀 코드',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        When each item starts to want a “Map” link or a “Delete” button, check again whether a
        listbox fits. An <code>option</code> is a role that conveys only a name and a selected
        state, and elements inside it are not conveyed on their own. To assistive technology users,
        a link or button inside an option is heard only as part of the text, and since a listbox
        enters the Tab order once, the keyboard cannot reach them either (
        <PageLink locale={locale} id="composite-focus" />
        ).
      </>
    ),
    badLabel: 'Code with a link and a button inside an option',
    fix: 'There are two ways to fix it. Put the action that applies to the selected items outside the list, or, if each item truly needs several actions, build not a listbox but a plain list or table whose rows hold links and buttons.',
    goodLabel: 'Code with the actions moved outside the list',
  },
};

export const OptionsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.options.id}>
      <DocH2 {...toc.options} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <p>{c.fix}</p>
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
    </section>
  );
};
