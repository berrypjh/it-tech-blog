import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    start:
      '시작 상태: EVT-17은 “S17만 음소거하려는데 어떤 버튼인지 구별하기 어렵다”는 가상의 제보입니다. 자료 A는 버튼 안에 장식 아이콘만 있고 이름이 없습니다. 자료 B는 두 버튼의 이름이 모두 “알림 음소거”이고 회차는 행의 글에만 있습니다. 자료 C는 보이는 글자와 이름이 “S17 알림 음소거”처럼 회차를 담고 있습니다.',
    code: [
      '세 자료의 코드는 ',
      '에 있습니다. 아래 표에서 “계산된 이름”은 교육용으로 정한 값이고, 이 페이지가 브라우저에서 읽은 값이 아닙니다.',
    ],
    predict: '먼저 예상해 보세요. B는 두 버튼의 이름이 같습니다. WCAG 4.1.2의 판정은 미충족일까요?',
    caption: 'EVT-17 판정 기록: WCAG 2.2 (W3C 권고, 2024-12-12)',
    head: ['자료', '항목 · 수준', '적용 조건', '증거 · 출처', '판정', '미확인과 다음 확인'],
    rows: [
      [
        'A',
        '4.1.2 Name, Role, Value (A)',
        '사용자 인터페이스 구성요소(버튼)라 적용됨',
        '글자와 aria-label이 없고 SVG는 aria-hidden (코드 판독). 계산된 이름: 빈 문자열 (가정한 값)',
        '미충족',
        '화면 낭독기 확인: 미실행. 판정에는 영향 없음',
      ],
      [
        'A',
        '2.5.3 Label in Name (A)',
        '버튼에 보이는 텍스트 라벨이 없음',
        '아이콘뿐임 (코드 판독)',
        '해당 없음',
        '없음',
      ],
      [
        'B',
        '4.1.2 Name, Role, Value (A)',
        '버튼이라 적용됨',
        '이름 “알림 음소거”, 역할 button, 눌림 상태 aria-pressed (코드 판독)',
        '충족',
        '구별 문제는 이 항목이 묻는 것이 아님. 다른 항목과 과업 자료로 따로 검토',
      ],
      [
        'B',
        '2.5.3 Label in Name (A)',
        '버튼 자체에는 보이는 텍스트 라벨이 없음. 행의 “S17”을 이 버튼의 라벨로 볼지는 정해지지 않음',
        '회차 글은 같은 항목 안, 버튼 밖에 있음 (코드 판독)',
        '미확인',
        '디자인 의도 확인. 음성 입력에서 보이는 회차로 버튼을 지목하는지 확인',
      ],
      [
        'C',
        '2.5.3 Label in Name (A)',
        '보이는 글자가 있는 버튼이라 적용됨',
        '보이는 글자와 이름이 모두 “S17 알림 음소거” (코드 판독)',
        '충족',
        '실제 보조기술 확인: 미실행',
      ],
    ],
    answer:
      '코드 판독의 범위에서는 충족입니다. 4.1.2는 이름과 역할을 프로그램으로 알 수 있는지, 사용자가 바꾸는 상태를 프로그램으로 알 수 있는지를 묻습니다. B의 버튼은 이름이 있습니다. 두 이름이 같아 구별하기 어렵다는 문제는 실제로 있을 수 있지만, 이 항목의 실패로 적지 않습니다. 같은 이유로 2.5.3을 “이름이 같은 버튼을 찾는 규칙”처럼 쓰지 않습니다. 2.5.3은 보이는 글자가 있는 라벨에서 이름이 그 글자를 담는지를 묻습니다.',
    at: 'A의 행에서 화면 낭독기 확인은 미실행입니다. 그래도 판정은 미충족입니다. 이름이 비어 있다는 증거가 이미 있기 때문입니다. 확인하지 못한 것이 있다고 해서 확보한 증거가 없어지지 않습니다. 미실행인 확인은 마지막 칸에 남겨, 사용자에게 실제로 어떻게 전달되는지를 뒤에서 확인합니다.',
    kwcagCaption: 'EVT-17 판정 기록: KWCAG 2.2 (KS X OT0003:2022)',
    kwcagHead: ['자료', '항목', '판정', '미확인과 다음 확인'],
    kwcag: [
      [
        'A',
        '(해당 항목을 원문에서 아직 찾지 않음)',
        '미확인',
        '첨부 원문에서 이름 제공에 해당하는 항목과 조건을 찾아 따로 판정',
      ],
      ['B', '(해당 항목을 원문에서 아직 찾지 않음)', '미확인', '위와 같음'],
    ],
    kwcagNote:
      'KWCAG 행은 비어 있는 채로 둡니다. WCAG 행의 “미충족”을 옮겨 적지 않습니다. 항목 번호와 조건을 원문에서 확인한 뒤에야 판정을 적을 수 있습니다.',
    change:
      '바꿔 볼 조건: B에서 회차 글을 버튼 안으로 옮기고 aria-label은 “알림 음소거” 그대로 두면 2.5.3 행의 적용 조건과 판정이 어떻게 바뀌는지 적어 보세요.',
  },
  en: {
    start:
      'Starting state: EVT-17 is a fictional report, “I want to mute only S17, but it is hard to tell which button is which”. Material A has only a decorative icon in the button and no name. Material B has both buttons named “알림 음소거” (mute notifications), with the session only in the row text. Material C has visible text and a name that contain the session, as in “S17 알림 음소거”.',
    code: [
      'The code for the three materials is in ',
      '. In the table below “computed name” is a value set for teaching, not a value this page read from a browser.',
    ],
    predict:
      'Predict first. In B the two buttons have the same name. Is the WCAG 4.1.2 verdict not met?',
    caption: 'EVT-17 verdict record: WCAG 2.2 (W3C Recommendation, 12 December 2024)',
    head: [
      'Material',
      'Item, level',
      'Applicability',
      'Evidence, source',
      'Verdict',
      'Unknowns and next check',
    ],
    rows: [
      [
        'A',
        '4.1.2 Name, Role, Value (A)',
        'Applies: a user interface component (button)',
        'No text or aria-label, and the SVG is aria-hidden (reading code). Computed name: empty string (assumed value)',
        'Not met',
        'Screen reader check: not run. Does not affect the verdict',
      ],
      [
        'A',
        '2.5.3 Label in Name (A)',
        'The button has no visible text label',
        'Icon only (reading code)',
        'Not applicable',
        'None',
      ],
      [
        'B',
        '4.1.2 Name, Role, Value (A)',
        'Applies: a button',
        'Name “알림 음소거”, role button, pressed state aria-pressed (reading code)',
        'Met',
        'The distinction problem is not what this item asks. Review it separately with other items and task material',
      ],
      [
        'B',
        '2.5.3 Label in Name (A)',
        'The button itself has no visible text label. Whether the row’s “S17” counts as this button’s label is not settled',
        'The session text is in the same item, outside the button (reading code)',
        'Unknown',
        'Confirm the design intent. Check whether voice input addresses the button by the visible session',
      ],
      [
        'C',
        '2.5.3 Label in Name (A)',
        'Applies: a button with visible text',
        'Visible text and name are both “S17 알림 음소거” (reading code)',
        'Met',
        'Real assistive technology check: not run',
      ],
    ],
    answer:
      'Within the scope of reading code, it is met. 4.1.2 asks whether the name and role can be programmatically determined, and whether states the user sets can be. The button in B has a name. The problem that two identical names are hard to tell apart may be real, but it is not written as a failure of this item. For the same reason do not use 2.5.3 as “a rule that finds buttons with the same name”. 2.5.3 asks whether, for labels with visible text, the name contains that text.',
    at: 'In the A row the screen reader check is not run. The verdict is still not met, because there is already evidence that the name is empty. Something left unconfirmed does not erase evidence already secured. Keep the unrun check in the last cell so that how it actually reaches the user is confirmed later.',
    kwcagCaption: 'EVT-17 verdict record: KWCAG 2.2 (KS X OT0003:2022)',
    kwcagHead: ['Material', 'Item', 'Verdict', 'Unknowns and next check'],
    kwcag: [
      [
        'A',
        '(the item has not been located in the original yet)',
        'Unknown',
        'Find the item and conditions on providing names in the attached original and judge separately',
      ],
      ['B', '(the item has not been located in the original yet)', 'Unknown', 'Same as above'],
    ],
    kwcagNote:
      'The KWCAG rows are left open. Do not carry over the “not met” of the WCAG row. A verdict can be written only after the item number and conditions are confirmed in the original.',
    change:
      'A condition to change: write how the applicability and verdict of the 2.5.3 row change if the session text in B moves inside the button while aria-label stays “알림 음소거”.',
  },
};

export const NamesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.names.id}>
      <DocH2 {...toc.names} />
      <p>{c.start}</p>
      <p>
        {c.code[0]}
        <PageLink locale={locale} id="cause-layers" hash="cause-candidates" />
        {c.code[1]}
      </p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.at}</p>
      <DocTable caption={c.kwcagCaption} head={c.kwcagHead} rows={c.kwcag} />
      <p>{c.kwcagNote}</p>
      <p>{c.change}</p>
    </section>
  );
};
