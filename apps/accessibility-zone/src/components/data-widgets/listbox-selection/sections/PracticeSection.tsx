import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { VenueMultiSelectDemo } from '../demos/VenueMultiSelectDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '행사장 일곱 곳에서 여러 곳을 고르는 목록입니다. 조작할 때마다 관찰 값에서 초점이 있는 항목과 선택한 항목이 따로 움직이는지 확인합니다.',
    steps: [
      '거르기 입력 칸에서 Tab을 눌러 목록에 들어갑니다. 고른 것이 없으므로 첫 항목에 초점이 갑니다.',
      '아래 화살표를 두 번 누릅니다. 초점만 옮겨지고 aria-selected="true"인 항목은 여전히 없습니다.',
      'Space를 눌러 고르고, End로 끝에 가서 Space를 한 번 더 누릅니다. 두 곳이 선택됩니다.',
      '끝에서 아래 화살표를 눌러 처음으로 돌아가지 않는 것을 확인합니다.',
      'Tab으로 나갔다가 Shift+Tab으로 돌아옵니다. 첫 선택 항목에서 다시 시작합니다.',
      '거르기 칸에 글자를 넣어 선택한 항목이 가려지게 한 뒤, 선택한 행사장 글과 관찰 값을 읽습니다.',
      '거르기를 지우고 “선택한 행사장 삭제”를 누른 다음, “처음 상태로”로 되돌립니다.',
    ],
    after:
      '항목을 누르거나 터치해도 그 항목 하나만 켜지고 꺼집니다. 수정키를 누른 채 눌러야 여럿을 고를 수 있는 방식은 터치 화면에서 쓸 수 없으므로 피합니다.',
  },
  en: {
    intro:
      'A list for choosing several of seven venues. On each action, check in the observed values that the focused option and the selected options move separately.',
    steps: [
      'Press Tab in the filter field to enter the list. Nothing is chosen, so focus goes to the first option.',
      'Press Down Arrow twice. Only focus moves, and there is still no option with aria-selected="true".',
      'Press Space to choose, go to the end with End, and press Space once more. Two venues are selected.',
      'Press Down Arrow at the end and confirm it does not wrap to the start.',
      'Tab out and come back with Shift+Tab. It starts again at the first selected option.',
      'Type in the filter field so that a selected option is hidden, then read the selected-venues text and the observed values.',
      'Clear the filter, press “Delete selected venues”, then restore with “Reset”.',
    ],
    after:
      'Pressing or tapping an option also toggles only that option. Avoid schemes where several can be chosen only by holding a modifier key, because they cannot be used on a touch screen.',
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
      <VenueMultiSelectDemo />
      <p>{c.after}</p>
    </section>
  );
};
