import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const blank = {
  ko: `| 단계 | 내용 |
| --- | --- |
| 과업 문장 (목표만) | |
| 관찰 (본 것만) | |
| 참여자의 전략 | |
| 결과 (성공 / 도움 필요 / 중단) | |
| 관찰자 개입 | |
| 가능한 가설 1 | |
| 가능한 가설 2 | |
| 중립 후속 질문 | |
| 관찰할 수 있는 개선 조건 | |
| 다른 조건에서 재확인 | |`,
  en: `| Step | Content |
| --- | --- |
| Task sentence (goal only) | |
| Observation (only what was seen) | |
| Participant's strategy | |
| Outcome (success / needed help / stopped) | |
| Observer intervention | |
| Possible hypothesis 1 | |
| Possible hypothesis 2 | |
| Neutral follow-up question | |
| Observable improvement condition | |
| Recheck under another condition | |`,
};

const content = {
  ko: {
    intro:
      '세션에서 적는 것은 본 것입니다. 해석은 그 뒤에 따로 적습니다. 아래 관찰은 교육용으로 만든 가상의 관찰이고, 실제 참여자의 행동이나 말이 아닙니다.',
    observation: '가상 관찰: “행의 제목으로 돌아가 두 버튼을 비교했다.”',
    predict:
      '먼저 예상해 보세요. 참여자가 앞으로 돌아갔다는 것은 과업에 실패했거나 불만이 있다는 뜻일까요?',
    blankLabel: '빈 관찰 기록 (복사해서 쓰기)',
    caption: '관찰에서 개선 요구까지 (가상의 채운 예)',
    head: ['단계', '내용'],
    rows: [
      ['과업 문장 (목표만)', '선택한 한 회차의 알림만 끄고 그 결과를 확인해 주세요'],
      ['관찰 (본 것만)', '행의 제목으로 돌아가 두 버튼을 비교했다'],
      [
        '참여자의 전략',
        '버튼에서 행 제목으로 되돌아간 뒤 다시 버튼으로 이동함. 어떤 키를 썼는지는 참여자가 고른 대로 적음',
      ],
      [
        '결과 (성공 / 도움 필요 / 중단)',
        '(세션에서 본 대로 셋 중 하나를 적는다. 이 예에서는 정하지 않음)',
      ],
      ['관찰자 개입', '없음. 개입했다면 언제 무엇을 말했는지 적음'],
      ['가능한 가설 1', '버튼의 이름만으로는 어느 회차의 것인지 알 수 없어 행 제목에서 확인했다'],
      [
        '가능한 가설 2',
        '이름으로 알 수 있었지만, 평소에 누르기 전 행 전체를 다시 확인하는 습관이 있다',
      ],
      ['중립 후속 질문', '“방금 앞으로 돌아가셨는데, 그때 무엇을 확인하려고 하셨나요?”'],
      [
        '관찰할 수 있는 개선 조건',
        '참여자가 버튼에 이르렀을 때, 다른 곳으로 이동하지 않고 어느 회차의 버튼인지 말할 수 있다',
      ],
      [
        '다른 조건에서 재확인',
        '회차 이름이 버튼 이름에 든 버전에서, 다른 입력 방식을 쓰는 참여자와 다시 확인',
      ],
    ],
    answer:
      '그렇게 단정할 수 없습니다. 돌아간 이유는 적어도 두 가지가 가능합니다. 가설 1이 맞다면 이름을 고쳐야 하고, 가설 2가 맞다면 지금 화면은 그 참여자의 전략을 잘 받쳐 주고 있는 것입니다. 그래서 후속 질문으로 묻습니다.',
    neutral:
      '후속 질문은 답을 담지 않습니다. “버튼 이름이 헷갈리셨죠?”는 가설 1을 참여자의 입에 넣는 질문입니다. 중립 질문은 본 행동을 그대로 말하고 무엇을 하려 했는지만 묻습니다.',
    condition:
      '개선 조건은 다음 세션에서 눈으로 확인할 수 있는 문장으로 씁니다. “더 알기 쉽게 한다”는 확인할 수 없습니다. “버튼에서 다른 곳으로 이동하지 않고 회차를 말할 수 있다”는 확인할 수 있습니다. 이 조건은 21장의 수정안과 이어지지만, 수정안이 과업을 회복시켰는지는 다시 관찰해야 압니다.',
    change:
      '바꿔 볼 조건: 관찰이 “첫 번째 버튼을 누른 뒤 결과를 확인하지 않고 과업을 마쳤다고 말했다”였다면 가설 둘과 중립 후속 질문을 어떻게 쓸지 빈 표에 적어 보세요.',
  },
  en: {
    intro:
      'What you write in the session is what was seen. Interpretation is written separately afterwards. The observation below is a fictional one made for teaching, not a real participant’s behavior or words.',
    observation:
      'Fictional observation: “Went back to the row heading and compared the two buttons.”',
    predict:
      'Predict first. Does a participant going back mean they failed the task or are dissatisfied?',
    blankLabel: 'Blank observation record (copy and use)',
    caption: 'From observation to improvement requirement (fictional filled-in example)',
    head: ['Step', 'Content'],
    rows: [
      [
        'Task sentence (goal only)',
        'Turn off notifications for just one session you choose, and confirm the result',
      ],
      [
        'Observation (only what was seen)',
        'Went back to the row heading and compared the two buttons',
      ],
      [
        'Participant’s strategy',
        'Went back from the button to the row heading, then moved to the button again. Which keys were used is written as the participant chose',
      ],
      [
        'Outcome (success / needed help / stopped)',
        '(Write one of the three as seen in the session. Not set in this example)',
      ],
      ['Observer intervention', 'None. If there was any, write when and what was said'],
      [
        'Possible hypothesis 1',
        'The button name alone did not tell which session it belonged to, so it was confirmed at the row heading',
      ],
      [
        'Possible hypothesis 2',
        'The name did tell, but the participant habitually rechecks the whole row before pressing',
      ],
      [
        'Neutral follow-up question',
        '“You went back just now. What were you looking to confirm at that point?”',
      ],
      [
        'Observable improvement condition',
        'On reaching the button, the participant can say which session the button belongs to without moving elsewhere',
      ],
      [
        'Recheck under another condition',
        'Recheck on the version with the session in the button name, with a participant who uses a different input method',
      ],
    ],
    answer:
      'That cannot be concluded. There are at least two possible reasons for going back. If hypothesis 1 holds, the name must be fixed; if hypothesis 2 holds, the current screen is supporting that participant’s strategy well. So ask with a follow-up question.',
    neutral:
      'A follow-up question carries no answer. “The button names were confusing, weren’t they?” puts hypothesis 1 in the participant’s mouth. A neutral question states the behavior seen as it was and asks only what they were trying to do.',
    condition:
      'Write the improvement condition as a sentence that can be checked by eye in the next session. “Make it easier to understand” cannot be checked. “Can say the session without moving away from the button” can. This condition connects to the proposed fix of chapter 21, but whether the fix restored the task is known only by observing again.',
    change:
      'A condition to change: if the observation were “pressed the first button and said the task was done without confirming the result”, write in the blank table how you would write the two hypotheses and the neutral follow-up question.',
  },
};

export const ObserveSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.observe.id}>
      <DocH2 {...toc.observe} />
      <p>{c.intro}</p>
      <p>{c.observation}</p>
      <p>{c.predict}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.neutral}</p>
      <p>{c.condition}</p>
      <p>{c.change}</p>
    </section>
  );
};
