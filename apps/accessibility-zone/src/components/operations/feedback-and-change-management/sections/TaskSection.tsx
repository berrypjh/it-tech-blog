import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const blank = {
  ko: `| 항목 | 내용 |
| --- | --- |
| 제보 번호 | |
| 최소 제보 (무엇을 하려 했고 무슨 일이 있었는지) | |
| 희망 답변 방식 | |
| 상태 | |
| 담당 (역할) | |
| 근거 | |
| 다음 안내일 | |
| 임시 대안과 남는 영향 | |
| 수정 버전 · 재검증 | |
| 결과 공유 방법과 종료 근거 | |
| 재개 조건과 재개 이력 | |`,
  en: `| Item | Content |
| --- | --- |
| Report number | |
| Minimal report (what was attempted and what happened) | |
| Preferred reply method | |
| State | |
| Owner (role) | |
| Grounds | |
| Next notice date | |
| Temporary alternative and remaining impact | |
| Fixed version, retest | |
| How the result is shared, grounds for closing | |
| Reopening condition and reopening history | |`,
};

const receipt = {
  ko: `[접수 답변 예시]
제보를 받았습니다. 제보 번호는 EVT-17입니다.
회차 목록에서 한 회차만 음소거하려 할 때 버튼을 구별하기 어렵다는 내용으로 이해했습니다.
이 건은 접근성 담당이 맡습니다.
(다음 안내일을 적는다)까지 확인한 내용이나 추가로 여쭐 내용을 알려 드리겠습니다.
그동안에는 회차 상세 화면에서 음소거할 수 있습니다. 이 방법이 맞지 않으면 알려 주세요.
답변은 요청하신 방식으로 드립니다.`,
  en: `[Example receipt reply]
We received your report. The report number is EVT-17.
We understand it as: when trying to mute only one session in the session list, the buttons are hard to tell apart.
The accessibility lead owns this case.
By (write the next notice date) we will tell you what we confirmed or ask anything further.
Meanwhile, you can mute from the session detail screen. If this does not work for you, please tell us.
We will reply by the method you asked for.`,
};

const result = {
  ko: `[결과 답변 예시]
제보 번호 EVT-17의 결과를 알려 드립니다.
(수정 버전을 적는다)에서 음소거 버튼의 이름에 회차를 넣었습니다.
저희가 확인한 것: (확인한 환경과 결과를 적는다)
아직 확인하지 못한 것: (미실행 항목을 적는다)
사용하시는 환경에서 여전히 구별하기 어렵다면 이 번호로 다시 알려 주세요. 같은 기록을 이어서 봅니다.`,
  en: `[Example result reply]
Here is the result for report number EVT-17.
In (write the fixed version) we put the session in the name of the mute buttons.
What we confirmed: (write the environments checked and the results)
What we have not confirmed yet: (write the not-run items)
If they are still hard to tell apart in your environment, please tell us again with this number. We continue from the same record.`,
};

