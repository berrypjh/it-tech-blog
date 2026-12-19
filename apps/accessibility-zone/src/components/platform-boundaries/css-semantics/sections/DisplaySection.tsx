import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { ListDisplayDemo } from '../demos/ListDisplayDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      'display: contents는 배치를 다듬을 때 쓰입니다. 요소 자신은 박스를 만들지 않고, 자식들은 그대로 박스를 만듭니다. 감싸는 요소를 없앤 것처럼 배치하되 DOM은 그대로 두는 값입니다. display: none은 요소와 자손 모두 박스를 만들지 않습니다.',
    predict:
      '먼저 예상해 보세요. 준비물 목록의 ul에 display: contents를 주면 DOM의 ul은 사라질까요? 항목들은 화면에 남을까요? 보조기술은 여전히 “목록, 항목 3개”로 알까요?',
    caption: '한 요소를 다섯 층으로 나눠 보기',
    head: ['층', '기본값', 'display: contents', 'display: none', '확인하는 곳'],
    rows: [
      ['DOM의 요소', '있음', '있음', '있음', '실습의 관찰 값'],
      ['요소 자신의 박스', '있음', '없음', '없음', '실습의 관찰 값'],
      ['자손의 박스', '있음', '있음', '없음', '실습의 관찰 값'],
      [
        '브라우저가 노출하는 의미',
        '목록',
        '직접 확인. 구현마다 다를 수 있음',
        '직접 확인',
        '브라우저의 접근성 검사 도구',
      ],
      ['실제 보조기술의 결과', '직접 확인', '직접 확인', '직접 확인', '실제 조합에서 과업 수행'],
    ],
    after:
      '앞의 세 층은 실습에서 바로 읽을 수 있습니다. 뒤의 두 층은 이 페이지가 표시하지 않습니다. DOM과 박스에서 미루어 적으면 관찰이 아니라 추정이 되기 때문입니다.',
    calloutTitle: '표준의 의도와 구현은 다를 수 있습니다',
    callout:
      'CSS Display 3 후보 권고 초안은 display 속성이 요소의 의미에 영향을 주지 않는다고 적습니다. 한편 MDN은 일부 브라우저의 현재 구현이 display 값이 contents인 요소를 접근성 트리에서 없애며, 이는 CSS 명세에 따르면 올바르지 않은 동작이라고 설명합니다. 그래서 이 글은 대화형이 아닌 목록 하나에만 적용했습니다. 버튼이나 표처럼 역할이 중요한 요소에 쓰기 전에는 대상 브라우저에서 직접 확인합니다.',
    oneAtATime:
      '실습은 변수 하나만 바꿉니다. 목록 기호를 없애는 스타일과 display: contents를 함께 바꾸면, 결과가 달라졌을 때 어느 쪽 때문인지 가릴 수 없습니다.',
  },
  en: {
    intro:
      'display: contents is used to adjust layout. The element itself generates no box, while its children still generate theirs. It lays things out as if the wrapper were gone while leaving the DOM as it is. With display: none, neither the element nor its descendants generate boxes.',
    predict:
      'Predict first. If the ul of the what-to-bring list gets display: contents, does the ul disappear from the DOM? Do the items stay on screen? Does assistive technology still know it as “list, 3 items”?',
    caption: 'One element seen in five layers',
    head: ['Layer', 'Default', 'display: contents', 'display: none', 'Where to check'],
    rows: [
      ['The element in the DOM', 'Present', 'Present', 'Present', 'The exercise’s observed values'],
      ['The element’s own box', 'Present', 'None', 'None', 'The exercise’s observed values'],
      ['Descendants’ boxes', 'Present', 'Present', 'None', 'The exercise’s observed values'],
      [
        'Meaning the browser exposes',
        'A list',
        'Check yourself. May differ by implementation',
        'Check yourself',
        'The browser’s accessibility inspector',
      ],
      [
        'Real assistive technology result',
        'Check yourself',
        'Check yourself',
        'Check yourself',
        'Doing the task in a real combination',
      ],
    ],
    after:
      'The first three layers can be read right in the exercise. This page does not display the last two. Writing them down by inference from the DOM and boxes would be an estimate, not an observation.',
    calloutTitle: 'A standard’s intent and implementations can differ',
    callout:
      'The CSS Display 3 Candidate Recommendation Draft says the display property has no effect on an element’s semantics. MDN, meanwhile, explains that current implementations in some browsers remove from the accessibility tree any element with a display value of contents, and that this is incorrect behavior according to the CSS specification. So this page applied it only to one non-interactive list. Before using it on elements whose role matters, such as buttons or tables, check in your target browsers.',
    oneAtATime:
      'The exercise changes one variable only. If you change a style that removes list markers together with display: contents, you cannot tell which one caused a different result.',
  },
};

export const DisplaySection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.display.id}>
      <DocH2 {...toc.display} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <ListDisplayDemo />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>{c.oneAtATime}</p>
    </section>
  );
};
