import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '경계를 넘는 관계를 만드는 방법처럼 보이는 것이 셋 있습니다. 이름이 비슷해도 닿는 범위와 지원 범위가 다르므로 하나로 묶어 “된다” · “안 된다”로 적지 않습니다.',
    caption: '관계를 만드는 세 가지 방법',
    head: ['방법', '예', '닿는 범위', '이 글이 확인한 것'],
    rows: [
      [
        'ID 참조 속성',
        'for, aria-labelledby, aria-describedby에 id 문자열을 적음',
        '같은 트리 안의 요소',
        'MDN 해설의 범위 설명. 실습의 구성이 이 방법',
      ],
      [
        '요소 참조 API',
        'ariaLabelledByElements처럼 요소 자체를 넣는 속성',
        'MDN 해설에 따르면 같은 트리이거나 부모 쪽 트리의 요소. 자식이나 이웃 shadow 트리는 범위 밖',
        '문서의 설명만 읽음. 브라우저별 지원과 보조기술 결과는 미확인',
      ],
      [
        'ElementInternals',
        '사용자 정의 요소가 기본 역할과 aria 값을 스스로 가짐',
        '그 요소 자신의 기본 의미. 다른 트리의 요소를 가리키는 수단이 아님',
        'HTML 표준의 설명. 기본값일 뿐이고 작성자가 role과 aria-* 속성으로 덮을 수 있음',
      ],
    ],
    slotTitle: '슬롯으로 보이는 글자와 이름의 출처',
    slot: '실습에서 “바깥 문서에서 온 안내 글자”는 바깥 문서의 노드이고 슬롯을 통해 shadow 트리 안에 보입니다. 하지만 체크박스의 이름은 같은 트리의 label에서 옵니다. 보이는 자리와 이름의 출처는 다른 질문입니다. 접근 가능한 이름 계산 1.2 작업 초안은 내용에서 이름을 낼 때 shadow root와 슬롯에 배정된 노드를 따라가는 단계를 적고 있습니다. 초안이므로 구현과 다를 수 있고, 이 글은 그 결과를 표시하지 않습니다.',
    after:
      '컴포넌트를 가져다 쓰는 쪽이라면 바깥 문서에서 안쪽 입력에 이름을 붙일 수 없습니다. 컴포넌트가 이름을 받을 속성이나 슬롯을 제공하는지 확인하고, 없으면 제작자에게 요청할 일입니다.',
  },
  en: {
    intro:
      'Three things look like ways to build relationships across the boundary. Their names are similar, but their reach and support differ, so do not bundle them into one “works” or “does not work”.',
    caption: 'Three ways to build a relationship',
    head: ['Way', 'Example', 'Reach', 'What this page checked'],
    rows: [
      [
        'ID reference attributes',
        'An id string in for, aria-labelledby, or aria-describedby',
        'Elements in the same tree',
        'The scope described in the MDN explainer. The exercise uses this way',
      ],
      [
        'Element reference APIs',
        'Properties that take the element itself, such as ariaLabelledByElements',
        'According to the MDN explainer, elements in the same tree or a parent tree. Child or sibling shadow trees are out of scope',
        'Only the documentation was read. Per-browser support and assistive technology results are not checked',
      ],
      [
        'ElementInternals',
        'A custom element carries its own default role and aria values',
        'The element’s own default semantics. Not a way to point at elements in another tree',
        'The HTML Standard’s description. Only defaults; the author can override them with role and aria-* attributes',
      ],
    ],
    slotTitle: 'Text shown through a slot and where the name comes from',
    slot: 'In the exercise, “Note text from the outer document” is a node of the outer document shown inside the shadow tree through a slot. The checkbox’s name, though, comes from the label in the same tree. Where text appears and where a name comes from are different questions. The Accessible Name Computation 1.2 Working Draft writes a step that follows the shadow root and the nodes assigned to a slot when computing a name from content. It is a draft, so implementations may differ, and this page does not display that result.',
    after:
      'If you are the one using a component, you cannot name its inner input from the outer document. Check whether the component offers an attribute or a slot to receive the name; if not, that is a request for its maker.',
  },
};

export const KindsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.kinds.id}>
      <DocH2 {...toc.kinds} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="note" title={c.slotTitle}>
        {c.slot}
      </Callout>
      <p>{c.after}</p>
    </section>
  );
};
