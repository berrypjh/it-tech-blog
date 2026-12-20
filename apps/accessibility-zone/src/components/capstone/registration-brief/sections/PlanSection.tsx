import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `| 항목 | 내용 |
| --- | --- |
| 과제 번호 | BK-23 |
| 포함하는 단계 (소개부터 신청 취소까지 중 어디) | |
| 취소 · 오류 · 재인증 · 이탈을 포함하는가, 그 이유 | |
| 기준 문서 · 판본 · 목표 수준 | |
| 예외와 제외, 그 사유 | |
| 환경과 버전 (기기, 운영체제, 브라우저, 보조기술, 입력 방식) | |
| 그 환경을 고른 근거 (지원 계획 등) | |
| 최소 단계 | |
| 처음 막힌 위치 | |
| 기대 | |
| 실제 | |
| 출처 (제보, 상황 기록, 직접 관찰 중 무엇) | |
| 영향 (과업을 끝낼 수 있는가) | |
| 복구 (실패한 뒤 다시 할 수 있는가) | |
| 가설 1 | |
| 가설 1을 버리게 할 관찰 | |
| 가설 2 | |
| 가설 2를 버리게 할 관찰 | |
| 좁은 화면 (320 CSS px) | 실행 / 미실행 |
| 키보드만 | 실행 / 미실행 |
| 모바일 터치 | 실행 / 미실행 |
| 실제 보조기술 조합 | 실행 / 미실행 |
| 실패 후 복구 | 실행 / 미실행 |
| 다음 확인 담당 (역할) | |`,
  en: `| Item | Content |
| --- | --- |
| Task number | BK-23 |
| Steps included (which, from introduction to cancelling) | |
| Are cancelling, errors, re-authentication, and leaving included, and why | |
| Reference document, edition, target level | |
| Exceptions and exclusions, with reasons | |
| Environment and versions (device, OS, browser, assistive technology, input method) | |
| Grounds for choosing that environment (support plan, etc.) | |
| Minimal steps | |
| Where it first got stuck | |
| Expected | |
| Actual | |
| Source (report, situation record, or direct observation) | |
| Impact (can the task be finished) | |
| Recovery (can it be done again after a failure) | |
| Hypothesis 1 | |
| The observation that would drop hypothesis 1 | |
| Hypothesis 2 | |
| The observation that would drop hypothesis 2 | |
| Narrow screen (320 CSS px) | run / not run |
| Keyboard only | run / not run |
| Mobile touch | run / not run |
| Real assistive technology combination | run / not run |
| Recovery after failure | run / not run |
| Next owner to check (role) | |`,
};

