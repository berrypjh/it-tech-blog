import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { ReorderList } from '../../shared/ReorderList';
import { getToc } from '../toc';

const instructions = {
  ko: '“끌기” 손잡이로 B를 C 아래로 옮긴 뒤 “처음 순서로”를 누르고, 이번에는 “B 아래로” 버튼으로 같은 순서를 만들어 보세요. 가상의 행사입니다.',
  en: 'Move B below C with the “Drag” handle, press “Back to the first order”, and this time make the same order with the “Move B down” button. The event is fictional.',
};

const content = {
  ko: {
    intro:
      '가상의 행사 셋의 순서입니다. 두 길을 각각 처음 순서에서 시작해 견줍니다. 결과를 먼저 예상한 뒤 조작하고 관찰 값의 “목록의 DOM 순서”와 견주어 보세요.',
    steps: [
      'B의 “끌기” 손잡이를 누른 채 C 아래까지 끌고 가서 뗍니다. DOM 순서가 A, C, B인지, 바뀐 횟수가 1인지 봅니다.',
      '“처음 순서로”를 누릅니다.',
      '“B 아래로”를 한 번 누릅니다. 같은 A, C, B에 닿았는지, 알림 글이 “B, 3개 중 3번째”인지 확인합니다.',
      '“B 아래로”를 한 번 더 누릅니다. 끝이라 순서가 그대로인지, 초점이 버튼에 남아 있는지 봅니다.',
      '“처음 순서로”를 누르고, B를 끌다가 목록 밖에서 뗍니다. 순서가 그대로인지 확인합니다.',
      'B를 끄는 도중에 Escape를 누르고, 그 뒤에 손을 뗍니다. 순서가 한 번도 바뀌지 않았는지 봅니다.',
      'Tab으로 “B 아래로”에 가서 Enter를 누릅니다. 초점이 같은 버튼에 남아 이어서 조작할 수 있는지 확인합니다.',
    ],
    vary: '바꿔 볼 조건: 창을 320px까지 좁히거나 글자 크기를 키운 뒤 같은 절차를 반복해 보세요. 터치 화면에서 끌기와 스크롤이 서로 방해하지 않는지는 실제 기기에서 따로 확인합니다.',
  },
  en: {
    intro:
      'The order of three fictional events. Compare the two paths, each starting from the first order. Predict each result first, then operate and compare with “DOM order of the list” in the observed values.',
    steps: [
      'Press the “Drag” handle of B, drag below C, and release. See the DOM order A, C, B and a change count of 1.',
      'Press “Back to the first order”.',
      'Press “Move B down” once. Check that it reached the same A, C, B and that the notice reads “B, 3 of 3”.',
      'Press “Move B down” once more. See the order stay because it is at the end, with focus still on the button.',
      'Press “Back to the first order”, drag B, and release outside the list. Check that the order is unchanged.',
      'Press Escape while dragging B, and release afterward. See that the order never changed.',
      'Tab to “Move B down” and press Enter. Check that focus stays on the same button so you can continue.',
    ],
    vary: 'A condition to change: narrow the window to 320px or enlarge the text and repeat the same steps. Whether dragging and scrolling interfere on a touch screen is checked separately on a real device.',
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
      <ReorderList instructions={instructions} />
      <p>{c.vary}</p>
    </section>
  );
};
