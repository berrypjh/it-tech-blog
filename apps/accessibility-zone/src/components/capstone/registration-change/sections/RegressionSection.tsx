import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const shared = 'apps/accessibility-zone/src/components/capstone/shared';

const steps = {
  ko: `# 저장소 루트의 작업 사본에서 실행합니다. 내 수정본(BookingMine.tsx)은 건드리지 않습니다.

# 1. 내 수정본을 한 번 더 복사합니다. -n은 이미 있는 파일을 덮어쓰지 않습니다.
cp -n ${shared}/BookingMine.tsx \\
      ${shared}/BookingMineBroken.tsx

# 2. 복사본에서 조건 하나만 없앱니다. (예: 늦은 응답을 무시하는 조건)
# 3. booking-entry.ts의 한 줄을 복사본으로 바꾸고 23장 검사를 돌립니다.
# 4. 한 줄을 내 수정본으로 되돌리고 같은 검사를 다시 돌립니다.
# 5. 끝나면 한 줄을 원래대로 되돌립니다.
git diff -- ${shared}/booking-entry.ts`,
  en: `# Run in your working copy at the repository root. Leave your fix (BookingMine.tsx) untouched.

# 1. Copy your fix once more. -n does not overwrite an existing file.
cp -n ${shared}/BookingMine.tsx \\
      ${shared}/BookingMineBroken.tsx

# 2. In the copy, remove just one condition. (For example: the condition that ignores a late response)
# 3. Change the one line of booking-entry.ts to the copy and run the chapter 23 checks.
# 4. Put the line back to your fix and run the same checks again.
# 5. When done, put the line back to the original.
git diff -- ${shared}/booking-entry.ts`,
};

const blank = {
  ko: `환경 (OS · 브라우저 · 도구 판본):
검사 파일과 검사 이름:
관찰 대상과 기대값:

| 단계 | 대상 (파일 · 커밋 또는 차이) | 결과 | 실패한 검사와 이유 | 로그 · 증거 ID |
| --- | --- | --- | --- | --- |
| 1. 원래 결함 | | | | |
| 2. 내 수정 | | | | |
| 3. 결함 하나만 다시 넣음 | | | | |
| 4. 복구 뒤 | | | | |
| 대조: 정상 순서 | | | | |

로그를 받지 못한 단계: (미실행으로 둔다)`,
  en: `Environment (OS · browser · tool versions):
Check file and check name:
Observed target and expected value:

| Step | Target (file · commit or diff) | Result | Failed check and reason | Log · evidence ID |
| --- | --- | --- | --- | --- |
| 1. Original defect | | | | |
| 2. My fix | | | | |
| 3. One defect put back | | | | |
| 4. After restoring | | | | |
| Control: normal order | | | | |

Steps with no log received: (leave as not run)`,
};

