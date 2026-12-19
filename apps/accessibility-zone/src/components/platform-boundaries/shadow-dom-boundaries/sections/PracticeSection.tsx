import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { ShadowNoticeDemo } from '../demos/ShadowNoticeDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '아래에는 같은 문서의 체크박스와, 브라우저에서 등록한 실제 사용자 정의 요소의 open shadow root 안 체크박스가 있습니다. HTML 표준에서 activeElement는 문서와 shadow root가 각자 가지며, 문서 쪽은 초점이 shadow 트리 안에 있으면 host를 돌려줍니다. 단계마다 두 값을 먼저 예상한 뒤 관찰 값과 견주어 보세요.',
    steps: [
      '관찰 값의 host.shadowRoot가 “open root 있음”인지 봅니다.',
      'Tab으로 일반 문서 트리의 “S17 알림 받기”에 갑니다. 두 activeElement를 확인합니다.',
      'Tab을 한 번 더 눌러 Shadow 트리의 “S17 알림 받기”에 갑니다. 바깥 값이 host로, 안쪽 값이 입력으로 바뀌는지 봅니다. 문서에서 들은 focusin의 target과 composedPath()의 첫 항목도 견줍니다.',
      'Space를 누릅니다. “Shadow 트리의 알림 상태”가 “받음”으로 바뀌고 초점이 그대로인지 확인합니다.',
      'Tab으로 “처음 상태로”에 갑니다. 안쪽 값이 null로 돌아오는지 봅니다.',
      'Shift+Tab으로 돌아갑니다. Shadow 트리의 체크박스에 다시 닿는지, host에서 한 번 더 멈추지 않는지 확인합니다.',
      'Tab을 계속 눌러 예제 밖으로 나갑니다. “지금” 값은 바뀌고 “예제 안에서의 마지막” 값은 남는지 봅니다.',
    ],
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', 'document.activeElement', 'host.shadowRoot.activeElement', '볼 것'],
    rows: [
      ['2. 일반 체크박스', '일반 문서 트리의 input', 'null', '바깥에만 값이 있음'],
      [
        '3. Shadow 체크박스',
        'host 요소',
        'shadow 트리의 input',
        'focusin의 target은 host, composedPath()의 첫 항목은 input',
      ],
      ['4. Space', 'host 요소', 'shadow 트리의 input', '상태 문장이 “받음”'],
      ['5. 처음 상태로', '“처음 상태로” 버튼', 'null', '안쪽 값이 비워짐'],
      ['6. Shift+Tab', 'host 요소', 'shadow 트리의 input', 'Tab 정지는 한 번'],
      ['7. 예제 밖', '예제 밖의 요소', 'null', '“마지막” 값은 “처음 상태로” 버튼과 null로 남음'],
    ],
    vary: '바꿔 볼 조건: 테마 · 글자 크기 · 글꼴을 바꾼 뒤 두 체크박스의 글자와 포커스 링을 견주어 보세요. 언어를 바꿔 안쪽 label이 따라 바뀌는지 확인합니다. 브라우저의 접근성 검사 도구에서 두 입력의 이름과 설명을 따로 적어 둡니다.',
  },
  en: {
    intro:
      'Below are a checkbox in the same document and one inside the open shadow root of a real custom element registered in the browser. In the HTML Standard, the document and a shadow root each have an activeElement, and the document’s returns the host when focus is inside the shadow tree. Predict both values at each step, then compare with the observed values.',
    steps: [
      'See that host.shadowRoot in the observed values reads “open root present”.',
      'Tab to “Get S17 reminders” in the regular document tree. Check the two activeElements.',
      'Press Tab once more to reach “Get S17 reminders” in the shadow tree. See the outer value become the host and the inner value become the input. Compare the target of the focusin heard at the document with the first item of composedPath().',
      'Press Space. Check that “Reminder state in the shadow tree” becomes “on” and focus stays.',
      'Tab to “Reset”. See the inner value go back to null.',
      'Go back with Shift+Tab. Check that you land on the shadow tree’s checkbox again without an extra stop on the host.',
      'Keep pressing Tab to leave the example. See the “Now” values change while the “Last inside the example” values stay.',
    ],
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'document.activeElement', 'host.shadowRoot.activeElement', 'What to see'],
    rows: [
      [
        '2. Regular checkbox',
        'The input in the regular document tree',
        'null',
        'Only the outer side has a value',
      ],
      [
        '3. Shadow checkbox',
        'The host element',
        'The input in the shadow tree',
        'The focusin target is the host; the first item of composedPath() is the input',
      ],
      [
        '4. Space',
        'The host element',
        'The input in the shadow tree',
        'The state sentence reads “on”',
      ],
      ['5. Reset', 'The “Reset” button', 'null', 'The inner value is emptied'],
      ['6. Shift+Tab', 'The host element', 'The input in the shadow tree', 'One tab stop only'],
      [
        '7. Outside the example',
        'An element outside the example',
        'null',
        'The “Last” values stay at the “Reset” button and null',
      ],
    ],
    vary: 'Conditions to change: switch theme, text size, and font, then compare the text and focus ring of the two checkboxes. Switch the language and check that the inner label follows. In the browser’s accessibility inspector, write down the name and description of each input separately.',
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
      <ShadowNoticeDemo />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
