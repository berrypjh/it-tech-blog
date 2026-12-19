import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { SwitchRecordDemo } from '../demos/SwitchRecordDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '조작을 마쳤으면 세 장면을 기록합니다. 장면마다 입력 방식이 무엇에서 무엇으로 바뀌었는지, 과업의 어느 단계였는지, 막혔다면 어느 단계였는지, 기대한 순서와 실제 순서, 초점, 복구 방법, 그리고 기기와 미확인을 적습니다.',
    devices:
      '이 페이지에서 반복할 수 있는 것은 여기까지입니다. 아래 항목은 실제 기기에서 따로 확인하고, 확인하기 전까지는 미확인으로 둡니다.',
    caption: '실제 기기에서 따로 확인할 것 (미확인 목록)',
    head: ['확인할 것', '준비', '볼 것'],
    rows: [
      [
        'iOS와 Android의 터치',
        '휴대전화나 태블릿의 브라우저',
        '손잡이를 끌 때 화면이 함께 스크롤되지 않는지, 버튼이 한 번에 눌리는지',
      ],
      ['회전과 가상 키보드', '같은 기기', '방향을 바꿔도 순서와 알림 글이 남는지'],
      ['음성 제어', '운영체제의 음성 제어 기능', '보이는 글자 그대로 말했을 때 그 버튼이 눌리는지'],
      [
        '스위치 제어',
        '운영체제의 스위치 제어 기능',
        '항목과 버튼을 가리키는 순서가 화면 순서와 같은지, 끝 버튼에서 멈추지 않는지',
      ],
      [
        '외부 키보드',
        '태블릿에 연결한 키보드',
        'Tab과 Enter로 같은 결과에 닿는지, 포커스 표시가 보이는지',
      ],
      [
        '화면 낭독기',
        'VoiceOver 또는 TalkBack',
        '순서가 바뀐 뒤 “B, 3개 중 3번째”가 한 번 전달되는지',
      ],
    ],
  },
  en: {
    intro:
      'After operating, record three scenes. For each, write what the input method changed from and to, which step of the task it was, which step failed if any, the expected and actual order, focus, the way to recover, and the device and what was not checked.',
    devices:
      'This is as far as the page lets you repeat things. Check the items below separately on real devices, and leave them as not checked until you do.',
    caption: 'To check separately on real devices (not-checked list)',
    head: ['What to check', 'Setup', 'What to look at'],
    rows: [
      [
        'Touch on iOS and Android',
        'A browser on a phone or tablet',
        'Whether the screen scrolls along while dragging the handle, and whether buttons take one press',
      ],
      [
        'Rotation and the virtual keyboard',
        'The same device',
        'Whether the order and the notice remain after changing orientation',
      ],
      [
        'Voice control',
        'The OS voice control feature',
        'Whether saying the visible text as is presses that button',
      ],
      [
        'Switch control',
        'The OS switch control feature',
        'Whether items and buttons are pointed at in screen order, without stopping at an end button',
      ],
      [
        'External keyboard',
        'A keyboard attached to a tablet',
        'Whether Tab and Enter reach the same result, and whether the focus indicator shows',
      ],
      [
        'Screen reader',
        'VoiceOver or TalkBack',
        'Whether “B, 3 of 3” is conveyed once after the order changes',
      ],
    ],
  },
};

export const RecordSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.record.id}>
      <DocH2 {...toc.record} />
      <p>{c.intro}</p>
      <SwitchRecordDemo />
      <p>{c.devices}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
    </section>
  );
};