const content = {
  ko: {
    intro:
      '검사가 통과한다는 것만으로는 그 검사가 결함을 잡는지 알 수 없습니다. 처음부터 아무것도 보지 않는 검사도 통과하기 때문입니다. 같은 환경, 같은 관찰 대상, 같은 검사, 같은 기대값으로 네 번 확인합니다.',
    proofCaption: '회귀 검사를 입증하는 네 단계와 대조군',
    proofHead: ['단계', '대상', '기대하는 결과', '이 단계가 말해 주는 것'],
    proof: [
      ['1', '원래 결함이 있는 시작 코드', '해당 검사가 실패', '검사가 그 결함을 볼 수 있음'],
      ['2', '내 수정본', '같은 검사가 통과', '수정이 그 조건을 지킴'],
      [
        '3',
        '내 수정본의 복사본에 결함 하나만 다시 넣음',
        '그 결함의 검사만 실패',
        '검사가 그 결함 하나와 이어져 있음',
      ],
      ['4', '다시 내 수정본', '다시 통과', '3의 실패가 넣은 결함 때문이었음'],
      [
        '대조',
        '응답이 보낸 순서대로 오는 정상 순서',
        '모든 단계에서 통과',
        '검사가 순서와 상관없이 실패하는 것이 아님',
      ],
    ],
    example:
      '예를 들어 복사본에서 늦은 응답을 무시하는 조건만 없애면, 요청 B 다음에 요청 A를 전달했을 때 마지막 목록과 선택이 R18인지 보는 검사만 실패해야 합니다. 이름 검사나 초안 유지 검사까지 함께 실패하면 결함을 하나보다 많이 넣은 것입니다.',
    invalidCaption: '입증으로 치지 않는 것',
    invalidHead: ['경우', '이유'],
    invalid: [
      ['컴파일 오류나 페이지를 찾지 못해 실패', '결함을 본 것이 아니라 실행하지 못한 것'],
      ['기대값이 처음부터 거짓이라 늘 실패', '수정과 상관없이 실패하므로 아무것도 말하지 않음'],
      ['기대값을 바꿔서 통과', '같은 검사가 아님'],
      ['환경이나 데이터를 단계마다 다르게 함', '무엇 때문에 결과가 달라졌는지 알 수 없음'],
    ],
    stepsLabel: '결함 하나만 다시 넣어 보기 (작업 사본에서)',
    safe: '원본 파일이나 다른 사람의 작업을 되돌려서 결함을 재현하지 않습니다. 결함은 복사본에만 넣습니다.',
    blankLabel: '회귀 입증 기록 (복사해서 쓰기)',
    calloutTitle: '로그를 받기 전에는 미실행입니다',
    callout:
      '검사 파일이 있다는 것은 실행했다는 뜻이 아닙니다. 실행한 로그가 없는 단계는 “미실행”으로 둡니다.',
  },
  en: {
    intro:
      'A check passing does not tell you whether it catches the defect. A check that looks at nothing passes too. Check four times with the same environment, the same observed target, the same check, and the same expected value.',
    proofCaption: 'Four steps that prove a regression check, and a control',
    proofHead: ['Step', 'Target', 'Expected result', 'What this step tells you'],
    proof: [
      [
        '1',
        'The starter code with the original defect',
        'The check fails',
        'The check can see that defect',
      ],
      ['2', 'My fix', 'The same check passes', 'The fix keeps that condition'],
      [
        '3',
        'A copy of my fix with one defect put back',
        'Only the check for that defect fails',
        'The check is tied to that one defect',
      ],
      ['4', 'My fix again', 'It passes again', 'The failure in 3 came from the defect put back'],
      [
        'Control',
        'The normal order, where responses arrive as sent',
        'It passes at every step',
        'The check does not fail regardless of order',
      ],
    ],
    example:
      'For example, if you remove only the condition that ignores a late response in the copy, then only the check that sees whether the final list and choice are R18, when request A is delivered after request B, should fail. If the name check or the draft-keeping check fails too, more than one defect was put in.',
    invalidCaption: 'What does not count as proof',
    invalidHead: ['Case', 'Why'],
    invalid: [
      [
        'Failing from a compile error or a page not found',
        'It did not see the defect; it could not run',
      ],
      [
        'Always failing because the expectation was false from the start',
        'It fails regardless of the fix, so it says nothing',
      ],
      ['Passing by changing the expectation', 'It is not the same check'],
      [
        'Changing the environment or data between steps',
        'You cannot tell what made the result differ',
      ],
    ],
    stepsLabel: 'Putting just one defect back (in your working copy)',
    safe: 'Do not reproduce the defect by reverting original files or someone else’s work. Put the defect only in a copy.',
    blankLabel: 'Regression proof record (copy and use)',
    calloutTitle: 'Before a log is received, it is not run',
    callout:
      'A check file existing does not mean it was run. Leave a step with no run log as “not run”.',
  },
};

export const RegressionSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.regression.id}>
      <DocH2 {...toc.regression} />
      <p>{c.intro}</p>
      <DocTable caption={c.proofCaption} head={c.proofHead} rows={c.proof} />
      <p>{c.example}</p>
      <DocTable caption={c.invalidCaption} head={c.invalidHead} rows={c.invalid} />
      <CodeBlock label={c.stepsLabel} code={steps[locale]} />
      <p>{c.safe}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
