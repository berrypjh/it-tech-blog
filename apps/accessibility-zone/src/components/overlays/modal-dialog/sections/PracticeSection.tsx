import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { ModalFocusDemo } from '../demos/ModalFocusDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '가상의 행사 신청 한 건에 대한 모달 셋입니다. 열릴 때 초점을 받은 요소가 창 안에 적혀 있습니다. 결과를 먼저 예상한 뒤 조작하세요.',
    steps: [
      '“이름 수정”을 열고 초점이 입력 칸에 있는지 봅니다. 이름을 바꾸고 Escape로 닫아 값이 그대로인지 확인합니다.',
      '다시 열어 이름을 바꾸고 “저장”을 누릅니다. 결과가 한 번만 반영되고 초점이 연 버튼으로 돌아왔는지 봅니다.',
      '“참가 약관”을 열고 초점이 제목에 있는지 확인한 뒤, Tab과 Shift+Tab으로 창 안만 도는지 봅니다.',
      '“신청 삭제”를 열고 초점이 취소에 있는지 확인한 뒤 Enter를 누릅니다.',
      '세 창을 각각 닫기 버튼 · 취소 · Escape · 확인으로 닫아 보고, 배경 버튼 횟수가 그대로인지 봅니다.',
    ],
  },
  en: {
    intro:
      'Three modals about one fictional event application. The element that received focus on opening is written inside each window. Predict each result first, then operate.',
    steps: [
      'Open “Edit name” and see focus in the field. Change the name and close with Escape to check the value is unchanged.',
      'Open it again, change the name, and press “Save”. See the result applied once and focus back on the opening button.',
      'Open “Terms of participation”, check that focus is on the title, then use Tab and Shift+Tab to see it stay inside.',
      'Open “Delete application”, check that focus is on cancel, then press Enter.',
      'Close each window with the close button, cancel, Escape, and confirm, and see the background count unchanged.',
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
      <ModalFocusDemo />
    </section>
  );
};
