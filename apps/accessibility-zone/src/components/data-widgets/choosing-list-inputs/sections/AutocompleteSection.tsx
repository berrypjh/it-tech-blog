import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = `<!-- 필드의 목적: 브라우저가 저장된 이메일을 채워 준다 · field purpose -->
<input type="email" autocomplete="email" />

<!-- 제안 방식: 이 combobox는 후보 목록을 띄운다 · suggestion behavior -->
<input role="combobox" aria-autocomplete="list" autocomplete="off" … />`;

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        이름이 비슷한 두 속성이 combobox에서 함께 나옵니다. HTML의 <code>autocomplete</code>는 이
        칸이 무엇을 받는지 알려 브라우저의 자동 채움을 돕는 속성입니다(
        <PageLink locale={locale} id="input-purpose" />
        ). <code>aria-autocomplete</code>는 글자를 입력할 때 이 컨트롤이 후보를 어떤 방식으로
        내놓는지 알리는 속성입니다. 하나가 다른 하나를 대신하지 않습니다.
      </>
    ),
    caption: 'autocomplete와 aria-autocomplete',
    head: ['속성', '알리는 것', '값의 예', '누가 동작을 만드는가'],
    rows: [
      [
        'autocomplete (HTML)',
        '필드의 목적. 사용자의 정보로 채워도 되는지',
        'name, email, off',
        '브라우저',
      ],
      [
        'aria-autocomplete (ARIA)',
        '입력 중에 제안이 나타나는 방식',
        'none, list, inline, both',
        '작성자. 속성은 알리기만 한다',
      ],
    ],
    label: '두 속성이 답하는 서로 다른 질문',
    after:
      '직접 만든 후보 목록이 있는 칸에 autocomplete="off"를 두는 것은, 브라우저의 자동 채움 목록이 그 위에 겹쳐 뜨지 않게 하려는 선택입니다. 이름이나 이메일처럼 사용자 자신의 정보를 받는 칸에서는 자동 채움을 끄지 않습니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        Two attributes with similar names appear together on a combobox. HTML’s{' '}
        <code>autocomplete</code> tells what the field accepts, helping the browser’s autofill (
        <PageLink locale={locale} id="input-purpose" />
        ). <code>aria-autocomplete</code> tells how this control offers suggestions as text is
        typed. Neither stands in for the other.
      </>
    ),
    caption: 'autocomplete and aria-autocomplete',
    head: ['Attribute', 'What it tells', 'Example values', 'Who creates the behavior'],
    rows: [
      [
        'autocomplete (HTML)',
        'The purpose of the field; whether it may be filled with the user’s information',
        'name, email, off',
        'Browser',
      ],
      [
        'aria-autocomplete (ARIA)',
        'How suggestions appear while typing',
        'none, list, inline, both',
        'Author; the attribute only tells',
      ],
    ],
    label: 'Different questions the two attributes answer',
    after:
      'Putting autocomplete="off" on a field with a hand-built suggestion list is a choice to keep the browser’s autofill list from appearing on top of it. Do not turn autofill off on fields that take the user’s own information, such as a name or an email.',
  },
};

export const AutocompleteSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.autocomplete.id}>
      <DocH2 {...toc.autocomplete} />
      <p>{c.intro(locale)}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.label} code={code} />
      <p>{c.after}</p>
    </section>
  );
};
