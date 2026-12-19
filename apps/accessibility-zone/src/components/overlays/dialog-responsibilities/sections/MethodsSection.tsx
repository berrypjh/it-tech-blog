import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = `<dialog id="memo" aria-labelledby="memo-title">
  <h2 id="memo-title">…</h2>
  <button type="button">…</button>
</dialog>

<script>
  memo.show();       // 모달 아님 · not modal
  memo.close();
  memo.showModal();  // 모달 · modal
</script>`;

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        <code>dialog</code> 요소는 대화상자라는 의미를 가집니다. 모달인지는 요소가 아니라 여는
        메서드가 정합니다. <code>showModal()</code>로 열면 브라우저가 문서의 나머지를 조작할 수 없는
        상태로 만듭니다. 이 상태는 브라우저 안의 상태라서, 배경 요소에 <code>inert</code> 속성이
        쓰이는 것은 아닙니다(
        <PageLink locale={locale} id="hiding-and-inert" />
        ).
      </>
    ),
    label: '같은 요소를 여는 두 메서드',
    caption: 'show()와 showModal()의 차이 (HTML 표준)',
    head: ['항목', 'show()', 'showModal()'],
    rows: [
      ['모달 여부', '모달 아님', '모달'],
      ['문서의 나머지', '그대로 조작할 수 있음', '조작과 초점을 받지 않음'],
      ['놓이는 곳', '문서의 제자리', '최상위 층. ::backdrop이 함께 그려짐'],
      [
        '처음 초점',
        'autofocus가 있는 후손, 없으면 초점을 받을 수 있는 첫 후손, 없으면 dialog 자신',
        '같음',
      ],
      ['닫기 요청(Escape 등)', '기본값에서는 닫히지 않음', '기본값에서 닫힘. cancel 뒤 close'],
      ['닫은 뒤 초점', '초점이 안에 있었을 때만 열기 전 요소로', '열기 전 요소로'],
    ],
    after:
      '이미 열린 dialog에 다른 메서드를 부르면 오류가 납니다. 방식을 바꾸려면 먼저 close()로 닫습니다.',
    pitfall: (
      <>
        <p>
          <code>open</code> 속성을 직접 쓰거나 CSS로 <code>z-index</code>를 높여도 모달이 되지
          않습니다. 그렇게 보이는 상자는 배경의 조작과 초점을 막지 못합니다.
        </p>
        <p>
          닫을 때도 <code>open</code> 속성을 직접 지우지 않고 <code>close()</code>를 부릅니다.
          표준은 속성을 직접 지우는 것을 피하라고 적습니다.
        </p>
      </>
    ),
  },
  en: {
    intro: (locale: Locale) => (
      <>
        The <code>dialog</code> element carries the meaning of a dialog. Whether it is modal is
        decided by the opening method, not the element. Opened with <code>showModal()</code>, the
        browser puts the rest of the document in a state where it cannot be operated. That state is
        internal to the browser; no <code>inert</code> attribute is written on background elements (
        <PageLink locale={locale} id="hiding-and-inert" />
        ).
      </>
    ),
    label: 'Two methods that open the same element',
    caption: 'Differences between show() and showModal() (HTML standard)',
    head: ['Item', 'show()', 'showModal()'],
    rows: [
      ['Modality', 'Not modal', 'Modal'],
      ['Rest of the document', 'Still operable', 'Receives no input and no focus'],
      ['Where it sits', 'In place in the document', 'The top layer, with ::backdrop drawn'],
      [
        'Initial focus',
        'A descendant with autofocus, else the first focusable descendant, else the dialog itself',
        'Same',
      ],
      [
        'Close request (Escape and the like)',
        'Does not close by default',
        'Closes by default: cancel, then close',
      ],
      [
        'Focus after closing',
        'To the element focused before opening, only if focus was inside',
        'To the element focused before opening',
      ],
    ],
    after:
      'Calling the other method on a dialog that is already open throws an error. To switch, close it with close() first.',
    pitfall: (
      <>
        <p>
          Writing the <code>open</code> attribute directly or raising <code>z-index</code> in CSS
          does not make a dialog modal. A box that merely looks that way cannot block input or focus
          in the background.
        </p>
        <p>
          When closing, call <code>close()</code> instead of removing the <code>open</code>{' '}
          attribute. The standard says to avoid removing the attribute directly.
        </p>
      </>
    ),
  },
};

export const MethodsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.methods.id}>
      <DocH2 {...toc.methods} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.label} code={code} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
