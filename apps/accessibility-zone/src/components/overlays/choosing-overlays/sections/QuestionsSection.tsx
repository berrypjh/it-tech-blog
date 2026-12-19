import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `<!-- 의미: 대화상자 · 표시: showModal() · 모달 -->
<dialog aria-labelledby="delete-title">…</dialog>

<!-- 의미: 대화상자 · 표시: show() · 모달 아님 -->
<dialog aria-labelledby="memo-title">…</dialog>

<!-- 의미: 이름 있는 묶음 · 표시: popover · 모달 아님 -->
<div popover id="filters" role="group" aria-labelledby="filters-title">…</div>

<!-- 의미: 설명 · 표시: 호버와 포커스 · 모달 아님 -->
<span role="tooltip" id="entry-tip">…</span>`,
  en: `<!-- Semantics: dialog · Presentation: showModal() · Modal -->
<dialog aria-labelledby="delete-title">…</dialog>

<!-- Semantics: dialog · Presentation: show() · Not modal -->
<dialog aria-labelledby="memo-title">…</dialog>

<!-- Semantics: named group · Presentation: popover · Not modal -->
<div popover id="filters" role="group" aria-labelledby="filters-title">…</div>

<!-- Semantics: description · Presentation: hover and focus · Not modal -->
<span role="tooltip" id="entry-tip">…</span>`,
};

const content = {
  ko: {
    intro:
      'Dialog · Popover · Tooltip은 같은 줄에 놓인 선택지처럼 보이지만, 실제로는 세 가지 다른 질문의 답이 섞인 이름입니다. 질문을 나누면 답을 하나씩 정할 수 있고, 한 질문의 답이 다른 질문의 답을 대신하지 않는다는 것도 보입니다.',
    caption: '떠 있는 UI를 정하는 세 질문',
    head: ['질문', '답의 예', '이 답이 정하는 것', '정하지 않는 것'],
    rows: [
      [
        '의미: 이것은 무엇인가',
        '대화상자, 설명(tooltip), 그 밖의 콘텐츠(묶음 · 목록 · 메뉴)',
        '요소와 역할, 이름이 필요한지',
        '어떻게 뜨는지, 배경을 막는지',
      ],
      [
        '표시 방식: 어떻게 나타나고 사라지는가',
        '본문 흐름 안, popover 속성, dialog의 show() · showModal()',
        '겹치는 순서와 닫히는 조건',
        '역할과 이름',
      ],
      [
        '모달 여부: 열린 동안 나머지를 쓸 수 있는가',
        '쓸 수 있다(non-modal), 쓸 수 없다(modal)',
        '배경이 조작과 초점을 받는지',
        '역할. 모달이라고 적는다고 배경이 막히지 않는다',
      ],
    ],
    label: '세 질문의 답을 따로 적은 네 가지 조합',
    pitfall: (
      <>
        <p>
          <code>popover</code> 속성은 표시 방식만 정합니다. 요소에 역할을 주지 않고, 배경을 막지도
          않습니다. HTML 표준은 의미가 없는 요소에 <code>popover</code>를 쓸 때 알맞은 ARIA 속성을
          쓰라고 권합니다.
        </p>
        <p>
          거꾸로 <code>role=&quot;dialog&quot;</code>나 <code>aria-modal=&quot;true&quot;</code>는
          의미만 알립니다. 띄우거나 배경을 막는 일은 하지 않습니다.
        </p>
      </>
    ),
  },
  en: {
    intro:
      'Dialog, popover, and tooltip look like options on one line, but the names mix answers to three different questions. Separating the questions lets each answer be decided on its own, and shows that the answer to one does not stand in for another.',
    caption: 'Three questions that define floating UI',
    head: ['Question', 'Example answers', 'What this answer decides', 'What it does not decide'],
    rows: [
      [
        'Semantics: what is this',
        'A dialog, a description (tooltip), other content (a group, list, or menu)',
        'The element and role, and whether a name is needed',
        'How it appears, or whether the background is blocked',
      ],
      [
        'Presentation: how does it appear and go away',
        'In the page flow, the popover attribute, show() or showModal() on a dialog',
        'Stacking order and the conditions for closing',
        'Role and name',
      ],
      [
        'Modality: can the rest be used while it is open',
        'It can (non-modal), it cannot (modal)',
        'Whether the background receives input and focus',
        'The role. Declaring something modal does not block the background',
      ],
    ],
    label: 'Four combinations with the three answers written separately',
    pitfall: (
      <>
        <p>
          The <code>popover</code> attribute decides presentation only. It gives the element no role
          and does not block the background. The HTML standard advises using the appropriate ARIA
          attributes when <code>popover</code> is put on an element without semantics.
        </p>
        <p>
          Conversely, <code>role=&quot;dialog&quot;</code> and{' '}
          <code>aria-modal=&quot;true&quot;</code> only convey semantics. They neither show anything
          nor block the background.
        </p>
      </>
    ),
  },
};

export const QuestionsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.questions.id}>
      <DocH2 {...toc.questions} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.label} code={code[locale]} />
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
