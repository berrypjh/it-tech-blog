import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      'getAxeResults가 돌려주는 결과에는 배열이 네 개 있습니다. 네 배열은 도구가 낸 결과이고, 사람의 판정이 아닙니다.',
    caption: '결과의 네 배열 (axe-core 4.11.3 문서의 정의)',
    head: ['배열', '뜻', '읽을 때'],
    rows: [
      ['violations', '규칙을 어긴 요소', '규칙 id와 대상, 그때의 상태를 함께 적습니다'],
      ['passes', '규칙을 만족한 요소', '검사하려던 대상이 실제로 여기에 들어 있는지 확인합니다'],
      [
        'incomplete',
        '검사가 끝나지 않아 추가 확인이 필요한 결과. “검토 필요”라고도 합니다',
        '통과도 위반도 아닙니다. 사람이 확인할 항목으로 넘깁니다',
      ],
      [
        'inapplicable',
        '맞는 내용이 페이지에 없어 실행되지 않은 규칙',
        '그 규칙으로는 아무것도 확인되지 않았습니다',
      ],
    ],
    after:
      '그래서 통과 조건은 미리 정한 대상과 상태에 둡니다. “violations가 비었다”가 아니라 “이 버튼이 button-name의 passes에 있다”처럼 적습니다. 대상이 passes에 없고 incomplete에만 있다면 통과가 아닙니다.',
    evidenceCaption: '기록에 남길 최소 근거',
    evidenceHead: ['항목', '예'],
    evidence: [
      ['범위', '문서 전체인지, 한 요소인지'],
      ['규칙', '기본 규칙 전체인지, 고른 규칙이나 태그인지'],
      ['엔진과 버전, 시점', '결과 객체의 testEngine과 timestamp'],
      ['규칙 id와 대상', 'button-name, 그 요소를 가리키는 선택자'],
      ['상태', '검사한 순간의 aria-pressed 값'],
      ['영향과 도움말', '결과의 impact와 help'],
      ['다음 사람이 확인할 것', 'incomplete 항목, 검사하지 않은 상태'],
    ],
    notRunCaption: '비슷해 보이지만 다른 네 가지',
    notRunHead: ['상황', '기록'],
    notRun: [
      ['검사가 오류로 멈춤', '검사 오류. 결과가 없습니다'],
      ['검사를 돌리지 않음', '미실행. 사유를 적습니다'],
      ['규칙을 고르지 않음', '그 규칙은 범위 밖. runOnly로 줄인 범위를 적습니다'],
      ['규칙은 돌았지만 대상이 없음', 'inapplicable. 대상이 없었다고 적습니다'],
    ],
    scope:
      '범위는 옵션으로도 달라집니다. axe-core 문서에 따르면 iframes 옵션의 기본값은 true이고, 검사 범위(context)에는 프레임이나 shadow DOM 안을 가리키는 형식이 따로 있습니다. 이 페이지의 실습에는 프레임과 shadow root가 없어 그 동작을 여기서 확인하지는 않았습니다. 경계 안쪽의 구조는 ',
    scopeAfter: '에서 다뤘습니다.',
    calloutTitle: '기록에 넣지 않는 것',
    callout:
      '결과 객체에는 요소의 HTML 조각이 들어 있습니다. 사용자가 입력한 값이나 기록 내용이 담길 수 있는 화면에서는 HTML 조각을 그대로 첨부하지 않고 규칙 id와 선택자만 남깁니다.',
  },
  en: {
    intro:
      'The result that getAxeResults returns has four arrays. The four arrays are what the tool produced, not a person’s verdict.',
    caption: 'The four result arrays (as defined in the axe-core 4.11.3 documentation)',
    head: ['Array', 'Meaning', 'When reading'],
    rows: [
      [
        'violations',
        'Elements that failed the rules',
        'Write the rule id, the target, and the state at that time',
      ],
      [
        'passes',
        'Elements that passed the rules',
        'Confirm that the target you meant to check is actually in here',
      ],
      [
        'incomplete',
        'Results that were aborted and need further testing; also known as “needs review”',
        'Neither a pass nor a violation. Hand it over as an item for a person to confirm',
      ],
      [
        'inapplicable',
        'Rules that did not run because no matching content was found on the page',
        'Nothing was confirmed by that rule',
      ],
    ],
    after:
      'So put the pass condition on a target and a state decided beforehand. Write “this button is in passes for button-name”, not “violations is empty”. If the target is not in passes and only in incomplete, it is not a pass.',
    evidenceCaption: 'Minimum evidence to record',
    evidenceHead: ['Item', 'Example'],
    evidence: [
      ['Scope', 'The whole document or one element'],
      ['Rules', 'All default rules, or selected rules or tags'],
      ['Engine and version, time', 'testEngine and timestamp of the results object'],
      ['Rule id and target', 'button-name, the selector pointing at the element'],
      ['State', 'The aria-pressed value at the moment of the check'],
      ['Impact and help', 'impact and help of the result'],
      ['What the next person should confirm', 'incomplete items, states not checked'],
    ],
    notRunCaption: 'Four situations that look alike but differ',
    notRunHead: ['Situation', 'Record'],
    notRun: [
      ['The check stopped with an error', 'Check error. There is no result'],
      ['The check was not run', 'Not run. Write the reason'],
      [
        'The rule was not selected',
        'Out of scope for that rule. Write the range narrowed by runOnly',
      ],
      ['The rule ran but had no target', 'inapplicable. Write that there was no target'],
    ],
    scope:
      'Options change the scope too. According to the axe-core documentation, the iframes option defaults to true, and the context has separate forms for pointing inside frames or shadow DOM. The exercise on this page has no frame and no shadow root, so that behavior was not confirmed here. The structure inside those boundaries was covered in ',
    scopeAfter: '.',
    calloutTitle: 'What to keep out of the record',
    callout:
      'The results object contains HTML snippets of elements. On screens that can hold values a user typed or record contents, do not attach the HTML snippets as they are; keep only the rule id and the selector.',
  },
};

export const ResultsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.results.id}>
      <DocH2 {...toc.results} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <DocTable caption={c.evidenceCaption} head={c.evidenceHead} rows={c.evidence} />
      <DocTable caption={c.notRunCaption} head={c.notRunHead} rows={c.notRun} />
      <p>
        {c.scope}
        <PageLink locale={locale} id="shadow-dom-boundaries" />
        {c.scopeAfter}
      </p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
