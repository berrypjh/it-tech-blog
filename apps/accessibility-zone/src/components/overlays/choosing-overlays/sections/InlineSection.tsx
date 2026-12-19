import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        떠 있는 UI는 다른 내용을 가리고, 여는 조작과 닫는 조작, 닫은 뒤 돌아갈 자리라는 책임을 새로
        만듭니다. 본문에 그대로 둔 글에는 이 책임이 없습니다. 그래서 가장 먼저 묻는 것은 “무엇으로
        띄울까”가 아니라 “띄워야 하는가”입니다. 가끔만 필요한 내용은 본문 안에서 여닫는 것으로
        충분할 때가 많습니다(
        <PageLink locale={locale} id="disclosure-and-accordion" />
        ).
      </>
    ),
    caption: '띄우기 전에 확인하는 순서',
    head: ['내용의 성격', '먼저 고를 것', '이유'],
    rows: [
      [
        '과업에 꼭 필요하고 모두가 읽어야 한다',
        '본문에 항상 보이게 둔다',
        '호버나 누르기를 거쳐야만 읽히면 놓치는 사용자가 생긴다',
      ],
      [
        '일부 사용자가 가끔 읽는다',
        'details처럼 본문 안에서 펼친다',
        '아무것도 가리지 않고, 닫은 뒤 돌아갈 자리를 따로 정할 일이 없다',
      ],
      [
        '본문에 자리가 없거나, 보던 내용과 나란히 두어야 한다',
        '떠 있는 UI를 검토한다',
        '여기서부터 의미 · 표시 방식 · 모달 여부를 정한다',
      ],
    ],
  },
  en: {
    intro: (locale: Locale) => (
      <>
        Floating UI covers other content and creates new responsibilities: an action to open it, an
        action to close it, and a place to return to afterward. Text left in the page has none of
        these. So the first question is not “what should it float in” but “does it need to float”.
        Content needed only now and then is often served well by opening and closing inside the page
        (
        <PageLink locale={locale} id="disclosure-and-accordion" />
        ).
      </>
    ),
    caption: 'The order to check before floating anything',
    head: ['Nature of the content', 'First choice', 'Why'],
    rows: [
      [
        'Essential to the task and everyone must read it',
        'Keep it always visible in the page',
        'If it is readable only after hovering or pressing, some users will miss it',
      ],
      [
        'Read now and then by some users',
        'Open it inside the page, as details does',
        'It covers nothing, and there is no return position to decide after closing',
      ],
      [
        'No room in the page, or it must sit beside what the user was viewing',
        'Consider floating UI',
        'From here, decide semantics, presentation, and modality',
      ],
    ],
  },
};

export const InlineSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.inline.id}>
      <DocH2 {...toc.inline} />
      <p>{c.intro(locale)}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
    </section>
  );
};
