import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { NarrowFormDemo } from '../demos/NarrowFormDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '폭이 좁은 실제 폼입니다. 입력, 짧은 오류 수정, 완료까지 가는 동안 화면의 상태를 바꿔 봅니다. 결과를 먼저 예상한 뒤 조작하고 관찰 값과 견주어 보세요. 관찰 값은 이 브라우저가 알려 준 숫자이고, 가상 키보드가 떠 있는지를 알려 주지는 않습니다.',
    steps: [
      '이름을 적고 참석 인원은 비운 채 “신청 보내기”를 누릅니다. 오류 글이 보이고 초점이 참석 인원 칸으로 갔는지 봅니다.',
      '창의 가로세로를 바꾸거나 기기를 돌립니다. 이름과 오류 글이 그대로이고 초점이 옮겨지지 않았는지 확인합니다.',
      '브라우저 확대를 200%로 올립니다. 폼이 한 줄로 이어지고 “신청 보내기”까지 스크롤로 닿을 수 있는지 봅니다.',
      '참석 인원에 12를 적고 보냅니다. 오류 글이 범위를 알려 주는 글로 바뀌었는지 확인합니다.',
      '3으로 고쳐 보냅니다. 오류가 사라지고 접수 글이 한 번 나타나는지 봅니다.',
      '같은 값으로 다시 보냅니다. 접수 글이 그대로이고 다른 일이 일어나지 않는지 확인합니다.',
    ],
    states:
      '이 폼에는 기다리는 상태가 없습니다. 서버로 보내지 않고 그 자리에서 판정하기 때문입니다. 요청이 늦거나 실패하는 경우의 설계는 11.4에서 다뤘습니다.',
  },
  en: {
    intro:
      'A real form with a narrow width. Change the state of the screen while going through entry, a short error correction, and completion. Predict each result first, then operate and compare with the observed values. The observed values are numbers this browser reported, and they do not tell whether a virtual keyboard is showing.',
    steps: [
      'Write a name, leave the party size empty, and press “Send request”. See the error text and focus moving to the party size field.',
      'Swap the window’s width and height, or rotate the device. Check that the name and the error text stay and focus was not moved.',
      'Raise browser zoom to 200%. See the form stay in one column with “Send request” reachable by scrolling.',
      'Write 12 as the party size and send. Check that the error text changed to the one telling the range.',
      'Correct it to 3 and send. See the error go away and the received text appear once.',
      'Send again with the same values. Check that the received text stays and nothing else happens.',
    ],
    states:
      'This form has no waiting state, because it judges on the spot without sending to a server. Designing for late or failed requests was covered in 11.4.',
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
      <NarrowFormDemo />
      <p>{c.states}</p>
    </section>
  );
};
