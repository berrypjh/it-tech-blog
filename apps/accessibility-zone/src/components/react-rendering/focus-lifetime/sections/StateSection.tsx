import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `// 1. 같은 key로 다시 그린다. 순서가 바뀌어도 같은 인스턴스이고 state가 남는다
<ul>
  {order.map((id) => <MemoRow key={id} id={id} />)}
</ul>

// 2. key를 바꿔 일부러 새로 만든다. 편집 대상이 바뀌면 이전 초안은 사라진다
<DetailEditor key={target} label={\`\${target} 설명\`} />

// 쓰지 않는다: 그릴 때마다 바뀌는 key. 매번 새 요소가 되어 값과 초점이 사라진다
<MemoRow key={Math.random()} id={id} />`,
  en: `// 1. Re-render with the same key. The instance and its state stay even if the order changes
<ul>
  {order.map((id) => <MemoRow key={id} id={id} />)}
</ul>

// 2. Recreate on purpose with a new key. When the target changes, the previous draft is gone
<DetailEditor key={target} label={\`\${target} description\`} />

// Never: a key that changes on every render. Each time it is a new element, losing value and focus
<MemoRow key={Math.random()} id={id} />`,
};

const content = {
  ko: {
    intro:
      '과업은 가상의 회차 목록에서 S17 메모를 적는 동안 목록이 바뀌어도 하던 일을 이어 가는 것입니다. React는 화면을 다시 그릴 때(재렌더링) 요소를 처음부터 다시 만들지 않습니다. 같은 부모 아래 같은 자리에 같은 종류의 컴포넌트가 있으면 그 컴포넌트와 state를 유지합니다. key는 그 “같은 자리”를 순번 대신 이름으로 정해 줍니다. 변경 뒤의 초점 일반은 ',
    introEnd: '에서 다뤘습니다.',
    predict:
      '먼저 예상해 보세요. S17 메모에 글을 적고 “순서 뒤집기” 버튼을 누르면 글은 어느 줄에 남을까요? 그리고 초점은 어디에 있을까요?',
    codeLabel: '유지하는 key와 새로 만드는 key',
    answer:
      '글은 S17 줄에 남습니다. key가 같아 같은 인스턴스이기 때문입니다. 초점은 누른 버튼에 있습니다. 버튼을 눌렀으니 입력에서 초점이 떠난 것이고, key가 실패한 것이 아닙니다. 입력에 초점을 둔 채 일어나는 갱신은 아래 실습의 “1.5초 뒤 순서 뒤집기”로 따로 관찰합니다.',
    caption: '다시 그리기와 새로 만들기에서 남는 것',
    head: ['', '같은 key로 다시 그림', 'key가 바뀌거나 지워짐'],
    rows: [
      ['컴포넌트의 state', '유지', '사라짐. 처음 값에서 다시 시작'],
      [
        '실제 요소',
        '같은 노드. 자리만 옮겨질 수 있음',
        '이전 노드는 문서에서 사라지고 새 노드가 생김',
      ],
      ['적던 값과 선택 범위', '같은 노드라 남음', '사라짐'],
      ['초점', '노드가 문서에 남아 있어 유지될 수 있음', '초점이 있던 노드가 사라져 초점을 잃음'],
      ['ref', '같은 노드를 가리킴', '이전 노드는 더 쓸 수 없고 새 노드를 가리킴'],
    ],
    calloutTitle: '옮겨진 노드의 초점은 관찰해서 확인합니다',
    callout:
      '같은 노드라도 React가 문서 안에서 자리를 옮기는 동안 브라우저가 초점을 놓을 수 있습니다. 이 동작은 React 문서가 정해 둔 것이 아니라 브라우저와 구현에 달린 것이므로, 이 페이지는 단정하지 않고 실습에서 실제 초점을 읽어 보여 줍니다. 초점을 놓쳤을 때만 같은 입력으로 되돌립니다.',
  },
  en: {
    intro:
      'The task is to keep working on the S17 note in a list of fictional sessions while the list changes. When React draws the screen again (re-rendering), it does not rebuild elements from scratch. If the same kind of component sits at the same place under the same parent, React keeps that component and its state. A key names that “same place” instead of using the position number. Focus after changes in general was covered in ',
    introEnd: '.',
    predict:
      'Predict first. If you type into the S17 note and press the “Reverse order” button, which row keeps the text? And where is focus?',
    codeLabel: 'A key that keeps and a key that recreates',
    answer:
      'The text stays on the S17 row, because the key is the same and so is the instance. Focus is on the button you pressed. You pressed a button, so focus left the field; the key did not fail. An update that happens while focus is in a field is observed separately with “Reverse order after 1.5 seconds” in the exercise below.',
    caption: 'What stays when re-rendering and when recreating',
    head: ['', 'Re-rendered with the same key', 'Key changed or removed'],
    rows: [
      ['Component state', 'Kept', 'Gone; starts again from the initial value'],
      [
        'The real element',
        'The same node; only its place may move',
        'The old node leaves the document and a new one appears',
      ],
      ['Typed value and selection range', 'Kept, as it is the same node', 'Gone'],
      [
        'Focus',
        'May be kept, as the node stays in the document',
        'Lost, as the focused node is gone',
      ],
      ['ref', 'Points to the same node', 'The old node is unusable; it points to the new node'],
    ],
    calloutTitle: 'Check focus on a moved node by observing it',
    callout:
      'Even for the same node, the browser may drop focus while React moves it within the document. The React documentation does not settle this; it depends on the browser and the implementation, so this page does not assert it and reads the real focus in the exercise instead. Focus is returned to the same field only when it was dropped.',
  },
};

export const StateSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.state.id}>
      <DocH2 {...toc.state} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="focus-after-changes" />
        {c.introEnd}
      </p>
      <p>{c.predict}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} />
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
