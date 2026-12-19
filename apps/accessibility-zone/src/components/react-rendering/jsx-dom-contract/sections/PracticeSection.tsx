import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { ButtonContractDemo } from '../demos/ButtonContractDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '세 버튼은 모두 같은 재사용 컴포넌트로 그렸습니다. 단계마다 결과를 먼저 예상하고, 관찰 값의 횟수와 견주어 보세요.',
    steps: [
      '“좌석 1 늘리기”를 클릭합니다. 좌석이 13이 되고 저장 횟수는 0 그대로인지 봅니다.',
      'Tab으로 “좌석 1 늘리기”에 가서 Enter를 한 번, Space를 한 번 누릅니다. 누를 때마다 실행 횟수가 1씩만 느는지 확인합니다.',
      '“S17 저장”을 누릅니다. 저장 횟수가 1이 되고 완료 글이 한 번 나오는지 봅니다.',
      '좌석을 지우고 입력 칸에서 Enter를 누릅니다. 저장 횟수가 그대로이고, 오류가 입력 칸에 연결되며 초점이 그 칸에 있는지 확인합니다.',
      '좌석을 다시 적고 “마감 처리”를 켭니다. 입력 칸에서 Enter를 눌러도 저장 횟수가 늘지 않는지 봅니다.',
      '“마감 처리”를 끄고 저장합니다. 오류 글이 사라지고 기본 안내는 남아 있는지 확인합니다.',
    ],
    vary: '바꿔 볼 조건: 글자 크기를 키우거나 창을 320px로 좁힌 뒤 같은 절차를 반복해 보세요. 화면 낭독기가 버튼 이름과 설명을 어떻게 읽는지는 이 페이지가 보여 주지 않으므로 실제 보조기술로 따로 확인합니다.',
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '실행 횟수', '저장 횟수', '초점'],
    rows: [
      ['1. 늘리기 클릭', '1', '0', '누른 방식에 따라 버튼 또는 그대로'],
      ['2. Enter와 Space', '3', '0', '“좌석 1 늘리기”'],
      ['3. 저장', '3', '1', '“S17 저장”'],
      ['4. 빈 값에서 Enter', '3', '1', '“S17 좌석” 입력 칸'],
      ['5. 마감 뒤 Enter', '3', '1', '“S17 좌석” 입력 칸'],
      ['6. 마감을 끄고 저장', '3', '2', '“S17 저장”'],
    ],
  },
  en: {
    intro:
      'All three buttons are drawn with the same reusable component. Predict the result at each step, then compare with the counts in the observed values.',
    steps: [
      'Click “Add 1 seat”. See the seats become 13 while the save count stays 0.',
      'Tab to “Add 1 seat” and press Enter once and Space once. Check that the run count grows by exactly 1 per press.',
      'Press “Save S17”. See the save count become 1 and the completion text appear once.',
      'Clear the seats and press Enter in the field. Check that the save count is unchanged, the error is connected to the field, and focus is in the field.',
      'Write the seats again and turn on “Mark as closed”. See that pressing Enter in the field does not raise the save count.',
      'Turn off “Mark as closed” and save. Check that the error text is gone and the basic hint remains.',
    ],
    vary: 'Conditions to change: enlarge the text or narrow the window to 320px and repeat the same steps. This page does not show how a screen reader reads the button name and description, so check that separately with real assistive technology.',
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Run count', 'Save count', 'Focus'],
    rows: [
      ['1. Click add', '1', '0', 'The button or unchanged, depending on how you pressed'],
      ['2. Enter and Space', '3', '0', '“Add 1 seat”'],
      ['3. Save', '3', '1', '“Save S17”'],
      ['4. Enter with an empty value', '3', '1', 'The “S17 seats” field'],
      ['5. Enter after closing', '3', '1', 'The “S17 seats” field'],
      ['6. Reopen and save', '3', '2', '“Save S17”'],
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
      <ButtonContractDemo />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
