import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { ChangeRequestDemo } from '../demos/ChangeRequestDemo';
import { getToc } from '../toc';

const before = {
  ko: `요청을 열기 전에 적습니다.

기존 과업 (BK-23)에서 지켜지는 것과 그 증거 ID:
1.
2.
3.
새 요청이 와도 깨지면 안 되는 것:
지금 확인하지 못한 것:`,
  en: `Write this before opening a request.

What holds in the existing task (BK-23), with evidence IDs:
1.
2.
3.
What must not break when a new request comes:
What is not checked right now:`,
};

const after = {
  ko: `요청 ID:
바꾸기 전 화면에서 지켜지지 않은 제약과 증거 ID:
내가 정한 최소 변경 (데이터 · 이벤트 · 화면):
고른 방법과 버린 대안, 그 비용:
새로 쓴 검사와 기대값:
회귀 입증 (실패 → 통과 → 결함 하나 다시 넣어 실패 → 복구 뒤 통과):
기존 과업의 재검증 결과:
미확인 · 미실행:`,
  en: `Request ID:
Constraints not kept on the screen before changing it, with evidence IDs:
The minimum change I decided on (data · events · screen):
The method chosen, the alternatives dropped, and their costs:
Checks newly written, and expected values:
Regression proof (fail → pass → fail with one defect put back → pass after restoring):
Re-verification result of the existing task:
Not checked · not run:`,
};

const content = {
  ko: {
    intro:
      '지금까지는 제보와 과업이 주어져 있었습니다. 실제 일에서는 본 적 없는 요청이 옵니다. 이 섹션에는 변경 요청이 두 장 있고, 직접 열기 전에는 내용이 보이지 않습니다. 시험이 아니므로 감독도 채점도 없습니다. 먼저 생각을 적을 시간을 두려는 것입니다.',
    orderCaption: '요청을 다루는 순서',
    orderHead: ['순서', '하는 일'],
    order: [
      ['1', '기존 과업에서 지켜지는 것과 그 근거를 먼저 적음'],
      ['2', '요청 한 장을 골라 엶. 요청마다 번호가 고정돼 있어 같은 요청을 다시 열 수 있음'],
      ['3', '바꾸기 전 화면에서 요청의 순서를 그대로 해 보고, 무엇이 지켜지지 않는지 기록'],
      ['4', '작업 사본의 내 파일에서 최소한만 바꾸고, 새 검사를 쓰고, 회귀를 입증'],
      ['5', '기존 과업을 다시 확인하고 결과를 적음'],
    ],
    beforeLabel: '요청을 열기 전 기록 (복사해서 쓰기)',
    demoNote:
      '요청은 글로만 되어 있고, 버튼을 눌러 고른 것만 보입니다. 시간이 지나도 저절로 열리거나 닫히지 않고, 고른 내용은 저장되지 않습니다. 닫은 뒤 같은 요청을 다시 열거나 다른 요청을 고를 수 있습니다.',
    afterLabel: '요청을 해결한 기록 (복사해서 쓰기)',
    boundary:
      '이 페이지의 기본 화면은 바뀌지 않습니다. 요청을 열어 읽은 것과, 그 요구를 내 파일에 구현해 검사로 확인한 것은 다른 일입니다. 저장소의 23장 검사는 요청이 열리고 닫히는지만 봅니다. 새 요구의 검사는 직접 씁니다.',
    calloutTitle: '기존 풀이를 그대로 옮길 수 없는 요청을 고릅니다',
    callout:
      '요청의 제약이 이미 모두 지켜진다면, 요청에 적힌 대로 요구를 하나 더 정합니다. 무엇을 더했는지는 기록에 남깁니다.',
  },
  en: {
    intro:
      'Until now the reports and the task were given. In real work, a request you have never seen arrives. This section has two change requests, and their content is not shown until you open one yourself. It is not an exam, so there is no proctoring and no grading. It is there to give you time to write down your thinking first.',
    orderCaption: 'The order for handling a request',
    orderHead: ['Order', 'What to do'],
    order: [
      ['1', 'First write down what holds in the existing task, and its grounds'],
      [
        '2',
        'Choose one request and open it. Each request has a fixed number, so the same request can be opened again',
      ],
      [
        '3',
        'Do the order of the request on the screen before changing it, and record what is not kept',
      ],
      [
        '4',
        'Change only the minimum in your file in the working copy, write new checks, and prove regression',
      ],
      ['5', 'Check the existing task again and write the result'],
    ],
    beforeLabel: 'Record before opening a request (copy and use)',
    demoNote:
      'The requests are text only, and only the one you choose by pressing a button is shown. Nothing opens or closes on its own over time, and your choice is not saved. After closing, you can open the same request again or choose the other.',
    afterLabel: 'Record of resolving a request (copy and use)',
    boundary:
      'The default screen of this page does not change. Opening and reading a request is different from implementing its requirement in your file and confirming it with checks. The chapter 23 checks in the repository only see whether a request opens and closes. You write the checks for the new requirement yourself.',
    calloutTitle: 'Choose a request the existing solution cannot be copied into',
    callout:
      'If the constraints of the request are all kept already, set one more requirement as written in the request. Record what you added.',
  },
};

export const ChangeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.change.id}>
      <DocH2 {...toc.change} />
      <p>{c.intro}</p>
      <DocTable caption={c.orderCaption} head={c.orderHead} rows={c.order} />
      <CodeBlock label={c.beforeLabel} code={before[locale]} />
      <p>{c.demoNote}</p>
      <ChangeRequestDemo />
      <CodeBlock label={c.afterLabel} code={after[locale]} />
      <p>{c.boundary}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