const content = {
  ko: {
    intro:
      '계획은 두 부분입니다. 어디까지 볼지 정하는 범위와, 무엇을 어떻게 다시 일으켜 볼지 적는 재현 계획입니다. 이 섹션은 답을 주지 않고 적을 칸만 줍니다.',
    scopeTitle: '범위에서 정할 것',
    scopeCaption: '범위에서 정할 여섯 가지',
    scopeHead: ['정할 것', '적는 내용'],
    scope: [
      ['과정의 범위', '소개부터 신청 취소까지 중 포함하는 단계. 한 단계만 따로 떼어 보지 않음'],
      ['취소 · 오류 · 재인증 · 이탈', '각각 포함하는지와 그 이유'],
      ['기준과 목표 수준', '기준 문서의 이름, 판본, 목표 수준'],
      ['예외와 제외', '빼는 것과 빼는 사유. 사유 없이 빼지 않음'],
      ['환경과 버전', '기기, 운영체제, 브라우저, 보조기술, 입력 방식과 그 조합을 고른 근거'],
      ['데이터가 없는 환경', '확인하지 못한 환경은 “미실행”으로 적음. 통과로 적지 않음'],
    ],
    scopeAfter:
      'WCAG 2.2의 적합성 요구사항에는 과정을 이루는 페이지를 함께 본다는 항목(5.2.3 완전한 과정)이 있습니다. 이 과제에서 무엇을 과정으로 묶을지는 직접 정해 적습니다. 범위를 정하는 순서는 WCAG-EM 2.0의 1단계를 따를 수 있습니다. WCAG-EM은 평가 방법론이고 규범이 아닙니다.',
    planTitle: '재현 계획의 빈 기록',
    planNote:
      '아래 빈 기록을 복사해 채웁니다. 가설은 반드시 두 개를 적고, 각 가설 옆에 그 가설을 버리게 할 관찰을 적습니다. 확인 조건 다섯 가지는 계획 단계에서는 모두 “미실행”입니다.',
    planLabel: 'BK-23 재현 계획 (복사해서 쓰기)',
    recordLink: '기록의 각 칸을 쓰는 법은 ',
    recordMid: '와 ',
    recordTail: '에서 다뤘습니다. 여기서는 정의를 되풀이하지 않습니다.',
    envLink: '실제 기기와 보조기술의 관찰을 적는 양식은 ',
    envTail: '에 있습니다.',
    calloutTitle: '반증할 관찰이 없는 가설은 확인할 수 없습니다',
    callout:
      '“무엇이 보이면 이 가설이 틀린 것인가”를 적을 수 없다면, 그 가설은 어떤 결과가 나와도 맞는 것처럼 보입니다. 가설 두 개가 서로 다른 관찰을 예상해야 한쪽을 버릴 수 있습니다.',
    exampleTitle: '채운 예는 다른 사건으로 봅니다',
    exampleNote:
      'BK-23의 채운 예는 이 페이지에 없습니다. 가설과 반증할 관찰을 어떻게 짝짓는지만, 이 과제와 무관한 20~22장의 EVT-17로 보입니다. 직접 적은 뒤에 펼쳐 보세요.',
    exampleSummary: '다른 사건(EVT-17)의 채운 예 보기',
    exampleCaption: 'EVT-17의 가설과 반증할 관찰 (가상. BK-23의 답이 아님)',
    exampleHead: ['칸', 'EVT-17에 적은 내용'],
    example: [
      ['기대', 'S17의 버튼을 다른 회차의 버튼과 구별해 고를 수 있음'],
      ['실제 (제보)', '“S17만 음소거하려는데 어떤 버튼인지 구별하기 어렵다.”'],
      ['가설 1', '버튼에 이름이 없다'],
      ['가설 1을 버리게 할 관찰', '버튼의 계산된 이름에 글자가 있음'],
      ['가설 2', '버튼의 이름이 모두 같다'],
      ['가설 2를 버리게 할 관찰', '버튼의 이름마다 회차가 들어 있음'],
      ['실제 보조기술 조합', '미실행'],
    ],
  },
  en: {
    intro:
      'The plan has two parts: the scope, which sets how far you look, and the reproduction plan, which says what you will make happen again and how. This section gives no answers, only cells to write in.',
    scopeTitle: 'What to set in the scope',
    scopeCaption: 'Six things to set in the scope',
    scopeHead: ['What to set', 'What to write'],
    scope: [
      [
        'Scope of the process',
        'Which steps are included, from introduction to cancelling. One step is not looked at in isolation',
      ],
      ['Cancelling, errors, re-authentication, leaving', 'Whether each is included, and why'],
      [
        'Reference and target level',
        'The name and edition of the reference document, and the target level',
      ],
      [
        'Exceptions and exclusions',
        'What is left out and the reason. Nothing is left out without one',
      ],
      [
        'Environment and versions',
        'Device, OS, browser, assistive technology, input method, and the grounds for choosing that combination',
      ],
      [
        'Environments without data',
        'An environment not checked is written “not run”. It is not written as passing',
      ],
    ],
    scopeAfter:
      'The conformance requirements of WCAG 2.2 include an item that the pages making up a process are looked at together (5.2.3 Complete processes). What to group as the process in this task is for you to set and write down. The order for setting the scope can follow step 1 of WCAG-EM 2.0. WCAG-EM is an evaluation methodology and is not normative.',
    planTitle: 'The blank record of the reproduction plan',
    planNote:
      'Copy the blank record below and fill it in. Always write two hypotheses, and next to each, the observation that would make you drop it. At the planning stage, all five check conditions are “not run”.',
    planLabel: 'BK-23 reproduction plan (copy to use)',
    recordLink: 'How to write each cell of the record was covered in ',
    recordMid: ' and ',
    recordTail: '. The definitions are not repeated here.',
    envLink: 'The form for writing observations from real devices and assistive technology is in ',
    envTail: '.',
    calloutTitle: 'A hypothesis with no refuting observation cannot be checked',
    callout:
      'If you cannot write “what would have to be seen for this hypothesis to be wrong”, the hypothesis looks right whatever the result. Only when two hypotheses expect different observations can you drop one of them.',
    exampleTitle: 'The filled example uses a different case',
    exampleNote:
      'There is no filled example of BK-23 on this page. Only how to pair a hypothesis with its refuting observation is shown, with EVT-17 from chapters 20 to 22, which is unrelated to this task. Open it after writing your own.',
    exampleSummary: 'Show the filled example of a different case (EVT-17)',
    exampleCaption:
      'Hypotheses and refuting observations of EVT-17 (fictional; not the answer to BK-23)',
    exampleHead: ['Cell', 'What was written for EVT-17'],
    example: [
      ['Expected', 'The S17 button can be told apart from the other sessions’ buttons and chosen'],
      ['Actual (report)', '“I want to mute only S17, but it is hard to tell which button it is.”'],
      ['Hypothesis 1', 'The buttons have no name'],
      ['The observation that would drop hypothesis 1', 'The computed name of the button has text'],
      ['Hypothesis 2', 'The buttons all have the same name'],
      ['The observation that would drop hypothesis 2', 'Each button’s name contains its session'],
      ['Real assistive technology combination', 'Not run'],
    ],
  },
};

export const PlanSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.plan.id}>
      <DocH2 {...toc.plan} />
      <p>{c.intro}</p>
      <DocH3>{c.scopeTitle}</DocH3>
      <DocTable caption={c.scopeCaption} head={c.scopeHead} rows={c.scope} />
      <p>{c.scopeAfter}</p>
      <DocH3>{c.planTitle}</DocH3>
      <p>{c.planNote}</p>
      <CodeBlock label={c.planLabel} code={blank[locale]} />
      <p>
        {c.recordLink}
        <PageLink locale={locale} id="barrier-report" hash="write-record" />
        {c.recordMid}
        <PageLink locale={locale} id="retest-and-platform-reports" hash="final-task" />
        {c.recordTail} {c.envLink}
        <PageLink locale={locale} id="evidence-comparison" hash="final-task" />
        {c.envTail}
      </p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <DocH3>{c.exampleTitle}</DocH3>
      <p>{c.exampleNote}</p>
      <details className="rounded-sm border border-stroke-light p-md">
        <summary className="cursor-pointer font-semiBold text-text-default">
          {c.exampleSummary}
        </summary>
        <DocTable caption={c.exampleCaption} head={c.exampleHead} rows={c.example} />
      </details>
    </section>
  );
};
