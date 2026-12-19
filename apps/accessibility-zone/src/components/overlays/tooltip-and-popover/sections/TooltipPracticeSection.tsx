import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { TooltipDemo } from '../demos/TooltipDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '가상의 행사 화면에 있는 버튼 하나와 그 tooltip입니다. 결과를 먼저 예상한 뒤 조작하고 관찰 값과 견주어 보세요.',
    steps: [
      'Tab으로 “입장권 받기”에 가서 tooltip이 열리는지, 초점이 버튼에 그대로인지 봅니다.',
      'Escape를 눌러 닫고, 초점이 여전히 버튼에 있는지 확인합니다.',
      'Tab으로 다음 칸에 갔다가 Shift+Tab으로 돌아와 다시 열리는지 봅니다.',
      '마우스를 버튼에 올리고 tooltip 위까지 옮겨도 사라지지 않는지 확인합니다.',
      '올린 채로 Escape를 누른 뒤, 포인터를 조금 움직여도 곧바로 다시 열리지 않는지 봅니다.',
      '관찰 값에서 설명으로 이은 글이 닫혀 있을 때도 그대로인지 읽습니다.',
    ],
  },
  en: {
    intro:
      'One button on a fictional event screen and its tooltip. Predict each result first, then operate and compare with the observed values.',
    steps: [
      'Tab to “Get entry pass” and see the tooltip open with focus staying on the button.',
      'Press Escape to close it and check that focus is still on the button.',
      'Tab to the next field, come back with Shift+Tab, and see it open again.',
      'Hover the button with a mouse and move onto the tooltip to check that it does not disappear.',
      'Press Escape while hovering, then move the pointer slightly and see that it does not reopen right away.',
      'In the observed values, read that the text connected as the description stays while closed.',
    ],
  },
};

export const TooltipPracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.tooltipPractice.id}>
      <DocH2 {...toc.tooltipPractice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <TooltipDemo />
    </section>
  );
};
