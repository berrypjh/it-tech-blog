import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      'ACT Rules Format은 규칙의 결과를 다섯 가지로 정합니다. 아래 표는 이름 규칙 97a4e1을 다섯 사례에 댄 것입니다. 사례는 교육용이며 실행해서 얻은 결과가 아닙니다.',
    caption: '다섯 결과와 사례 (정의는 ACT 원문, 사례는 교육용)',
    head: ['결과', '정의 (ACT 원문)', '사례', '이 결과가 말하지 않는 것'],
    rows: [
      [
        '실패 (failed)',
        '검사 대상이 기대를 모두 충족하지는 않음',
        'A: 이름이 없는 아이콘 버튼',
        '—',
      ],
      [
        '통과 (passed)',
        '검사 대상이 모든 기대를 충족',
        'B와 C: “S17 알림 음소거”라는 이름이 있음',
        'B는 눌러도 바뀌지 않습니다. 이 규칙은 그것을 보지 않습니다',
      ],
      [
        '해당 없음 (inapplicable)',
        '검사 주체의 어느 부분도 적용성에 맞지 않음',
        '버튼이 하나도 없는 별도 문서',
        '버튼이 접근 가능하다는 뜻이 아닙니다. 대상이 없었습니다',
      ],
      [
        '판단 불가 (cantTell)',
        '규칙이 적용되는지, 또는 기대가 충족됐는지를 검사자가 다 정하지 못함',
        '요소가 접근성 트리에 포함되는지 판단할 자료가 부족함',
        '통과도 실패도 아닙니다. 무엇이 부족했는지를 적습니다',
      ],
      [
        '미검사 (untested)',
        '검사 주체를 이 규칙으로 평가하지 않음',
        '이 페이지에 규칙을 아직 돌리지 않음',
        '결과가 없습니다. 사유를 적습니다',
      ],
    ],
    after:
      '해당 없음, 판단 불가, 미검사는 모두 “위반 목록에 없음”으로 보일 수 있지만 서로 다릅니다. 대상이 없었는지, 판단하지 못했는지, 돌리지 않았는지를 나눠 적습니다.',
    mapCaption: '세 가지 출처를 섞지 않기',
    mapHead: ['출처', '쓰는 말', '주의'],
    map: [
      [
        'ACT 원문',
        'passed · failed · inapplicable · cantTell · untested',
        '규칙 하나, 검사 주체 하나에 대한 결과입니다',
      ],
      [
        '도구 출력 (axe-core)',
        'violations · passes · incomplete · inapplicable',
        '도구가 구현한 규칙의 결과입니다. 이름이 비슷해도 ACT 결과로 자동으로 바꿔 적지 않습니다',
      ],
      [
        '팀의 기록 (프로젝트 예시 정책)',
        '미확인, 수동 재검토 필요, 유예',
        '팀이 정한 처리 상태입니다. 검사 결과가 아닙니다',
      ],
    ],
    calloutTitle: 'incomplete는 조사의 출발점입니다',
    callout:
      'axe의 incomplete는 도구가 판정을 끝내지 못했다는 표시입니다. 자동으로 오탐이 되지도, 예외가 되지도 않습니다. 사람이 그 요소를 직접 확인한 뒤에 결과를 적습니다.',
  },
  en: {
    intro:
      'ACT Rules Format defines five outcomes for a rule. The table below holds the name rule 97a4e1 against five cases. The cases are for teaching and are not results obtained by running anything.',
    caption: 'Five outcomes and cases (definitions from the ACT text, cases for teaching)',
    head: ['Outcome', 'Definition (ACT text)', 'Case', 'What this outcome does not say'],
    rows: [
      [
        'failed',
        'A test target does not meet all expectations',
        'A: an icon button with no name',
        '—',
      ],
      [
        'passed',
        'A test target meets all expectations',
        'B and C: they have the name “Mute S17 notifications”',
        'B does not change when pressed. This rule does not look at that',
      ],
      [
        'inapplicable',
        'No part of the test subject matches the applicability',
        'A separate document with no button at all',
        'It does not mean buttons are accessible. There was no target',
      ],
      [
        'cantTell',
        'Whether the rule is applicable, or whether all expectations were met, could not be fully determined by the tester',
        'Not enough material to decide whether the element is included in the accessibility tree',
        'Neither passed nor failed. Write what was missing',
      ],
      [
        'untested',
        'The test subject was not evaluated for the rule',
        'The rule has not been run on this page yet',
        'There is no result. Write the reason',
      ],
    ],
    after:
      'inapplicable, cantTell, and untested can all look like “not in the list of violations”, but they differ. Write apart whether there was no target, whether it could not be determined, or whether it was not run.',
    mapCaption: 'Keeping three sources apart',
    mapHead: ['Source', 'Terms used', 'Watch for'],
    map: [
      [
        'ACT text',
        'passed, failed, inapplicable, cantTell, untested',
        'An outcome for one rule and one test subject',
      ],
      [
        'Tool output (axe-core)',
        'violations, passes, incomplete, inapplicable',
        'Results of rules as the tool implements them. Even with similar names, do not rewrite them automatically as ACT outcomes',
      ],
      [
        'Team record (example project policy)',
        'Unconfirmed, needs manual review, waived',
        'Handling states the team defined. They are not check results',
      ],
    ],
    calloutTitle: 'incomplete is a starting point for investigation',
    callout:
      'axe’s incomplete marks that the tool could not finish a verdict. It does not automatically become a false positive or an exception. Write a result after a person has checked the element directly.',
  },
};

export const OutcomesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.outcomes.id}>
      <DocH2 {...toc.outcomes} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <DocTable caption={c.mapCaption} head={c.mapHead} rows={c.map} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
