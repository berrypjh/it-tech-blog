import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { PopoverHelpDemo } from '../demos/PopoverHelpDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '링크가 든 도움말을 버튼으로 엽니다. 결과를 먼저 예상한 뒤 조작하고 관찰 값과 견주어 보세요.',
    steps: [
      '“입장 조건 자세히”를 Enter로 열고, 초점이 버튼에 그대로인지 봅니다.',
      'Tab을 눌러 도움말 안의 링크와 닫기 버튼에 차례로 닿는지 확인합니다.',
      'Escape를 눌러 닫고, 초점이 연 버튼으로 돌아왔는지 봅니다.',
      '다시 연 뒤 바깥의 “다음 메모” 칸을 누릅니다. 도움말이 닫히고 초점이 메모 칸에 있는지 확인합니다.',
      '도움말이 열린 동안에도 페이지를 스크롤하고 다른 링크를 누를 수 있는지 봅니다.',
    ],
  },
  en: {
    intro:
      'Help with a link inside is opened by a button. Predict each result first, then operate and compare with the observed values.',
    steps: [
      'Open “Entry conditions in detail” with Enter and see focus stay on the button.',
      'Press Tab to check that you reach the link and the close button inside, in turn.',
      'Press Escape to close it and see focus back on the opening button.',
      'Open it again and press the “Next note” field outside. Check that the help closes and focus is in the note field.',
      'See that the page can still be scrolled and other links pressed while the help is open.',
    ],
  },
};

export const PopoverPracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.popoverPractice.id}>
      <DocH2 {...toc.popoverPractice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <PopoverHelpDemo />
    </section>
  );
};
