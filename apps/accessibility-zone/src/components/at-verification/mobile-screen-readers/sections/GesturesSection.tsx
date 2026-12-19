import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '두 화면 낭독기는 기본 동작이 닮았습니다. 화면을 만지거나 쓸어서 항목 하나를 고르고, 고른 항목을 두 번 탭해 실행합니다. 지금 고른 항목을 접근성 초점이라고 부릅니다.',
    caption: '대표 제스처 (기본값 예시)',
    head: ['하려는 일', 'iOS · VoiceOver', 'Android · TalkBack'],
    rows: [
      [
        '터치 탐색: 손가락 아래의 항목 읽기',
        '화면을 만지거나 손가락을 끌어 움직임',
        '화면에서 손가락을 끌어 움직임',
      ],
      ['순차 이동: 다음 · 이전 항목', '오른쪽 · 왼쪽으로 쓸기', '오른쪽 · 왼쪽으로 쓸기'],
      ['활성화: 고른 항목 실행', '두 번 탭', '두 번 탭'],
      [
        '종류별로 이동할 단위 고르기',
        '로터: 두 손가락을 화면에 대고 돌려 설정을 고름',
        '읽기 제어: 위로 쓴 뒤 아래로, 또는 아래로 쓴 뒤 위로. 여러 손가락 제스처를 지원하는 기기는 세 손가락으로 쓸기',
      ],
      ['고른 단위로 다음 · 이전', '아래 · 위로 쓸기', '아래로 쓸면 다음, 위로 쓸면 이전'],
      ['스크롤', '세 손가락으로 쓸기', '두 손가락으로 쓸기'],
      [
        '끌기 같은 원래 제스처 쓰기',
        '두 번 탭한 채 유지해 소리가 난 뒤 움직임',
        '이 글이 참고한 도움말에서 확인하지 못함',
      ],
    ],
    after:
      '로터와 읽기 제어에는 제목, 링크, 컨트롤 같은 단위가 있습니다. 긴 페이지에서 과업의 시작 지점을 찾을 때 제목 단위로 넘기고, 폼에서는 컨트롤 단위로 넘깁니다. 어떤 단위가 나오는지는 설정에 따라 다르므로, 없는 단위가 있으면 설정을 먼저 봅니다.',
    calloutTitle: '제스처는 기기 · 버전 · 사용자 설정에 따라 다릅니다',
    callout:
      '위 표는 예시입니다. Google의 도움말은 한 손가락 제스처는 모든 기기에서 되지만 여러 손가락 제스처는 일부 기기에서만 된다고 적고, 대부분의 제스처를 다른 동작에 다시 지정할 수 있다고 적습니다. 사용자가 제스처를 바꿔 쓰고 있을 수 있으므로, 기록에는 “오른쪽으로 쓸기”보다 “다음 항목으로 이동”처럼 한 동작을 적고 그때 쓴 제스처를 괄호로 덧붙입니다.',
    focusTitle: '접근성 초점과 손가락이 닿은 자리는 다릅니다',
    focus:
      '화면 낭독기를 켠 상태에서 두 번 탭은 손가락이 닿은 자리가 아니라 접근성 초점이 있는 항목을 실행합니다. 그래서 화면 아무 곳이나 두 번 탭해도 됩니다. 반대로 페이지가 손가락의 좌표나 누르고 있는 시간에 기대어 만들어졌다면, 접근성 초점으로는 같은 일이 일어나지 않을 수 있습니다. 기록에는 초점이 어디 있었는지와 어디를 탭했는지를 따로 적습니다.',
  },
  en: {
    intro:
      'The two screen readers share their basic behavior. You touch or swipe to select one item, then double-tap to activate the selected item. The item selected now is called accessibility focus.',
    caption: 'Representative gestures (example defaults)',
    head: ['What you want to do', 'iOS with VoiceOver', 'Android with TalkBack'],
    rows: [
      [
        'Explore by touch: read the item under your finger',
        'Touch the screen or drag a finger over it',
        'Drag a finger on the screen',
      ],
      ['Sequential move: next or previous item', 'Swipe right or left', 'Swipe right or left'],
      ['Activate the selected item', 'Double-tap', 'Double-tap'],
      [
        'Choose the unit to move by',
        'Rotor: rotate two fingers on the screen to choose a setting',
        'Reading controls: swipe up then down, or down then up. On devices with multi-finger gestures, a three-finger swipe',
      ],
      [
        'Next or previous by the chosen unit',
        'Swipe down or up',
        'Swipe down for next, up for previous',
      ],
      ['Scroll', 'Three-finger swipe', 'Two-finger swipe'],
      [
        'Use a standard gesture such as dragging',
        'Double-tap and hold until you hear tones, then move',
        'Not confirmed in the help this page consulted',
      ],
    ],
    after:
      'The rotor and reading controls offer units such as headings, links, and controls. On a long page, move by headings to find where a task starts, and by controls inside a form. Which units appear depends on settings, so when a unit is missing, look at settings first.',
    calloutTitle: 'Gestures differ by device, version, and user settings',
    callout:
      'The table above is an example. Google’s help says single-finger gestures are available on all devices while multi-finger gestures are available only on some, and that most gestures can be assigned to most actions. A user may have reassigned gestures, so in the record write the action taken, such as “moved to the next item”, and add the gesture used in parentheses.',
    focusTitle: 'Accessibility focus and where the finger lands are different',
    focus:
      'With a screen reader on, a double-tap activates the item that has accessibility focus, not the spot under the finger. That is why you can double-tap anywhere on the screen. Conversely, if a page was built on finger coordinates or how long you hold, the same thing may not happen through accessibility focus. In the record, write where the focus was and where you tapped, separately.',
  },
};

export const GesturesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.gestures.id}>
      <DocH2 {...toc.gestures} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>
        <strong className="text-text-default">{c.focusTitle}.</strong> {c.focus}
      </p>
    </section>
  );
};
