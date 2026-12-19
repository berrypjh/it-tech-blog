import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '실제 조합이 없어도 기록을 읽고 가르는 연습은 할 수 있습니다. 아래 두 기록은 T3에서 “후보를 고르지 못했다”로 끝난 고정 사례입니다. 겉으로는 같은 실패지만 원인이 있는 층이 다릅니다.',
    caption: '같은 실패, 다른 층 (고정 사례이며 실측이 아님)',
    head: ['기록', '읽는 법', '다음 확인', '판정'],
    rows: [
      [
        '사례 A: ↓를 눌렀더니 문서의 다음 줄을 읽었다. 후보 목록은 그대로였다',
        '키가 콤보박스에 전달되지 않았다. 탐색 모드였을 가능성이 크다',
        'NVDA+Space로 포커스 모드로 바꾼 뒤 ↓를 다시 누른다. 왜 탐색 모드였는지(가상 서버의 버튼에 다녀온 뒤 모드가 바뀌었는지, 자동 전환 설정이 꺼져 있는지)를 적는다',
        '판정 보류. 포커스 모드에서 되면, 돌아온 뒤 모드가 바뀌는 것이 차이가 생긴 단계',
      ],
      [
        '사례 B: 포커스 모드에서 ↓를 누르면 화면의 강조가 다음 후보로 움직인다. 그런데 어느 후보를 가리키는지, 확정됐는지 알 방법이 없었다',
        '키는 전달됐다. 가리키는 후보와 확정한 값이 구별되지 않았다',
        '키보드만으로 한 기록과 견준다. 브라우저의 접근성 검사 도구에서 입력 칸이 가리키는 후보를 본다. 다른 브라우저에서 같은 단계를 한다',
        '실패 후보. 과업에 필요한 의미를 알 수 없었다. 어느 층의 문제인지는 다음 확인 뒤에 정한다',
      ],
    ],
    after:
      '두 사례를 가르는 질문은 하나입니다. 누른 키가 컨트롤까지 갔는가. 가지 않았다면 모드와 설정을 먼저 보고, 갔다면 그때 알 수 있던 이름 · 역할 · 상태를 봅니다.',
    compareTitle: '다른 브라우저와 비교하는 순서',
    compare: [
      '첫 브라우저(Firefox 또는 Chrome)에서 세 과업을 끝내고 기록합니다.',
      '브라우저만 바꿉니다. NVDA의 버전과 설정, 과업, 시작 상태는 그대로 둡니다.',
      '같은 순서로 과업을 하고, 단계마다 첫 기록과 같은지 다른지만 표시합니다.',
      '다른 단계가 나오면 그 단계의 조작과 알 수 있던 것을 적습니다. 원인은 정하지 않습니다.',
      '필요하면 두 브라우저의 접근성 검사 도구에서 같은 요소를 보고, 도구가 보여 준 값이라고 밝혀 적습니다.',
    ],
    calloutTitle: '고정 문장을 기대값으로 두지 않습니다',
    callout:
      '이 글은 “이렇게 들려야 통과”라는 문장을 주지 않습니다. 말하는 문장과 순서는 NVDA의 버전, 음성, 상세 수준, 브라우저에 따라 달라지고, 저자는 이 조합을 실행하지 않았습니다. 기대는 과업에 필요한 의미입니다. 예를 들어 T2라면 “오류가 2개라는 것, 각 링크가 어느 입력란으로 가는지, 고친 뒤 1개가 됐다는 것”을 알 수 있어야 합니다.',
  },
  en: {
    intro:
      'Even without a real combination you can practice reading records and separating them. The two records below are fixed cases from T3 that both end in “could not pick a suggestion”. On the surface it is the same failure, but the cause sits in a different layer.',
    caption: 'Same failure, different layers (fixed cases, not measurements)',
    head: ['Record', 'How to read it', 'Next check', 'Verdict'],
    rows: [
      [
        'Case A: pressing ↓ read the next line of the document. The suggestion list stayed as it was',
        'The key was not delivered to the combobox. Browse mode is likely',
        'Switch to focus mode with NVDA+Space and press ↓ again. Write why it was browse mode (did the mode change after visiting the simulated server’s buttons, or is automatic switching off)',
        'On hold. If it works in focus mode, the mode changing after the return is the step where the difference arose',
      ],
      [
        'Case B: in focus mode, pressing ↓ moves the on-screen highlight to the next suggestion. But there was no way to know which suggestion is active or whether it was committed',
        'The key was delivered. The active suggestion and the committed value could not be told apart',
        'Compare with the keyboard-only record. Look at which suggestion the field refers to in the browser’s accessibility inspector. Do the same step in another browser',
        'A candidate failure. A meaning the task needs could not be known. Which layer is at fault is decided after the next check',
      ],
    ],
    after:
      'One question separates the two cases: did the pressed key reach the control? If not, look at mode and settings first; if it did, look at the name, role, and state that could be known then.',
    compareTitle: 'The order for comparing with another browser',
    compare: [
      'Finish the three tasks in the first browser (Firefox or Chrome) and record them.',
      'Change only the browser. Keep the NVDA version and settings, the tasks, and the start state.',
      'Do the tasks in the same order, and at each step mark only whether it matches the first record.',
      'When a step differs, write the operation and what could be known at that step. Do not decide the cause.',
      'If needed, look at the same element in both browsers’ accessibility inspectors, and write it down as a value shown by the tool.',
    ],
    calloutTitle: 'Do not set a fixed sentence as the expected value',
    callout:
      'This page gives no sentence of the form “it passes if it sounds like this”. The wording and order change with the NVDA version, voice, verbosity, and browser, and the author did not run this combination. The expectation is the meaning the task needs. For T2, for example, you must be able to know that there are 2 errors, which field each link goes to, and that 1 remains after the fix.',
  },
};

export const CasesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.cases.id}>
      <DocH2 {...toc.cases} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <p>
        <strong className="text-text-default">{c.compareTitle}</strong>
      </p>
      <Steps items={c.compare} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
