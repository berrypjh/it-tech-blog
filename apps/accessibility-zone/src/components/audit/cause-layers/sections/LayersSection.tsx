import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { caseCode } from '../../shared/cases';
import { getToc } from '../toc';

const content = {
  ko: {
    intro: [
      '',
      '에서 EVT-17의 재현 기록을 썼습니다. 처음 실패한 단계는 “대상을 고르지 못함”이었습니다. 이제 왜 고르지 못했는지를 찾습니다. 자료는 세 가지입니다.',
    ],
    aLabel: '자료 A (가상 버전, 고정 코드)',
    bLabel: '자료 B (가상 버전, 고정 코드)',
    cLabel: '자료 C (20.3의 기준 구현)',
    abc: 'A는 이름이 비어 있습니다. B는 두 버튼의 이름이 같고 회차는 행의 글에만 있습니다. C는 보이는 회차와 이름이 같습니다. A와 B는 이 페이지에서 실행하지 않습니다.',
    predict: '먼저 예상해 보세요. B에서 문제가 생긴다면 그 원인은 어느 계층에 있을까요?',
    caption: '계층별 원인 후보, 관찰할 값, 반증하는 다음 검사',
    head: ['계층', '원인 후보 (가설)', '관찰할 값', '가설이 틀렸다면 보일 것'],
    rows: [
      [
        'HTML',
        '버튼이 네이티브 button이 아니거나 목록 구조가 없어 행의 경계가 전달되지 않는다',
        '요소 이름, type, 목록과 항목 요소',
        '네이티브 button과 ul · li인데도 문제가 그대로임',
      ],
      [
        'CSS',
        '회차 글이 화면에서만 숨겨졌거나 다른 것에 가려졌다',
        '회차 글의 display · visibility, 겹친 요소',
        '글이 보이고 접근성 트리에도 있는데 문제가 그대로임',
      ],
      [
        'ARIA',
        '이름이 비었거나, 이름 참조가 없는 id를 가리키거나, 두 이름이 같다',
        '계산된 이름, aria-label · aria-labelledby의 대상, aria-pressed',
        '두 버튼의 이름에 회차가 들어 있는데도 문제가 그대로임',
      ],
      [
        '포커스',
        '초점 순서가 행의 순서와 다르거나, 읽기 위치와 초점이 어긋난다',
        'Tab 순서, 초점이 놓인 요소, 행 안에서의 위치',
        '초점이 행 순서대로 움직이는데도 문제가 그대로임',
      ],
      [
        '상태',
        '행의 데이터 id가 어긋나 순서가 바뀌면 다른 행의 상태가 보인다',
        '행의 key, 순서를 바꾼 뒤의 상태',
        '순서를 바꿔도 상태가 회차를 따라가는데 문제가 그대로임',
      ],
      [
        '플랫폼',
        '브라우저의 매핑이나 보조기술의 설정 때문에 이름이나 행 문맥이 전달되지 않는다',
        '다른 브라우저 · 보조기술 조합에서의 결과, 보조기술의 상세도 설정',
        '네이티브 대조군에서도 같은 조합에서 같은 문제가 남',
      ],
    ],
    answer:
      '아직 알 수 없습니다. B는 ARIA 계층의 후보(이름이 같음)가 가장 눈에 띄지만, 그것만으로는 원인이 확정되지 않습니다. 행의 글이 함께 전달되는 탐색 방식에서는 구별될 수 있기 때문입니다. 그래서 가설마다 “틀렸다면 무엇이 보일지”를 적고, 그 검사를 해서 지워 나갑니다.',
    warn: '두 가지를 피합니다. 스크린샷만 보고 “회차가 보이니 문제없다”고 하지 않습니다. 스크린샷은 이름과 구조를 보여 주지 않습니다. 반대로 이름이 같다는 사실만으로 “보조기술의 문제”라고 넘기지도 않습니다. 플랫폼 계층은 다른 계층을 대조군으로 지운 뒤에 남는 후보입니다.',
  },
  en: {
    intro: [
      '',
      ' wrote the reproduction record for EVT-17. The first failing step was “could not pick the target”. Now find why. There are three pieces of material.',
    ],
    aLabel: 'Material A (fictional version, fixed code)',
    bLabel: 'Material B (fictional version, fixed code)',
    cLabel: 'Material C (reference implementation of 20.3)',
    abc: 'A has empty names. B has the same name on both buttons, and the session is only in the row text. C has the visible session and the name matching. A and B are not run on this page.',
    predict: 'Predict first. If B causes a problem, in which layer is the cause?',
    caption: 'Cause candidates per layer, the value to observe, and the next check that refutes',
    head: [
      'Layer',
      'Cause candidate (hypothesis)',
      'Value to observe',
      'What you would see if the hypothesis is wrong',
    ],
    rows: [
      [
        'HTML',
        'The button is not a native button, or there is no list structure so row boundaries are not conveyed',
        'Element name, type, list and item elements',
        'The problem stays even with a native button and ul, li',
      ],
      [
        'CSS',
        'The session text is hidden only visually, or covered by something else',
        'display and visibility of the session text; overlapping elements',
        'The text is visible and in the accessibility tree, and the problem stays',
      ],
      [
        'ARIA',
        'The name is empty, a name reference points at a missing id, or the two names are the same',
        'Computed name; targets of aria-label and aria-labelledby; aria-pressed',
        'The problem stays even with the session in both names',
      ],
      [
        'Focus',
        'Focus order differs from row order, or reading position and focus diverge',
        'Tab order, the focused element, position within the row',
        'The problem stays even though focus moves in row order',
      ],
      [
        'State',
        'Row data ids are mismatched, so after reordering another row’s state is shown',
        'The key of each row; state after reordering',
        'State follows the session after reordering, and the problem stays',
      ],
      [
        'Platform',
        'Browser mapping or assistive technology settings keep the name or row context from being conveyed',
        'Results in other browser and assistive technology combinations; verbosity settings',
        'The same problem remains in the same combination even with a native control',
      ],
    ],
    answer:
      'You cannot tell yet. In B the ARIA-layer candidate (identical names) stands out most, but that alone does not settle the cause, because in a navigation style where row text is conveyed along with the button, they may be distinguishable. So for each hypothesis write “what you would see if it is wrong”, run that check, and cross it off.',
    warn: 'Avoid two things. Do not look at a screenshot and say “the session is visible, so there is no problem”. A screenshot shows neither names nor structure. Conversely, do not pass it off as “an assistive technology problem” just because the names are identical. The platform layer is the candidate left after the other layers are crossed off with a control.',
  },
};

export const LayersSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.layers.id}>
      <DocH2 {...toc.layers} />
      <p>
        {c.intro[0]}
        <PageLink locale={locale} id="report-reproduction" hash="reproduction-record" />
        {c.intro[1]}
      </p>
      <CodeBlock label={c.aLabel} code={caseCode.a} tone="bad" />
      <CodeBlock label={c.bLabel} code={caseCode.b} />
      <CodeBlock label={c.cLabel} code={caseCode.c} tone="good" />
      <p>{c.abc}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.warn}</p>
    </section>
  );
};
