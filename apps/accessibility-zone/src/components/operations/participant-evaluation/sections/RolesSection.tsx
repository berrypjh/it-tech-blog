import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: [
      '시작 상태: 가상 사례 EVT-17은 “S17만 음소거하려는데 어떤 버튼인지 구별하기 어렵다”는 제보입니다. 21장의 감사는 이름이 없는 버튼을 고치는 수정안까지 냈지만, 한 가지 질문이 남았습니다. 사용자는 회차를 어떤 단서로 구별하는가입니다. 감사 보고서의 미확인 항목은 ',
      '에 있습니다. 이 질문은 코드나 기준만으로 답할 수 없습니다.',
    ],
    predict:
      '먼저 예상해 보세요. 기준별 평가에서 모두 충족이라면 사용자 참여 평가는 건너뛰어도 될까요?',
    caption: '세 가지 평가가 답하는 질문',
    head: ['평가', '답하는 질문', '답하지 못하는 질문'],
    rows: [
      [
        '사용자 참여 평가',
        '사람이 자기 방식으로 과업을 끝낼 수 있는가. 어디서 막히고 어떻게 돌아가는가',
        '기준의 항목별 충족 여부. 참여하지 않은 사람의 결과',
      ],
      ['기준별 평가', '정한 문서의 항목을 충족하는가', '충족한 화면에서 실제로 과업이 되는가'],
      [
        '지원 조합 검증',
        '정한 브라우저 · 보조기술 조합에서 기대한 대로 동작하는가',
        '그 조합을 쓰는 사람이 실제로 쓰는 전략',
      ],
    ],
    answer:
      '건너뛸 수 없습니다. 기준을 충족해도 과업이 어려울 수 있고, 반대로 사용자가 과업을 끝냈다고 기준을 충족한 것도 아닙니다. 세 평가는 서로 다른 질문에 답합니다.',
    oneTitle: '한 사람은 한 사람입니다',
    one: '참여자 한 명의 결과는 그 사람의 경험, 기기, 보조기술 설정, 그날의 조건에서 나온 결과입니다. 같은 보조기술을 쓰는 다른 사람은 다른 전략을 씁니다. W3C WAI의 안내도 소수 참여자의 결과를 일반화할 수 없다고 적고 있습니다. 보고에는 “참여자 3명 중 2명이 행 제목으로 돌아갔다”처럼 본 것을 수와 함께 적고, “화면 낭독기 사용자는”으로 시작하는 문장을 쓰지 않습니다.',
    question:
      '미해결 질문은 연구 질문으로 바꿉니다. “회차를 어떤 단서로 구별하는가”는 이렇게 됩니다. 참여자가 여러 회차 가운데 하나의 알림만 끌 때, 대상 회차를 무엇으로 확인하고, 결과를 무엇으로 확인하는가. 이 질문에는 정답이 정해져 있지 않습니다.',
    taskCaption: '과업 문장 두 가지',
    taskHead: ['과업 문장', '무엇을 알려 주는가', '무엇을 볼 수 없게 되는가'],
    tasks: [
      [
        '“탭으로 S17 버튼을 찾아보세요.”',
        '입력 방식(탭), 찾을 대상(버튼), 회차 이름을 모두 알려 줌',
        '참여자가 스스로 고르는 이동 방식과 단서. 연구 질문 자체',
      ],
      [
        '“선택한 한 회차의 알림만 끄고 그 결과를 확인해 주세요.”',
        '목표만 알려 줌',
        '없음. 다만 회차를 고르는 과정까지 관찰해야 함',
      ],
    ],
    taskAfter:
      '첫 문장은 유도문입니다. 평가자가 생각한 경로를 따라가게 하므로, 참여자가 원래 어떻게 하는지를 볼 수 없습니다. 둘째 문장은 목표만 줍니다. 특정 키를 누르라고 하거나 소리 내어 말하라고 강제하지 않습니다.',
  },
  en: {
    intro: [
      'Starting state: the fictional case EVT-17 is the report “I want to mute only S17, but it is hard to tell which button is which”. The audit of chapter 21 got as far as a proposed fix for the nameless buttons, but one question remained: by what cue do users tell sessions apart? The unknown items of the audit report are in ',
      '. This question cannot be answered from code or criteria alone.',
    ],
    predict:
      'Predict first. If everything is met in the criteria evaluation, may the evaluation with users be skipped?',
    caption: 'The questions three kinds of evaluation answer',
    head: ['Evaluation', 'Question it answers', 'Question it cannot answer'],
    rows: [
      [
        'Evaluation with users',
        'Can a person finish the task in their own way? Where do they get stuck and how do they get around it?',
        'Whether each item of a criterion is met. Results for people who did not take part',
      ],
      [
        'Criteria evaluation',
        'Are the items of the chosen document met?',
        'Whether the task actually works on a screen that meets them',
      ],
      [
        'Supported combination testing',
        'Does it behave as expected in the chosen browser and assistive technology combinations?',
        'The strategy that people using that combination actually use',
      ],
    ],
    answer:
      'It may not. A task can be hard even when criteria are met, and conversely a user finishing the task does not mean criteria are met. The three evaluations answer different questions.',
    oneTitle: 'One person is one person',
    one: 'One participant’s result comes from that person’s experience, device, assistive technology settings, and the conditions of that day. Another person using the same assistive technology uses a different strategy. The W3C WAI guidance also says results from a few participants cannot be generalized. In the report write what was seen with counts, such as “2 of 3 participants went back to the row heading”, and do not write sentences that begin “screen reader users …”.',
    question:
      'Turn the open question into a research question. “By what cue do users tell sessions apart” becomes: when a participant turns off notifications for one of several sessions, what do they use to confirm the target session, and what do they use to confirm the result? This question has no fixed right answer.',
    taskCaption: 'Two task sentences',
    taskHead: ['Task sentence', 'What it gives away', 'What can no longer be seen'],
    tasks: [
      [
        '“Use Tab to find the S17 button.”',
        'The input method (Tab), the thing to find (a button), and the session name',
        'The way of moving and the cue the participant would choose themselves. The research question itself',
      ],
      [
        '“Turn off notifications for just one session you choose, and confirm the result.”',
        'Only the goal',
        'Nothing. But the process of choosing the session must be observed too',
      ],
    ],
    taskAfter:
      'The first sentence is a leading prompt. It makes the participant follow the path the evaluator had in mind, so how they would normally do it cannot be seen. The second gives only the goal. Do not tell them to press a particular key or force them to speak aloud.',
  },
};

export const RolesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.roles.id}>
      <DocH2 {...toc.roles} />
      <p>
        {c.intro[0]}
        <PageLink locale={locale} id="retest-and-platform-reports" hash="final-task" />
        {c.intro[1]}
      </p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <Callout variant="pitfall" title={c.oneTitle}>
        {c.one}
      </Callout>
      <p>{c.question}</p>
      <DocTable caption={c.taskCaption} head={c.taskHead} rows={c.tasks} />
      <p>{c.taskAfter}</p>
    </section>
  );
};