const content = {
  ko: {
    intro:
      '과업은 EVT-17 한 건을 접수부터 종료까지, 그리고 변경으로 재발했을 때 다시 여는 데까지 한 기록으로 잇는 것입니다. 모든 내용은 가상입니다. 제보한 사람의 이름, 주소, 장애 정보는 기록에 없고, 이 페이지에는 보내는 기능이 없습니다.',
    materialTitle: '주어진 자료',
    material:
      '제보: “S17만 음소거하려는데 어떤 버튼인지 구별하기 어렵다.” 제보한 사람은 답변을 글로 받기를 원했습니다. 목표는 S17만 음소거 적용으로 저장되고, S18은 음소거 해제로 남고, 실패하면 오류를 찾아 다시 시도할 수 있는 것입니다. 수정안은 버튼의 이름에 회차를 넣는 것입니다. 수정이 나간 뒤, 공용 컴포넌트의 변경으로 회차 목록의 이름이 다시 빠졌다는 것이 관찰됐습니다.',
    statesCaption: '이 기록의 상태 낱말 (예시 정책)',
    statesHead: ['상태', '뜻', '이 상태가 아닌 것'],
    states: [
      ['접수', '제보를 받고 번호와 담당을 정함', '—'],
      ['확인 중', '재현하고 있거나 추가 정보를 요청함', '재현이 안 됐다고 닫은 상태'],
      ['미해결', '문제를 확인했고 아직 고치지 않음. 임시 대안을 안내함', '답이 없어 방치된 상태'],
      [
        '수정 확인',
        '수정 버전에서 재검증했고, 결과를 합의한 방법으로 알림',
        '코드를 바꾸기만 한 상태',
      ],
      ['종료', '종료 근거가 기록됨', '답변을 보내기만 한 상태. 무응답'],
      ['재개', '종료 뒤 같은 문제가 관찰돼 같은 기록을 다시 엶', '새 버전이 나오기만 한 상태'],
    ],
    blankTitle: '빈 기록',
    blankNote: '먼저 아래 빈 기록을 복사해, 주어진 자료로 시간순에 따라 직접 채워 보세요.',
    blankLabel: '빈 제보 기록 (복사해서 쓰기)',
    filledTitle: '채운 예: 시간순 기록',
    timelineCaption: 'EVT-17 시간순 기록 (가상의 작성본)',
    timelineHead: ['순서', '상태', '담당', '근거', '다음 안내일'],
    timeline: [
      [
        '1. 최소 제보와 희망 답변 방식',
        '접수',
        '접수 창구',
        '제보 원문. 답변은 글로 받기를 원함',
        '(접수 확인을 보낼 날)',
      ],
      [
        '2. 접수 확인',
        '접수',
        '접근성 담당',
        '접수 답변을 요청한 방식으로 보낸 기록',
        '(확인 결과를 알릴 날)',
      ],
      [
        '3. 재현 또는 추가 정보 요청',
        '확인 중',
        '접근성 담당',
        '재현 기록. 재현되지 않으면 시도한 조건과 추가로 물은 내용',
        '(다음 안내일)',
      ],
      [
        '4. 임시 대안과 영향',
        '미해결',
        '접근성 담당',
        '회차 상세에서 음소거하는 대안을 직접 확인한 기록. 남는 영향',
        '(수정 일정을 알릴 날)',
      ],
      [
        '5. 수정 버전과 재검증',
        '미해결',
        '부품 담당 · 검증 담당',
        '수정 버전 번호. 재검증의 기대 · 미실행 · 실제 관찰',
        '(결과를 알릴 날)',
      ],
      [
        '6. 결과 공유와 종료 근거',
        '수정 확인 → 종료',
        '접근성 담당',
        '결과 답변을 글로 보낸 기록. 종료 근거: 수정 버전에서 처음 막힌 조건으로 재검증함',
        '없음',
      ],
      [
        '7. 재개',
        '재개',
        '접근성 담당',
        '공용 컴포넌트 변경 뒤 회차 목록의 이름이 빠진 것을 관찰한 기록 (빌드, 날짜, 단계)',
        '(재개 사실을 알릴 날)',
      ],
    ],
    receiptLabel: '접수 답변 예시 (가상. 보내지 않음)',
    resultLabel: '결과 답변 예시 (가상. 보내지 않음)',
    replyNote:
      '두 답변 모두 접근할 수 없는 폼을 다시 쓰라고 하지 않고, 제보한 사람이 고른 방식으로 답합니다. 결과 답변은 확인한 것과 확인하지 못한 것을 나눠 적고, 다시 알릴 길을 남깁니다.',
    diffTitle: '변경 전후 기록',
    diffSummary: '변경 전후 기록 보기',
    diffNote:
      '재개할 때 기존 칸을 덮어쓰지 않습니다. 종료 때의 기록을 그대로 두고 재개 내용을 이어 적습니다.',
    diffCaption: 'EVT-17 기록: 종료 시점과 재개 시점',
    diffHead: ['항목', '종료 시점', '재개 시점'],
    diff: [
      ['상태', '종료', '재개'],
      ['담당 (역할)', '접근성 담당', '접근성 담당. 부품 담당에게 수정 요청'],
      [
        '근거',
        '수정 버전에서 재검증한 기록 (보존)',
        '보존한 기록에 더해, 변경 뒤 이름이 빠진 것을 관찰한 기록',
      ],
      ['다음 안내일', '없음', '(재개 사실과 임시 대안을 알릴 날)'],
      [
        '임시 대안과 남는 영향',
        '없음',
        '회차 상세에서 음소거. 그 화면도 같은 부품이라 대안이 되는지 다시 확인',
      ],
      [
        '재개 이력',
        '없음',
        '공용 컴포넌트 변경으로 재발. 회귀 검사가 이 변경을 잡지 못한 이유를 함께 조사',
      ],
    ],
    casesTitle: '풀이: 판단이 갈리는 경우',
    casesCaption: '일곱 가지 경우의 처리',
    casesHead: ['경우', '하지 않는 것', '하는 것'],
    cases: [
      [
        '제보한 사람이 답이 없음',
        '무응답을 해결로 보고 닫음',
        '우리가 확인한 근거로 판단함. 확인하지 못한 것은 미실행으로 남기고, 다시 알릴 길을 열어 둠',
      ],
      [
        '재현이 안 됨',
        '“재현 불가”로 종료',
        '시도한 조건을 적고 추가 정보를 요청함. 상태는 확인 중',
      ],
      [
        '긴급 차단',
        '보통 순서대로 대기시킴',
        '필수 과업이 막히고 대안이 없으면 즉시 임시 대안이나 완화를 먼저 안내하고 담당을 올림',
      ],
      [
        '중복 제보',
        '뒤에 온 제보를 답 없이 닫음',
        '같은 기록에 잇고, 제보한 사람마다 접수와 결과를 알림. 관찰 수에 더함',
      ],
      [
        '공급자 지연',
        '“공급자 문제”로 적고 기다림',
        '계약의 기한과 상향 경로를 쓰고, 대체 경로를 안내함. 상태는 미해결',
      ],
      [
        '유예 만료',
        '기한이 지난 유예를 그대로 둠',
        '차단으로 돌리거나 여섯 항목을 다시 채워 새로 승인함',
      ],
      [
        '새 보조기술 버전',
        '재발로 기록하거나, 확인 없이 괜찮다고 봄',
        '재검토 신호로 적고 재검증 항목을 미실행으로 돌림. 재발을 보면 그때 재개',
      ],
    ],
    record:
      '검증 기록: 채운 기록을 이 건을 모르는 사람에게 건네고, 지금 상태와 담당, 다음 안내일, 종료 근거를 기록만 보고 말할 수 있는지 확인해 보세요. 말하지 못하는 칸이 있으면 그 칸을 고칩니다.',
  },
  en: {
    intro:
      'The task is to tie the one case EVT-17 into one record from receipt to closing, and on to reopening when a change brings it back. Everything is fictional. The reporter’s name, address, and disability information are not in the record, and this page has no sending feature.',
    materialTitle: 'Given material',
    material:
      'Report: “I want to mute only S17, but it is hard to tell which button is which.” The reporter wanted replies in writing. The goal is that only S17 saves as muted, S18 stays not muted, and on failure the error can be found and retried. The proposed fix puts the session in the button name. After the fix shipped, it was observed that a change to the shared component dropped the name from the session list again.',
    statesCaption: 'State words of this record (example policy)',
    statesHead: ['State', 'Meaning', 'What this state is not'],
    states: [
      ['Received', 'The report was received and a number and owner set', '—'],
      [
        'Checking',
        'Reproducing, or asking for more information',
        'Closed because it did not reproduce',
      ],
      [
        'Unresolved',
        'The problem is confirmed and not fixed yet. A temporary alternative was given',
        'Left unattended with no reply',
      ],
      [
        'Fix confirmed',
        'Retested on the fixed version, and the result told by the agreed method',
        'Only the code changed',
      ],
      ['Closed', 'Grounds for closing are recorded', 'Only a reply was sent. No reply'],
      [
        'Reopened',
        'After closing, the same problem was observed and the same record opened again',
        'Only a new version came out',
      ],
    ],
    blankTitle: 'Blank record',
    blankNote:
      'First copy the blank record below and fill it in yourself in time order from the given material.',
    blankLabel: 'Blank report record (copy and use)',
    filledTitle: 'Filled-in example: record in time order',
    timelineCaption: 'EVT-17 record in time order (fictional completed version)',
    timelineHead: ['Step', 'State', 'Owner', 'Grounds', 'Next notice date'],
    timeline: [
      [
        '1. Minimal report and preferred reply method',
        'Received',
        'Intake desk',
        'The report as received. Wants replies in writing',
        '(the day the receipt is sent)',
      ],
      [
        '2. Receipt confirmation',
        'Received',
        'Accessibility lead',
        'Record of sending the receipt reply by the requested method',
        '(the day the check result is told)',
      ],
      [
        '3. Reproduction or request for more information',
        'Checking',
        'Accessibility lead',
        'Reproduction record. If it does not reproduce, the conditions tried and what was asked',
        '(next notice date)',
      ],
      [
        '4. Temporary alternative and impact',
        'Unresolved',
        'Accessibility lead',
        'Record of directly checking the alternative of muting on session detail. Remaining impact',
        '(the day the fix schedule is told)',
      ],
      [
        '5. Fixed version and retest',
        'Unresolved',
        'Part owner, verifier',
        'Fixed version number. Expectation, not run, and actual observation of the retest',
        '(the day the result is told)',
      ],
      [
        '6. Sharing the result, grounds for closing',
        'Fix confirmed → Closed',
        'Accessibility lead',
        'Record of sending the result reply in writing. Grounds for closing: retested on the fixed version under the condition first blocked',
        'None',
      ],
      [
        '7. Reopening',
        'Reopened',
        'Accessibility lead',
        'Record of observing the name missing from the session list after the shared component change (build, date, steps)',
        '(the day the reopening is told)',
      ],
    ],
    receiptLabel: 'Example receipt reply (fictional; not sent)',
    resultLabel: 'Example result reply (fictional; not sent)',
    replyNote:
      'Neither reply sends the reporter back to an inaccessible form, and both answer by the method the reporter chose. The result reply separates what was confirmed from what was not, and leaves a way to report again.',
    diffTitle: 'Record before and after the change',
    diffSummary: 'Show the record before and after the change',
    diffNote:
      'When reopening, do not overwrite existing cells. Leave the record from closing as it is and continue with the reopening.',
    diffCaption: 'EVT-17 record: at closing and at reopening',
    diffHead: ['Item', 'At closing', 'At reopening'],
    diff: [
      ['State', 'Closed', 'Reopened'],
      [
        'Owner (role)',
        'Accessibility lead',
        'Accessibility lead. Fix requested from the part owner',
      ],
      [
        'Grounds',
        'Record of the retest on the fixed version (kept)',
        'The kept record, plus the record of observing the name missing after the change',
      ],
      [
        'Next notice date',
        'None',
        '(the day the reopening and the temporary alternative are told)',
      ],
      [
        'Temporary alternative and remaining impact',
        'None',
        'Mute on session detail. That screen uses the same part, so check again whether it works as an alternative',
      ],
      [
        'Reopening history',
        'None',
        'Recurred through a shared component change. Also investigate why the regression check did not catch this change',
      ],
    ],
    casesTitle: 'Solution: cases where the judgment divides',
    casesCaption: 'Handling seven cases',
    casesHead: ['Case', 'What not to do', 'What to do'],
    cases: [
      [
        'The reporter does not reply',
        'Treat no reply as resolved and close',
        'Judge on the grounds we confirmed. Leave what was not confirmed as not run, and keep a way to report again open',
      ],
      [
        'It does not reproduce',
        'Close as “cannot reproduce”',
        'Write the conditions tried and ask for more information. The state is checking',
      ],
      [
        'Urgent block',
        'Make it wait in the normal order',
        'If an essential task is blocked with no alternative, give a temporary alternative or mitigation at once and escalate the owner',
      ],
      [
        'Duplicate report',
        'Close the later report without a reply',
        'Attach it to the same record and tell each reporter the receipt and the result. Add it to the observation count',
      ],
      [
        'Supplier delay',
        'Write “supplier problem” and wait',
        'Use the contract deadline and escalation path, and point to the alternative path. The state is unresolved',
      ],
      [
        'Deferral expired',
        'Leave a deferral past its deadline as is',
        'Return it to blocking, or fill in the six items again and approve anew',
      ],
      [
        'New assistive technology version',
        'Record a recurrence, or assume it is fine without checking',
        'Write it as a review signal and return the retest items to not run. Reopen when a recurrence is seen',
      ],
    ],
    record:
      'Verification record: hand the filled-in record to someone who does not know this case, and check whether they can state the current state, owner, next notice date, and grounds for closing from the record alone. If there is a cell they cannot state, fix that cell.',
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro}</p>
      <DocH3>{c.materialTitle}</DocH3>
      <p>{c.material}</p>
      <DocTable caption={c.statesCaption} head={c.statesHead} rows={c.states} />
      <DocH3>{c.blankTitle}</DocH3>
      <p>{c.blankNote}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <DocH3>{c.filledTitle}</DocH3>
      <DocTable caption={c.timelineCaption} head={c.timelineHead} rows={c.timeline} />
      <CodeBlock label={c.receiptLabel} code={receipt[locale]} />
      <CodeBlock label={c.resultLabel} code={result[locale]} />
      <p>{c.replyNote}</p>
      <DocH3>{c.diffTitle}</DocH3>
      <p>{c.diffNote}</p>
      <details className="rounded-sm border border-stroke-light p-md">
        <summary className="cursor-pointer font-semiBold text-text-default">
          {c.diffSummary}
        </summary>
        <DocTable caption={c.diffCaption} head={c.diffHead} rows={c.diff} />
      </details>
      <DocH3>{c.casesTitle}</DocH3>
      <DocTable caption={c.casesCaption} head={c.casesHead} rows={c.cases} />
      <p>{c.record}</p>
    </section>
  );
};
