import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '같은 화면이라도 화면 낭독기를 끄고 손가락으로 직접 조작하는 것과, 켜고 접근성 초점으로 조작하는 것은 다른 경로입니다. 한쪽이 된다고 다른 쪽이 되는 것이 아니므로 줄을 나눠 기록합니다.',
    caption: '한 과업을 두 줄로 기록하기',
    head: ['경로', '조작', '확인하는 것', '이 결과가 말해 주지 않는 것'],
    rows: [
      [
        '직접 터치 (보조기술 끔)',
        '손가락으로 버튼을 탭',
        '목표 크기, 실수로 누른 것을 취소할 수 있는지, 가상 키보드에 가려지는지',
        '화면 낭독기로 버튼을 찾고 실행할 수 있는지',
      ],
      [
        '보조기술 경로 (VoiceOver 또는 TalkBack 켬)',
        '쓸어서 버튼을 고르고 두 번 탭',
        '이름 · 역할 · 상태를 알 수 있는지, 한 번만 실행되는지, 결과를 다시 탐색할 수 있는지',
        '직접 터치의 목표 크기나 끌기 동작',
      ],
    ],
    casesCaption: '차이를 가르는 사례 (고정 사례이며 실측이 아님)',
    casesHead: ['기록', '읽는 법', '다음 확인'],
    cases: [
      [
        '“B 아래로”를 두 번 탭했더니 B가 맨 아래까지 두 칸 움직였다',
        '활성화가 두 번 일어났을 수 있다. 과업의 기대(한 번에 한 칸)와 다르다',
        '같은 버튼을 직접 터치로 한 번 눌러 한 칸만 움직이는지 본다. 다른 플랫폼에서 같은 단계를 한다',
      ],
      [
        '순서를 바꾼 뒤 접근성 초점이 페이지 맨 위로 갔고, 바뀐 순서를 찾느라 처음부터 다시 쓸어야 했다',
        '과업은 끝났지만 결과 위치를 다시 찾는 비용이 크다',
        '키보드만으로 했을 때 초점이 버튼에 남는지 견준다. 제목 단위로 목록에 바로 돌아올 수 있는지 본다',
      ],
      [
        '프레임 안의 마지막 항목에서 오른쪽으로 쓸어도 다음 본문으로 넘어가지 않았다',
        '이탈에 실패했을 수 있다. 조작법을 몰라서일 수도 있다',
        '손가락으로 프레임 뒤의 버튼을 직접 만져 고를 수 있는지 본다. 본문의 글로 된 경로로 과업을 끝내고 그 사실을 적는다',
      ],
    ],
    calloutTitle: '에뮬레이션은 기기에서 한 검사가 아닙니다',
    callout:
      'Playwright의 모바일 에뮬레이션, 브라우저 개발자 도구의 기기 모드, 데스크톱의 WebKit은 화면 크기와 터치 이벤트를 흉내 낼 뿐입니다. VoiceOver나 TalkBack이 돌지 않고, 가상 키보드와 회전도 실제와 다릅니다. 그 결과를 “모바일 화면 낭독기에서 확인”이라고 적지 않습니다. 이 사이트의 자동 검사도 링크와 과업의 시작 요소가 있는지만 확인합니다.',
    close:
      '실기기가 없다면 이 페이지에서는 환경표와 네 단계의 기대, 위 사례의 판독까지 하고, 조합 칸은 “실습 준비 완료, 해당 조합 미실행”으로 남깁니다.',
  },
  en: {
    intro:
      'On the same screen, operating directly with a finger with the screen reader off and operating through accessibility focus with it on are different paths. One working does not mean the other works, so record them on separate lines.',
    caption: 'Recording one task on two lines',
    head: ['Path', 'Operation', 'What you check', 'What this result does not tell'],
    rows: [
      [
        'Direct touch (assistive technology off)',
        'Tap the button with a finger',
        'Target size, whether an accidental press can be cancelled, whether the on-screen keyboard covers it',
        'Whether the button can be found and activated with a screen reader',
      ],
      [
        'Assistive technology path (VoiceOver or TalkBack on)',
        'Swipe to select the button and double-tap',
        'Whether name, role, and state can be known, whether it activates once, whether the result can be explored again',
        'Target size or drag behavior under direct touch',
      ],
    ],
    casesCaption: 'Cases that separate the differences (fixed cases, not measurements)',
    casesHead: ['Record', 'How to read it', 'Next check'],
    cases: [
      [
        'Double-tapping “Move B down” moved B two positions to the bottom',
        'Activation may have happened twice. It differs from the task’s expectation (one position at a time)',
        'Press the same button once by direct touch and see whether it moves one position only. Do the same step on the other platform',
      ],
      [
        'After reordering, accessibility focus went to the top of the page, and finding the new order meant swiping from the start again',
        'The task was finished, but finding the result position again is costly',
        'Compare with whether focus stays on the button by keyboard alone. See whether the headings unit gets you straight back to the list',
      ],
      [
        'Swiping right on the last item inside the frame did not move on to the following body',
        'Leaving may have failed. It may also be not knowing the operation',
        'See whether you can select the button after the frame by touching it directly. Finish the task with the route in text in the body and write that down',
      ],
    ],
    calloutTitle: 'Emulation is not a check on a device',
    callout:
      'Playwright’s mobile emulation, the device mode in browser developer tools, and desktop WebKit only imitate screen size and touch events. VoiceOver and TalkBack do not run, and the on-screen keyboard and rotation differ from the real thing. Do not write such results as “checked with a mobile screen reader”. This site’s automated checks, too, only confirm that the links and each task’s starting element exist.',
    close:
      'Without a real device, on this page go as far as the environment table, the expectations for the four steps, and reading the cases above, and leave the combination cells as “Practice ready, this combination not run”.',
  },
};

export const DirectSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.direct.id}>
      <DocH2 {...toc.direct} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <DocTable caption={c.casesCaption} head={c.casesHead} rows={c.cases} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>{c.close}</p>
    </section>
  );
};
