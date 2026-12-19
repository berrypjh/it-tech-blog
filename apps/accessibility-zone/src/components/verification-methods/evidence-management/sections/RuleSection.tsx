import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 “이 버튼은 이름 규칙을 통과했다”는 말이 정확히 무엇을 뜻하는지 다음 사람이 알 수 있게 적는 것입니다. 그러려면 규칙이 무엇을 대상으로 무엇을 기대하는지부터 읽습니다. ACT Rules Format 1.1은 접근성 검사 규칙을 쓰는 형식을 정한 W3C 권고입니다 (2026-02-05).',
    caption: 'ACT 규칙의 구성 (ACT Rules Format 1.1 원문에서)',
    head: ['구성', '뜻', '규칙 97a4e1에서'],
    rows: [
      [
        '적용성 (Applicability)',
        '검사 주체의 어느 부분을 검사하는지',
        '접근성 트리에 포함되고 button 의미 역할을 갖는 요소. type이 image인 input은 제외',
      ],
      [
        '검사 대상 (test target)',
        '적용성이 정한, 검사 주체의 각 부분',
        '위 조건에 맞는 버튼 하나하나',
      ],
      [
        '기대 (Expectation)',
        '검사 대상에 대한 단언',
        '각 대상의 접근 가능한 이름이 빈 문자열이 아님',
      ],
      [
        '가정 (Assumptions)',
        '알려진 가정, 한계, 예외',
        '모든 버튼이 WCAG 2가 정의한 사용자 인터페이스 구성 요소라고 가정',
      ],
      [
        '접근성 지원 (Accessibility Support)',
        '접근성 지원에 관해 알려진 한계',
        '표현용 역할이 충돌할 때의 처리가 브라우저와 보조기술마다 다름',
      ],
      [
        '요구 사항 매핑',
        '결과가 실패일 때 만족하지 못하는 요구 사항',
        'WCAG의 4.1.2 Name, Role, Value (A 수준)',
      ],
    ],
    predict: '먼저 예상해 보세요. 이 규칙의 결과가 통과라면 4.1.2를 만족한다고 적어도 될까요?',
    answer:
      '그렇게 적지 않습니다. 규칙 97a4e1의 매핑은 실패일 때 “성공 기준을 만족하지 않음”, 통과나 해당 없음일 때 “성공 기준에 추가 검사가 필요함”이라고 적습니다. 4.1.2는 이름뿐 아니라 역할과 값도 다루고, 이 규칙은 이름이 비어 있지 않은지만 봅니다.',
    calloutTitle: '규칙 하나의 범위',
    callout:
      '이 규칙은 이름이 뜻이 통하는지를 보지 않습니다. 눌렀을 때 상태가 바뀌는지도 보지 않습니다. 한 규칙의 범위가 성공 기준 전체를 대신하지 않습니다.',
  },
  en: {
    intro:
      'The task is to write what “this button passed the name rule” means precisely, so the next person can tell. To do that, first read what the rule targets and what it expects. ACT Rules Format 1.1 is a W3C Recommendation that defines a format for writing accessibility test rules (5 February 2026).',
    caption: 'Parts of an ACT rule (from the ACT Rules Format 1.1 text)',
    head: ['Part', 'Meaning', 'In rule 97a4e1'],
    rows: [
      [
        'Applicability',
        'What parts of the test subject are tested',
        'Elements included in the accessibility tree with a semantic role of button, except input elements with type image',
      ],
      [
        'Test target',
        'A distinct part of the test subject, as defined by the applicability',
        'Each button that matches the condition above',
      ],
      [
        'Expectation',
        'An assertion about a test target',
        'Each target has an accessible name that is not empty',
      ],
      [
        'Assumptions',
        'Known assumptions, limitations, or exceptions',
        'Assumes all buttons are user interface components as defined by WCAG 2',
      ],
      [
        'Accessibility Support',
        'Known limitations on accessibility support',
        'Handling of presentational role conflicts varies between browsers and assistive technologies',
      ],
      [
        'Requirements mapping',
        'Requirements not satisfied when an outcome is failed',
        '4.1.2 Name, Role, Value in WCAG (Level A)',
      ],
    ],
    predict:
      'Predict first. If the outcome of this rule is passed, may you write that 4.1.2 is satisfied?',
    answer:
      'You do not write that. The mapping of rule 97a4e1 says “success criterion is not satisfied” for failed, and “success criterion needs further testing” for passed or inapplicable. 4.1.2 covers role and value as well as name, and this rule only looks at whether the name is non-empty.',
    calloutTitle: 'The range of one rule',
    callout:
      'This rule does not look at whether the name makes sense. It does not look at whether the state changes when pressed either. The range of one rule does not stand in for a whole success criterion.',
  },
};

export const RuleSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.rule.id}>
      <DocH2 {...toc.rule} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
