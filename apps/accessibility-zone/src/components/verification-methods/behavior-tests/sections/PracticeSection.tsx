import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { MuteToggleDemo } from '../../shared/MuteToggleDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '아래 버튼은 검사가 여는 것과 같은 실제 버튼입니다. 기대 경로를 먼저 읽고, 단계마다 값을 직접 확인하세요. 이 페이지는 맞았는지 채점하지 않습니다. 기대표와 견주는 것은 여러분의 몫입니다.',
    steps: [
      '“처음 상태로”를 눌러 출발 상태를 맞춥니다.',
      'Tab으로 “S17 알림 음소거”로 갑니다. (macOS Safari에서는 Option+Tab)',
      'Enter를 누릅니다. 그다음 Space를 누릅니다.',
      'Tab으로 떠났다가 Shift+Tab으로 돌아옵니다.',
      '마우스나 터치로 버튼을 누릅니다.',
    ],
    instructions:
      '위 순서대로 조작하며 단계마다 aria-pressed, 상태 문구, 전환 횟수, 초점 위치를 기대표와 견주세요.',
    solution: [
      'Enter 뒤에는 true · 음소거 적용 · 1회, Space 뒤에는 false · 음소거 해제 · 2회, 클릭 뒤에는 true · 음소거 적용 · 3회입니다. 키를 누른 뒤 초점은 버튼에 남습니다.',
      '한 번 눌렀는데 횟수가 2씩 늘거나, 키를 누른 뒤 초점이 다른 곳으로 가면 결함입니다. 본 것을 단계와 함께 적습니다.',
      '표의 값 가운데 aria-pressed · 상태 문구 · 초점은 DOM에서 읽은 것이고, 전환 횟수는 컴포넌트 안의 카운터입니다. 출처가 다르므로 기록에도 나눠 적습니다.',
      '바꿔 볼 조건: “처음 상태로”를 누른 뒤 같은 경로를 한 번 더 반복하고, 글자 크기 설정을 키우거나 화면 폭을 320px로 줄여 다시 해 보세요.',
    ],
    after:
      '이 경로가 모두 맞아도 화면 낭독기가 눌림 상태를 전하는지는 알 수 없습니다. 그것은 18장의 방법으로 실제 보조기술에서 확인하고, 실행하지 않았다면 미실행으로 남깁니다.',
  },
  en: {
    intro:
      'The button below is the same real button the check opens. Read the expected path first, then confirm the values yourself at each step. This page does not grade whether you were right. Comparing against the table is up to you.',
    steps: [
      'Press “Reset” to match the starting state.',
      'Go to “Mute S17 notifications” with Tab. (Option+Tab in Safari on macOS)',
      'Press Enter. Then press Space.',
      'Leave with Tab and come back with Shift+Tab.',
      'Press the button with a mouse or touch.',
    ],
    instructions:
      'Operate in the order above and compare aria-pressed, the state text, the toggle count, and where focus is with the table at each step.',
    solution: [
      'After Enter: true, muted, 1. After Space: false, not muted, 2. After the click: true, muted, 3. Focus stays on the button after a key press.',
      'If one press raises the count by 2, or focus goes elsewhere after a key press, that is a defect. Write what you saw together with the step.',
      'Among the values, aria-pressed, the state text, and focus are read from the DOM, and the toggle count is a counter inside the component. The sources differ, so write them apart in the record too.',
      'Conditions to change: press “Reset” and repeat the same path once more, then raise the text size setting or narrow the screen to 320px and try again.',
    ],
    after:
      'Even if this whole path matches, you cannot tell whether a screen reader conveys the pressed state. Confirm that with real assistive technology using the methods of chapter 18, and if it was not run, leave it as not run.',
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
      <MuteToggleDemo instructions={c.instructions} withCount>
        {c.solution.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </MuteToggleDemo>
      <p>{c.after}</p>
    </section>
  );
};
