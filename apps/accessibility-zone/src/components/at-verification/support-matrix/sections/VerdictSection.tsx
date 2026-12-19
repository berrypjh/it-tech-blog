import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '화면 낭독기를 처음 켜면 화면이 계속 말하고 익숙한 키가 다르게 동작합니다. 그래서 어떤 조합이든 과업보다 먼저 세 가지를 확인합니다. 조합마다의 실제 키와 제스처는 다음 세 페이지의 첫 섹션에 있습니다.',
    orderTitle: '과업 전에 확인하는 순서',
    order: [
      '시작: 어떻게 켜는지, 켜졌는지 무엇으로 아는지.',
      '중단과 도움: 말을 바로 멈추는 방법, 길을 잃었을 때 현재 위치를 다시 듣거나 도움말을 여는 방법.',
      '원복: 어떻게 끄는지, 바꾼 설정을 무엇으로 되돌리는지. 바꾸기 전의 값을 먼저 적어 둡니다.',
      '키보드만으로 과업을 한 번 하고 기록합니다.',
      '보조기술을 켜고 과업을 합니다. 중단 조건에 닿으면 멈추고 그 단계까지를 기록합니다.',
      '보조기술을 끄고, 바꾼 설정을 되돌렸는지 확인합니다.',
    ],
    caption: '판정의 네 값',
    head: ['판정', '쓰는 때', '함께 적는 것'],
    rows: [
      ['통과', '기대한 의미를 알 수 있었고 과업을 끝냄', '환경표, 달랐던 점(있으면)'],
      [
        '실패',
        '과업을 끝내지 못했거나, 필요한 의미를 알 방법이 없었음',
        '실패한 단계, 직전에 한 조작, 그때 알 수 있던 것과 없던 것',
      ],
      [
        '판정 보류',
        '끝내긴 했지만 조작법을 몰라서인지 페이지 때문인지 가릴 수 없음',
        '가려 줄 다음 확인(다른 브라우저, 설정 기본값, 숙련자의 확인)',
      ],
      ['미실행', '해당 조합을 실행하지 않음', '이유. 예: “실습 준비 완료, 해당 조합 미실행”'],
    ],
    casesCaption: '예상 판정 사례 (예시이며 실측이 아님)',
    casesHead: ['상황', '판정', '이유'],
    cases: [
      [
        'T2에서 오류 문장의 낱말 순서가 다른 화면 낭독기와 다르게 들림. 오류 수와 목적지는 알 수 있었음',
        '통과',
        '과업에 필요한 의미를 알 수 있었음. 문장의 차이는 달랐던 점으로 적음',
      ],
      [
        'T3에서 후보를 가리켰는데 어느 후보인지 알 방법이 없어 확정하지 못함',
        '실패',
        '필요한 의미를 알 수 없어 과업을 끝내지 못함',
      ],
      [
        'T1에서 체크박스를 켜지 못함. 나중에 보니 탐색 명령이 아니라 글자가 입력되는 상태였음',
        '판정 보류',
        '조작 모드 때문일 수 있음. 모드를 확인한 뒤 다시 실행',
      ],
      ['Windows 기기가 없어 NVDA 조합을 켜지 못함', '미실행', '추측으로 결과를 채우지 않음'],
    ],
    calloutTitle: '증거를 만들지 않습니다',
    callout:
      '설치나 기기가 없으면 결과를 예상해 적지 않고 “실습 준비 완료, 해당 조합 미실행”으로 남깁니다. 다른 사람의 기기를 빌리거나 사용자와 함께 볼 때는, 동의 없이 음성이나 화면을 녹음 · 녹화하지 않습니다. 기록에는 과업에 필요한 내용만 적고 개인 정보를 넣지 않습니다.',
  },
  en: {
    intro:
      'The first time you turn on a screen reader, the screen keeps talking and familiar keys behave differently. So in any combination, check three things before the task. The actual keys and gestures for each combination are in the first section of the next three pages.',
    orderTitle: 'The order to check before a task',
    order: [
      'Start: how to turn it on, and how you know it is on.',
      'Stop and help: how to silence speech at once, and how to hear the current position again or open help when lost.',
      'Restore: how to turn it off, and how to put changed settings back. Write down the values before changing them.',
      'Do the task once with the keyboard alone and record it.',
      'Turn on the assistive technology and do the task. If you reach the stop condition, stop and record up to that step.',
      'Turn the assistive technology off and confirm changed settings are back.',
    ],
    caption: 'Four verdict values',
    head: ['Verdict', 'When to use it', 'What to write with it'],
    rows: [
      [
        'Pass',
        'The expected meaning could be known and the task was finished',
        'The environment table, and differences if any',
      ],
      [
        'Fail',
        'The task could not be finished, or there was no way to know a needed meaning',
        'The failing step, the operation just before it, what could and could not be known then',
      ],
      [
        'On hold',
        'It was finished, but you cannot tell whether trouble came from not knowing the operation or from the page',
        'The next check that would tell (another browser, default settings, a skilled user’s check)',
      ],
      [
        'Not run',
        'The combination was not run',
        'The reason, for example “Practice ready, this combination not run”',
      ],
    ],
    casesCaption: 'Expected verdict cases (examples, not measurements)',
    casesHead: ['Situation', 'Verdict', 'Reason'],
    cases: [
      [
        'In T2 the word order of the error sentence sounded different from another screen reader. The error count and destinations could be known',
        'Pass',
        'The meaning the task needs could be known. The wording difference goes under differences',
      ],
      [
        'In T3 a suggestion was reached but there was no way to know which one, so it was not committed',
        'Fail',
        'A needed meaning could not be known and the task was not finished',
      ],
      [
        'In T1 the checkbox could not be turned on. It later turned out letters were being typed instead of navigation commands',
        'On hold',
        'It may be the operating mode. Check the mode and run again',
      ],
      [
        'No Windows device, so the NVDA combination was not turned on',
        'Not run',
        'Results are not filled in by guessing',
      ],
    ],
    calloutTitle: 'Do not make up evidence',
    callout:
      'Without the installation or device, do not write an expected result; leave “Practice ready, this combination not run”. When borrowing someone’s device or looking together with a user, do not record their speech or screen without consent. Write only what the task needs in the record, with no personal information.',
  },
};

export const VerdictSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.verdict.id}>
      <DocH2 {...toc.verdict} />
      <p>{c.intro}</p>
      <p>
        <strong className="text-text-default">{c.orderTitle}</strong>
      </p>
      <Steps items={c.order} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <DocTable caption={c.casesCaption} head={c.casesHead} rows={c.cases} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
