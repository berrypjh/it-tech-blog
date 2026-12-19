import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { NativeDialogDemo } from '../demos/NativeDialogDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '대화상자 두 개를 각각 show()와 showModal()로 엽니다. 열린 창 안에 그 순간의 DOM 값이 적혀 있습니다. 결과를 먼저 예상한 뒤 조작하세요.',
    steps: [
      '“show()로 메모 창 열기”를 누르고, 창 안의 open과 :modal 값을 읽습니다.',
      '창을 연 채로 “배경 버튼”을 눌러 횟수가 올라가는지 봅니다.',
      'Tab을 여러 번 눌러 초점이 창 밖으로 나가는지 확인하고 창을 닫습니다.',
      '“showModal()로 확인 창 열기”를 누르고, 같은 값을 다시 읽습니다.',
      'Tab을 여러 번 눌러 초점이 창 안에 머무는지 보고, 배경 버튼을 눌러 봅니다.',
      'Escape로 닫고, 초점이 연 버튼으로 돌아왔는지와 배경 버튼 횟수를 확인합니다.',
    ],
  },
  en: {
    intro:
      'Two dialogs are opened with show() and showModal() respectively. The open window shows the DOM values at that moment. Predict each result first, then operate.',
    steps: [
      'Press “Open the note window with show()” and read open and :modal inside it.',
      'With it open, press “Background button” and see whether the count goes up.',
      'Press Tab several times to check whether focus leaves the window, then close it.',
      'Press “Open the confirm window with showModal()” and read the same values again.',
      'Press Tab several times to see focus stay inside, and try pressing the background button.',
      'Close with Escape, then check that focus is back on the opening button and read the count.',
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
      <NativeDialogDemo />
    </section>
  );
};
