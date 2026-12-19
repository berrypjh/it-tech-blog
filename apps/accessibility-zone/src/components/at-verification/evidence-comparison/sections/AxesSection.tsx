import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 같은 과업을 두 조건에서 한 기록을 견주어, 다음 사람이 다시 검사할 수 있는 보고서를 남기는 것입니다. 조건은 조합일 수도 있고, 같은 조합의 다른 설정일 수도 있습니다.',
    predict:
      '먼저 예상해 보세요. 한 조합은 “B 아래로, 버튼”처럼, 다른 조합은 “버튼, B 아래로”처럼 전한다면 결함으로 등록해야 할까요? (두 문장은 설명을 위한 가상의 예이며 실제 발화가 아닙니다.)',
    answer:
      '문장만으로는 등록하지 않습니다. 이름 · 역할 · 방향이 모두 전해졌는지, 그리고 과업이 끝났는지를 먼저 봅니다. 그래서 한 칸에 “다름”이라고 적지 않고 세 축으로 나눕니다.',
    caption: '기록의 세 축',
    head: ['축', '묻는 것', '값'],
    rows: [
      [
        '실행 근거',
        '이 기록은 어디서 왔는가',
        '직접 관찰 / 제보 (재현 미확인) / 교육 사례 / 미실행',
      ],
      ['과업 결과', '사용자가 과업을 끝냈는가', '독립 완료 / 우회 · 지원 필요 / 실패 / 판정 보류'],
      [
        '차이',
        '두 조건은 무엇이 달랐는가',
        '표현만 다름 / 필수 정보 누락 · 오류 / 조작 문제 / 차이 없음 / 불명',
      ],
    ],
    after:
      '세 축은 서로 독립입니다. 표현만 달라도 과업이 실패할 수 있고, 과업이 끝났어도 도움을 받았다면 “독립 완료”가 아닙니다. 부분 성공은 “우회 · 지원 필요”로 적고 무엇이 필요했는지 씁니다. 점수나 합격 여부는 이 기록이 내지 않습니다.',
    beforeCaption: '견주기 전에 맞추는 것',
    beforeHead: ['맞추는 것', '이유'],
    before: [
      [
        '출발 상태 (페이지, 값, 초점의 시작 지점)',
        '시작이 다르면 결과의 차이가 조건 때문인지 알 수 없습니다. 달랐다면 다시 맞춥니다',
      ],
      ['성공 기준', '실행한 뒤에 기준을 정하면 무엇이든 맞출 수 있습니다'],
      ['버전과 설정', '같은 제품도 버전과 상세 수준 설정에 따라 전하는 내용이 달라질 수 있습니다'],
      [
        '바뀐 변수의 수',
        '브라우저와 보조기술을 함께 바꿨다면, 차이를 어느 한 제품의 탓으로 적지 않습니다',
      ],
    ],
    calloutTitle: '원인은 가설로 적습니다',
    callout:
      '“이벤트가 두 번 붙었다”, “그 제품의 버그다” 같은 말은 관찰이 아니라 가설입니다. 관찰 칸에는 본 것(몇 번 눌렀고 값이 어떻게 바뀌었는지)을 적고, 원인은 가설 칸에 따로 적습니다.',
  },
  en: {
    intro:
      'The task is to compare records of the same task under two conditions and leave a report the next person can retest from. A condition can be a combination, or a different setting of the same combination.',
    predict:
      'Predict first. If one combination conveys “Move B down, button” and another “button, Move B down”, should it be filed as a defect? (Both sentences are fictional examples for explanation, not real speech.)',
    answer:
      'Not on the sentence alone. First look at whether the name, role, and direction all came through and whether the task finished. That is why you do not write “different” in one cell but split it into three axes.',
    caption: 'Three axes of a record',
    head: ['Axis', 'What it asks', 'Values'],
    rows: [
      [
        'Basis',
        'Where does this record come from',
        'Direct observation / report (not reproduced) / teaching case / not run',
      ],
      [
        'Task outcome',
        'Did the user finish the task',
        'Completed independently / workaround or help needed / failed / verdict held',
      ],
      [
        'Difference',
        'What differed between the two conditions',
        'Wording only / required information missing or wrong / operation problem / no difference / unknown',
      ],
    ],
    after:
      'The three axes are independent. A task can fail with only the wording differing, and a finished task is not “completed independently” if help was given. Write partial success as “workaround or help needed” and say what was needed. This record gives no score and no pass or fail.',
    beforeCaption: 'What to match before comparing',
    beforeHead: ['What to match', 'Why'],
    before: [
      [
        'Starting state (page, values, where focus starts)',
        'With different starts you cannot tell whether a difference comes from the condition. If they differed, match them again',
      ],
      ['Success criteria', 'If you set the criteria after running, anything can be made to fit'],
      [
        'Versions and settings',
        'The same product can convey different content by version and verbosity settings',
      ],
      [
        'Number of variables changed',
        'If you changed the browser and the assistive technology together, do not blame the difference on one product',
      ],
    ],
    calloutTitle: 'Write a cause as a hypothesis',
    callout:
      'Statements such as “the event is attached twice” or “it is that product’s bug” are hypotheses, not observations. In the observation cell write what you saw (how many times you pressed and how the value changed), and write the cause separately in the hypothesis cell.',
  },
};

export const AxesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.axes.id}>
      <DocH2 {...toc.axes} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <DocTable caption={c.beforeCaption} head={c.beforeHead} rows={c.before} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
