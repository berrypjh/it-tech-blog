import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const before = `<!-- 수정 전: 이름이 없다 (가상 버전, 고정 코드) -->
<li>
  <button type="button" aria-pressed="false">
    <svg aria-hidden="true" viewBox="0 0 24 24">…</svg>
  </button>
</li>`;

const after = `<!-- 수정 후: 보이는 회차가 이름에 들어 있고, 눌림은 상태로 따로 전한다 -->
<li>
  <button type="button" aria-pressed="false" aria-describedby="mute-S17-status">
    S17 알림 음소거
  </button>
  <p id="mute-S17-status"></p>
</li>`;

const content = {
  ko: {
    start:
      '시작 상태: 발견 F-01은 회차 목록의 음소거 버튼에 이름이 없어 S17의 버튼을 고르지 못한다는 가상의 발견입니다. 목표는 S17만 음소거 적용으로 저장되고, S18은 음소거 해제로 남고, 저장이 실패하면 오류를 찾아 다시 시도할 수 있는 것입니다.',
    beforeLabel: '수정 전 (가상 버전, 고정 코드)',
    afterLabel: '수정 후 (수정안)',
    fix: [
      '수정안은 대상 회차를 보이는 글자와 이름에 넣고, 이름은 눌러도 바뀌지 않게 둡니다. 눌림은 aria-pressed로 따로 전합니다. 같은 구조의 기준 구현은 ',
      '에서 직접 조작해 볼 수 있습니다.',
    ],
    predict:
      '먼저 예상해 보세요. 수정 후 코드를 읽어 이름이 들어간 것을 확인했다면 재검증은 끝난 것일까요?',
    caption: 'F-01 재검증 상태표: 같은 조건에서 수정 전후',
    head: [
      '단계',
      '본문에 쓴 기대',
      '수정 전 (코드 판독)',
      '수정 후 자동 검사',
      '수정 후 실제 관찰',
    ],
    rows: [
      [
        '시작',
        'S17과 S18 모두 음소거 해제(false). 두 버튼의 이름에 회차가 있음',
        '두 버튼 모두 이름 없음',
        '미실행',
        '미실행',
      ],
      [
        'S17을 누름',
        'S17만 저장 대기. 대기 중 다시 눌러도 요청이 늘지 않음. S18은 false',
        '대상을 고르지 못해 이 단계에 이르지 못함',
        '미실행',
        '미실행',
      ],
      [
        '저장 실패',
        'S17은 false로 남음. 오류 글이 S17 버튼의 설명으로 이어짐. 초점은 S17 버튼에 남음',
        '해당 없음',
        '미실행',
        '미실행',
      ],
      ['다시 시도해 성공', 'S17만 true. S18은 false', '해당 없음', '미실행', '미실행'],
    ],
    answer:
      '끝나지 않았습니다. 코드를 읽은 것은 “코드가 바뀌었다”는 근거입니다. 표의 오른쪽 두 열이 모두 미실행입니다. 이 페이지는 어떤 검사도 실행하지 않았으므로 그렇게 적습니다. 미실행을 통과로 바꿔 적지 않습니다.',
    kindsCaption: '세 가지 근거는 서로 대신하지 못합니다',
    kindsHead: ['말하려는 것', '필요한 근거', '이것만으로는 말할 수 없는 것'],
    kinds: [
      ['코드를 바꿨다', '변경 내용과 변경된 빌드', '의도대로 동작하는지'],
      [
        '검사가 통과했다',
        '실행한 검사의 이름, 환경, 결과 기록',
        '검사가 보지 않는 것. 실제 보조기술에서 구별되는지',
      ],
      [
        '사용자의 과업이 회복됐다',
        '처음 막혔던 입력 방식과 환경에서 같은 단계를 다시 한 관찰',
        '확인하지 않은 다른 조합',
      ],
    ],
    contextCaption: '재검증에서 따로 보는 다섯 문맥',
    contextHead: ['문맥', '확인하는 것', '상태'],
    contexts: [
      ['단일 화면 (알림 설정 V04)', '버튼이 하나일 때 이름과 상태', '미실행'],
      ['목록 (회차 목록 V02)', 'S17과 S18의 이름이 서로 다른지', '미실행'],
      ['이웃 행', 'S17의 대기 · 실패 · 성공이 S18의 상태를 바꾸지 않는지', '미실행'],
      ['기존 키', 'Enter와 Space로 누르는 동작이 수정 전과 같은지', '미실행'],
      ['재진입', '뷰를 떠났다 돌아왔을 때 저장된 상태가 보이는지', '미실행'],
    ],
    same: '재검증은 처음 재현한 것과 같은 단계, 같은 입력 방식, 같은 환경에서 합니다. 달라지는 것은 빌드 하나입니다. 환경이나 빌드가 바뀌었는데 예전 기록의 “충족”을 그대로 옮기지 않습니다. 조건이 바뀌면 그 행은 다시 미실행입니다.',
    riskTitle: '확인하지 못한 조합은 잔여 위험으로',
    risk: [
      '지원한다고 정한 조합 가운데 확인하지 못한 것이 있으면 “문제없음”으로 적지 않습니다. 잔여 위험으로 적고, 담당과 다시 볼 조건을 붙입니다. 조합을 정하고 기록하는 양식은 ',
      '에서 다뤘습니다.',
    ],
    riskCaption: '잔여 위험 기록 (가상의 채운 예)',
    riskHead: ['잔여 위험', '사용자에게 남을 수 있는 영향', '담당', '재검토 조건'],
    risks: [
      [
        '화면 낭독기 조합에서의 확인이 미실행',
        '이름은 바뀌었어도 실제 전달이 기대와 다를 수 있음',
        '접근성 담당 (역할)',
        '다음 배포 전. 또는 같은 종류의 제보가 다시 들어올 때',
      ],
      [
        '음성 입력에서의 확인이 미실행',
        '보이는 회차로 버튼을 지목하지 못할 수 있음',
        '접근성 담당 (역할)',
        '지원 조합에 음성 입력을 넣기로 정할 때',
      ],
    ],
  },
  en: {
    start:
      'Starting state: finding F-01 is a fictional finding that the mute buttons in the session list have no name, so the S17 button cannot be picked. The goal is that only S17 saves as muted, S18 stays not muted, and if saving fails, the error can be found and retried.',
    beforeLabel: 'Before the fix (fictional version, fixed code)',
    afterLabel: 'After the fix (proposed fix)',
    fix: [
      'The proposed fix puts the target session in the visible text and the name, and keeps the name unchanged when pressed. Pressed is conveyed separately with aria-pressed. A reference implementation with the same structure can be operated in ',
      '.',
    ],
    predict:
      'Predict first. If you read the fixed code and confirmed the name is there, is the retest done?',
    caption: 'F-01 retest state table: before and after under the same conditions',
    head: [
      'Step',
      'Expectation written in the text',
      'Before the fix (reading code)',
      'Automated check after the fix',
      'Actual observation after the fix',
    ],
    rows: [
      [
        'Start',
        'S17 and S18 both not muted (false). Both button names contain the session',
        'Neither button has a name',
        'Not run',
        'Not run',
      ],
      [
        'Press S17',
        'Only S17 waits to save. Pressing again while waiting adds no request. S18 is false',
        'The target cannot be picked, so this step is not reached',
        'Not run',
        'Not run',
      ],
      [
        'Save fails',
        'S17 stays false. The error text is tied to the S17 button as its description. Focus stays on the S17 button',
        'Not applicable',
        'Not run',
        'Not run',
      ],
      ['Retry succeeds', 'Only S17 is true. S18 is false', 'Not applicable', 'Not run', 'Not run'],
    ],
    answer:
      'It is not done. Reading the code is evidence that “the code changed”. The two right-hand columns are all not run. This page ran no check, so that is what it says. Do not rewrite not run as passed.',
    kindsCaption: 'Three kinds of evidence do not stand in for each other',
    kindsHead: ['What you want to say', 'Evidence needed', 'What this alone cannot say'],
    kinds: [
      ['The code changed', 'The change and the changed build', 'Whether it behaves as intended'],
      [
        'The check passed',
        'The name, environment, and result record of the check that ran',
        'What the check does not look at. Whether it is distinguishable in real assistive technology',
      ],
      [
        'The user task recovered',
        'An observation of the same steps redone with the input method and environment that were blocked at first',
        'Other combinations not confirmed',
      ],
    ],
    contextCaption: 'Five contexts looked at separately in a retest',
    contextHead: ['Context', 'What is confirmed', 'State'],
    contexts: [
      [
        'Single screen (notification settings V04)',
        'Name and state when there is one button',
        'Not run',
      ],
      ['List (session list V02)', 'Whether the names of S17 and S18 differ', 'Not run'],
      [
        'Neighboring row',
        'Whether waiting, failure, and success of S17 leave the state of S18 unchanged',
        'Not run',
      ],
      [
        'Existing keys',
        'Whether pressing with Enter and Space behaves as before the fix',
        'Not run',
      ],
      [
        'Re-entry',
        'Whether the saved state is shown after leaving the view and returning',
        'Not run',
      ],
    ],
    same: 'Retest with the same steps, input method, and environment as the first reproduction. The one thing that differs is the build. When the environment or build has changed, do not carry over the “met” of an old record. When a condition changes, that row is not run again.',
    riskTitle: 'Unconfirmed combinations become residual risk',
    risk: [
      'If some of the combinations declared supported were not confirmed, do not write “no problem”. Write it as residual risk, with an owner and a condition for looking again. The form for setting and recording combinations was covered in ',
      '.',
    ],
    riskCaption: 'Residual risk record (fictional filled-in example)',
    riskHead: [
      'Residual risk',
      'Impact that may remain for users',
      'Owner',
      'Condition for review',
    ],
    risks: [
      [
        'The check in screen reader combinations is not run',
        'The name changed, but what is actually conveyed may differ from the expectation',
        'Accessibility lead (role)',
        'Before the next release, or when the same kind of report comes in again',
      ],
      [
        'The check with voice input is not run',
        'The button may not be addressable by the visible session',
        'Accessibility lead (role)',
        'When voice input is added to the supported combinations',
      ],
    ],
  },
};

export const RetestSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.retest.id}>
      <DocH2 {...toc.retest} />
      <p>{c.start}</p>
      <CodeBlock label={c.beforeLabel} code={before} tone="bad" />
      <CodeBlock label={c.afterLabel} code={after} tone="good" />
      <p>
        {c.fix[0]}
        <PageLink locale={locale} id="component-api-defaults" hash="api-practice" />
        {c.fix[1]}
      </p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <DocTable caption={c.kindsCaption} head={c.kindsHead} rows={c.kinds} />
      <DocTable caption={c.contextCaption} head={c.contextHead} rows={c.contexts} />
      <p>{c.same}</p>
      <Callout variant="note" title={c.riskTitle}>
        {c.risk[0]}
        <PageLink locale={locale} id="support-matrix" hash="record-template" />
        {c.risk[1]}
      </Callout>
      <DocTable caption={c.riskCaption} head={c.riskHead} rows={c.risks} />
    </section>
  );
};
