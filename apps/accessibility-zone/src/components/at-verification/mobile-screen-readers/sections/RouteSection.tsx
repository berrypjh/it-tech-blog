import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { ReturnNote, TaskLink } from '../../shared/tasks';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '네 단계를 차례로 합니다. 앞의 두 단계는 과업 페이지 어디에서나 할 수 있는 연습이고, 뒤의 두 단계가 과업입니다. 플랫폼마다 한 번씩, 환경표를 따로 써서 합니다.',
    caption: '모바일에서 하는 네 단계 (절차 안내이며 실측 결과가 아님)',
    head: ['단계', '할 일', '기록할 것'],
    rows: (locale: Locale) => [
      [
        '① 터치 탐색 · 순차 이동 · 활성화',
        <>
          <TaskLink locale={locale} task="T1" />
          에서 화면을 만져 예제를 찾고, 쓸기로 항목을 하나씩 지나 체크박스에서 두 번 탭합니다
        </>,
        '만져서 찾은 순서와 쓸어서 지난 순서가 같은지. 체크박스의 이름과 켜짐 · 꺼짐을 알 수 있었는지. 두 번 탭 한 번에 상태가 한 번만 바뀌었는지',
      ],
      [
        '② 제목 · 컨트롤 단위로 찾기',
        'iOS는 로터, Android는 읽기 제어에서 제목 단위를 골라 “예제: 배송 메모”로 가고, 컨트롤 단위로 바꿔 입력란과 체크박스를 지납니다',
        '제목 단위와 컨트롤 단위가 있었는지(없으면 설정 값). 그 단위로 예제의 제목과 컨트롤에 닿았는지',
      ],
      [
        <>
          ③ 드래그 없이 순서 바꾸기. <TaskLink locale={locale} task="T4" />
        </>,
        '“B 아래로” 버튼을 찾아 두 번 탭해 A, C, B로 만들고, 같은 B의 “위로” 버튼을 두 번 탭해 A, B, C로 되돌립니다. 끌기 손잡이는 쓰지 않습니다',
        '버튼의 이름으로 어느 항목을 어느 쪽으로 옮기는지 알 수 있었는지. 한 번 실행에 한 칸만 움직였는지. 실행 뒤 접근성 초점이 어디 있었고, 바뀐 순서를 다시 탐색해 확인할 수 있었는지',
      ],
      [
        <>
          ④ 입력 · 회전 · 프레임. <TaskLink locale={locale} task="T2" />, 이어서{' '}
          <TaskLink locale={locale} task="T6" />
        </>,
        'T2: 이메일 칸을 두 번 탭해 가상 키보드를 열고 값을 넣습니다. 제출해 오류 요약의 링크로 칸에 가서 고칩니다. 기기를 가로로 돌린 뒤 다시 제출합니다. T6: 프레임 안으로 쓸어 들어가 경로를 펼치고, 계속 쓸어 프레임 뒤의 버튼에 닿습니다',
        '가상 키보드가 열린 동안 입력 칸과 오류 글을 찾을 수 있었는지. 링크를 실행한 뒤 바로 입력할 수 있었는지. 회전 뒤에 입력한 값과 초점이 남았는지. 프레임에 들어간 것과 나온 것을 알 수 있었는지',
      ],
    ],
    after:
      'T4의 원래 과업에는 끌다가 취소하기와 키보드로 실행하기가 들어 있습니다. 여기서는 그 가운데 화면 낭독기로 버튼을 쓰는 부분만 합니다. 이 부분 과업의 결과를 T4 전체의 통과로 적지 않고, “비드래그 버튼 경로”라고 범위를 밝혀 적습니다.',
    vary: '바꿔 볼 조건: ③을 세로와 가로에서 한 번씩 합니다. ④의 T2를 가상 키보드 대신 외장 키보드로 한 번 더 하고, 입력 장치 칸을 다르게 적습니다. 글자 크기를 키운 뒤 버튼과 오류 글을 다시 찾아봅니다.',
  },
  en: {
    intro:
      'Do the four steps in order. The first two are practice you can do anywhere on a task page, and the last two are the tasks. Do them once per platform, each with its own environment table.',
    caption: 'Four steps on mobile (a procedure guide, not measured results)',
    head: ['Step', 'What to do', 'What to record'],
    rows: (locale: Locale) => [
      [
        '① Explore by touch, sequential moves, activation',
        <>
          In <TaskLink locale={locale} task="T1" />, touch the screen to find the example, swipe
          through the items one by one, and double-tap on the checkbox
        </>,
        'Whether the order found by touch matches the order passed by swiping. Whether the checkbox’s name and on or off state could be known. Whether one double-tap changed the state only once',
      ],
      [
        '② Finding by heading and control units',
        'Choose the headings unit in the rotor on iOS or reading controls on Android and go to “Example: Delivery note”, then switch to the controls unit and pass the field and the checkbox',
        'Whether heading and control units existed (if not, the settings). Whether those units reached the example’s heading and controls',
      ],
      [
        <>
          ③ Reordering without dragging. <TaskLink locale={locale} task="T4" />
        </>,
        'Find the “Move B down” button and double-tap to get A, C, B, then double-tap the same B’s “Move B up” button to return to A, B, C. Do not use the drag handle',
        'Whether the button names told which item moves which way. Whether one activation moved one position only. Where accessibility focus was after activating, and whether you could explore again to confirm the new order',
      ],
      [
        <>
          ④ Typing, rotation, frame. <TaskLink locale={locale} task="T2" />, then{' '}
          <TaskLink locale={locale} task="T6" />
        </>,
        'T2: double-tap the email field to open the on-screen keyboard and enter the value. Submit, follow the error summary link to the field, and fix it. Rotate the device to landscape and resubmit. T6: swipe into the frame, expand the route, and keep swiping to reach the button after the frame',
        'Whether the field and error text could be found while the on-screen keyboard was open. Whether you could type right after activating the link. Whether typed values and focus stayed after rotating. Whether entering and leaving the frame could be known',
      ],
    ],
    after:
      'The original T4 task includes cancelling a drag and activating by keyboard. Here you do only the part that uses the buttons with a screen reader. Do not write this partial result as a pass for all of T4; state the scope as “non-drag button path”.',
    vary: 'Conditions to change: do ③ once in portrait and once in landscape. Do T2 of ④ once more with an external keyboard instead of the on-screen one, and write a different input device cell. Enlarge the text size, then find the buttons and error text again.',
  },
};

export const RouteSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.route.id}>
      <DocH2 {...toc.route} />
      <p>{c.intro}</p>
      <ReturnNote locale={locale} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <p>{c.after}</p>
      <p>{c.vary}</p>
    </section>
  );
};
