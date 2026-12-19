import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { FavoriteDemo } from '../demos/FavoriteDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '가상의 행사 한 회차의 즐겨찾기 버튼입니다. 결과를 먼저 예상한 뒤 조작하고 관찰 값과 견주어 보세요. 버튼의 실제 영역은 이 페이지가 지금 화면에서 잰 값이고, 다른 글자 크기에서는 달라집니다.',
    steps: [
      '버튼을 마우스나 손가락으로 누른 채 유지합니다. 누름 횟수만 늘고 즐겨찾기 상태가 그대로인지 봅니다.',
      '누른 채 버튼 밖으로 끌고 가서 뗍니다. 실행 횟수가 늘지 않았는지 확인합니다.',
      '제자리에서 눌렀다 뗍니다. 실행 횟수가 1 늘고 상태가 한 번만 바뀌었는지 봅니다.',
      '“되돌리기”를 눌러 직전 상태로 돌아가는지, 한 번 더 눌러도 더는 바뀌지 않는지 확인합니다.',
      '버튼을 빠르게 두 번 누릅니다. 실행이 두 번이고 상태가 원래대로인지 봅니다.',
      'Tab으로 버튼에 가서 Enter나 Space를 누릅니다. 누름 횟수는 그대로이고 실행만 늘어나는지 확인합니다.',
    ],
    vary: '바꿔 볼 조건: 설정에서 글자 크기를 바꾼 뒤 페이지를 다시 열어 버튼의 실제 영역이 어떻게 달라지는지 적어 보세요. 터치 화면에서의 결과는 실제 기기에서 따로 확인합니다.',
  },
  en: {
    intro:
      'The favorite button for one session of a fictional event. Predict each result first, then operate and compare with the observed values. The button’s actual area is what this page measured on the current screen, and it differs at other text sizes.',
    steps: [
      'Press and hold the button with a mouse or finger. See only the press count rise while the favorite state stays.',
      'While holding, drag out of the button and release. Check that the activation count did not rise.',
      'Press and release in place. See the activation count rise by 1 and the state change only once.',
      'Press “Undo” to see the previous state return, and press once more to check that nothing changes further.',
      'Press the button twice quickly. See two activations and the state back where it was.',
      'Tab to the button and press Enter or Space. Check that the press count stays and only activations rise.',
    ],
    vary: 'A condition to change: change the text size in settings, reopen the page, and note how the button’s actual area differs. Check the result on a touch screen separately on a real device.',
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
      <FavoriteDemo />
      <p>{c.vary}</p>
    </section>
  );
};
