import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const template = {
  ko: `[수동 점검 기록]
대상(페이지와 요소):
환경(운영체제 · 브라우저와 버전 · 기기 · 입력 장치):
점검:
시작 상태:
조작:
본 곳:
본 것:
기대와 같은가(같음 / 다름 / 판단 보류):
(하지 않았다면) 미실행 사유와 다음 시도:`,
  en: `[Manual check record]
Target (page and element):
Environment (operating system, browser and version, device, input device):
Check:
Starting state:
Action:
Where I looked:
What I saw:
Same as expected (same / different / verdict held):
(If not done) reason for not running and next attempt:`,
};

const content = {
  ko: {
    intro:
      '수동 점검의 결과는 사람이 본 것입니다. 그래서 기록에는 어떤 환경에서 무엇을 하고 어디를 봤는지가 함께 있어야 다음 사람이 다시 해 볼 수 있습니다.',
    label: '수동 점검 기록 빈 양식',
    caption: '적는 것과 적지 않는 것',
    head: ['상황', '기록'],
    rows: [
      ['실제 기기에서 직접 눌러 봄', '기기와 본 것을 적습니다'],
      ['개발자 도구의 에뮬레이션으로 봄', '에뮬레이션이라고 적습니다. 실제 기기의 결과가 아닙니다'],
      ['대비를 눈으로만 봄', '측정하지 않았다고 적습니다. 비율을 지어내지 않습니다'],
      ['터치 기기가 없어 하지 못함', '미실행. 사유와 다음 시도를 적습니다'],
      ['화면 낭독기로 듣지 않음', '미실행. 발화를 추정해 적지 않습니다'],
    ],
    after:
      '바꿔 볼 조건: 같은 점검을 다른 브라우저 하나에서 반복하고, 두 기록에서 달라진 칸이 있는지 견줘 보세요. 달라졌다면 무엇이 다른 환경이었는지부터 적습니다.',
    calloutTitle: '자동 검사의 통과를 옮겨 적지 않습니다',
    callout:
      '19.2의 규칙 검사나 19.3의 행동 검사가 통과했다는 사실은 이 점검표의 어느 칸도 채우지 않습니다. 묻는 질문이 다르기 때문입니다.',
  },
  en: {
    intro:
      'The result of a manual check is what a person saw. So the record needs the environment, what was done, and where they looked, so the next person can try again.',
    label: 'Blank manual check record',
    caption: 'What to write and what not to write',
    head: ['Situation', 'Record'],
    rows: [
      ['Pressed directly on a real device', 'Write the device and what you saw'],
      [
        'Seen through emulation in developer tools',
        'Write that it was emulation. It is not a real device result',
      ],
      ['Contrast judged by eye only', 'Write that it was not measured. Do not invent a ratio'],
      ['Could not do it without a touch device', 'Not run. Write the reason and the next attempt'],
      ['Did not listen with a screen reader', 'Not run. Do not write guessed speech'],
    ],
    after:
      'A condition to change: repeat the same check in one other browser, and compare whether any cell differs between the two records. If it does, start by writing what was different about the environment.',
    calloutTitle: 'Do not copy over a pass from automated checks',
    callout:
      'The fact that the rule check in 19.2 or the behavior check in 19.3 passed fills no cell of this checklist, because they ask different questions.',
  },
};

export const RecordSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.record.id}>
      <DocH2 {...toc.record} />
      <p>{c.intro}</p>
      <CodeBlock label={c.label} code={template[locale]} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
