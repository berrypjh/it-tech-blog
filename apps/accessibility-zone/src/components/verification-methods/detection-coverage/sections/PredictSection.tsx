import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { fixtureCode } from '../../shared/fixtures';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '같은 음소거 버튼의 결함 두 가지입니다. 두 코드는 이 페이지에서 실행하지 않고 글자로만 보입니다.',
    aLabel: 'A: 이름이 없는 아이콘 버튼 (결함 예시)',
    bLabel: 'B: 이름은 있지만 바뀌지 않는 버튼 (결함 예시)',
    ask: '풀이를 열기 전에 예상해 보세요. 아래 네 가지 검사는 A와 B를 각각 찾을까요, 놓칠까요?',
    list: [
      '이 저장소의 lint 설정',
      'axe의 button-name 규칙',
      'Space를 누른 뒤 aria-pressed를 읽는 행동 검사',
      '응답과 첫 h1만 보는 smoke 검사',
    ],
    reveal: '풀이 보기',
    note: '아래 표는 교육용 예상입니다. 이 페이지가 검사를 실행해 얻은 결과가 아닙니다.',
    caption: '검사별 예상 (교육용)',
    head: ['검사', 'A: 이름 없음', 'B: 바뀌지 않음'],
    rows: [
      [
        '이 저장소의 lint 설정',
        '놓침. 이름을 보는 규칙이 켜져 있지 않습니다',
        '놓침. 처리기가 없다는 것은 규칙의 대상이 아닙니다',
      ],
      [
        'axe의 button-name 규칙',
        '찾음. 이름을 계산할 수 없습니다',
        '놓침. 이름이 있으므로 통과합니다',
      ],
      [
        'Space 뒤 aria-pressed를 읽는 행동 검사',
        '역할과 이름으로 버튼을 찾지 못해 첫 단계에서 멈춥니다',
        '찾음. Space 뒤에도 false가 그대로입니다',
      ],
      ['응답과 첫 h1만 보는 smoke 검사', '놓침', '놓침'],
    ],
    after:
      '처음 제보로 돌아가면, “음소거가 켜지지 않는다”는 B에 가깝습니다. 이름 규칙이 통과했다는 사실은 이 제보를 반박하지 못합니다. 19.2에서는 이름 규칙을 실제 브라우저에서 돌리는 코드를, 19.3에서는 행동으로 검증하는 코드를 다룹니다.',
  },
  en: {
    intro:
      'Here are two defects of the same mute button. Neither is run on this page; both are shown as text only.',
    aLabel: 'A: an icon button with no name (defect example)',
    bLabel: 'B: a button with a name that does not change (defect example)',
    ask: 'Predict before opening the solution. Will each of the four checks below find or miss A and B?',
    list: [
      'The lint configuration of this repository',
      'The axe button-name rule',
      'A behavior check that reads aria-pressed after pressing Space',
      'The smoke check that looks only at the response and the first h1',
    ],
    reveal: 'Show solution',
    note: 'The table below is a teaching prediction. It is not a result this page obtained by running checks.',
    caption: 'Prediction by check (teaching)',
    head: ['Check', 'A: no name', 'B: does not change'],
    rows: [
      [
        'The lint configuration of this repository',
        'Missed. The rule that looks at names is not enabled',
        'Missed. A missing handler is not what the rules target',
      ],
      [
        'The axe button-name rule',
        'Found. No name can be computed',
        'Missed. It has a name, so it passes',
      ],
      [
        'Behavior check reading aria-pressed after Space',
        'It cannot find the button by role and name, so it stops at the first step',
        'Found. It is still false after Space',
      ],
      ['Smoke check on the response and the first h1', 'Missed', 'Missed'],
    ],
    after:
      'Back to the first report: “mute does not turn on” is close to B. The fact that the name rule passed cannot refute this report. 19.2 covers code that runs the name rule in a real browser, and 19.3 covers code that verifies through behavior.',
  },
};

export const PredictSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.predict.id}>
      <DocH2 {...toc.predict} />
      <p>{c.intro}</p>
      <CodeBlock label={c.aLabel} code={fixtureCode.a} tone="bad" />
      <CodeBlock label={c.bLabel} code={fixtureCode.b} tone="bad" />
      <p>{c.ask}</p>
      <ul>
        {c.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <details className="rounded-sm border border-stroke-light p-md">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <p className="mt-sm">{c.note}</p>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.after}</p>
    </section>
  );
};
