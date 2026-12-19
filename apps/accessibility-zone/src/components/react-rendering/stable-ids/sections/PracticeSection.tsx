import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { FieldIdsDemo } from '../demos/FieldIdsDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      'S17과 S18 편집기를 같은 컴포넌트로 그렸습니다. 관찰 값은 페이지가 예제 안의 실제 요소를 세어 보여 줍니다. 단계마다 먼저 예상한 뒤 견주어 보세요.',
    steps: [
      '“S18 좌석” 라벨 글자를 누릅니다. 초점이 S18의 입력에 가는지 봅니다.',
      'S17 좌석에 15를 적고 “순서 바꾸기”를 누릅니다. 15가 “S17 좌석” 라벨 아래에 그대로 있는지 확인합니다.',
      'S18 좌석을 비웁니다. 오류 글이 S18에만 나타나고 관찰 값의 “오류가 표시된 입력”이 S18 좌석인지 봅니다.',
      '“S17 편집기 하나 더”를 누릅니다. 겹치는 id와 없는 요소를 가리키는 참조가 0인지 확인합니다.',
      '“S17 좌석 편집기 지우기”를 누릅니다. S18의 오류가 S18에 그대로 남고, 초점이 다음 편집기의 입력으로 갔는지 봅니다.',
      'S18 좌석에 20을 적습니다. 오류 글이 사라지고 기본 안내는 남는지 확인합니다.',
    ],
    vary: '바꿔 볼 조건: 편집기를 모두 지운 뒤 다시 만들어 보거나, 영어로 바꿔 같은 절차를 반복해 보세요. 화면 낭독기가 라벨 · 안내 · 오류를 어떤 순서로 읽는지는 실제 보조기술로 따로 확인합니다.',
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '겹치는 id', '끊어진 참조', '오류가 표시된 입력'],
    rows: [
      ['1. 라벨 누르기', '0', '0', '없음'],
      ['2. 순서 바꾸기', '0', '0', '없음'],
      ['3. S18 비우기', '0', '0', 'S18 좌석'],
      ['4. S17 편집기 추가', '0', '0', 'S18 좌석'],
      ['5. S17 편집기 지우기', '0', '0', 'S18 좌석'],
      ['6. S18 고치기', '0', '0', '없음'],
    ],
  },
  en: {
    intro:
      'The S17 and S18 editors are drawn with the same component. The observed values are counted by the page from the real elements inside the example. Predict at each step, then compare.',
    steps: [
      'Press the text of the “S18 seats” label. See focus go to the S18 field.',
      'Type 15 into S17 seats and press “Swap order”. Check that 15 is still under the “S17 seats” label.',
      'Empty S18 seats. See the error text appear only on S18 and “Fields showing an error” read S18 seats.',
      'Press “One more S17 editor”. Check that duplicate ids and references to missing elements are 0.',
      'Press “Remove the S17 seats editor”. See the S18 error stay on S18 and focus go to the next editor’s field.',
      'Type 20 into S18 seats. Check that the error text is gone and the basic hint remains.',
    ],
    vary: 'Conditions to change: remove every editor and make one again, or switch to Korean and repeat the same steps. Check separately with real assistive technology in what order a screen reader reads the label, hint, and error.',
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Duplicate ids', 'Broken references', 'Fields showing an error'],
    rows: [
      ['1. Press the label', '0', '0', 'None'],
      ['2. Swap order', '0', '0', 'None'],
      ['3. Empty S18', '0', '0', 'S18 seats'],
      ['4. Add an S17 editor', '0', '0', 'S18 seats'],
      ['5. Remove the S17 editor', '0', '0', 'S18 seats'],
      ['6. Fix S18', '0', '0', 'None'],
    ],
  },
};

export const PracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.practice.id}>
      <DocH2 {...toc.practice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <FieldIdsDemo />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
