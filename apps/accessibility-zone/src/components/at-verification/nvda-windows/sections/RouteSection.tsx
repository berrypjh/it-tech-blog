import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Kbd } from '@/components/shared/Kbd';

import { ReturnNote, TaskLink } from '../../shared/tasks';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '세 과업을 쉬운 것부터 합니다. 표의 “순서”는 한 가지 길이고, 같은 결과에 닿는 다른 명령을 써도 됩니다. “기록할 것”에는 들린 문장이 아니라 그때 과업에 필요한 이름 · 역할 · 상태를 알 수 있었는지와 다음에 한 행동을 적습니다.',
    caption: 'NVDA로 하는 세 과업 (절차 안내이며 실측 결과가 아님)',
    head: ['과업', '순서', '기록할 것'],
    rows: (locale: Locale) => [
      [
        <TaskLink key="t" locale={locale} task="T1" />,
        <>
          탐색 모드에서 <Kbd>H</Kbd>로 “예제: 배송 메모” 제목을 찾거나 <Kbd>D</Kbd>로 영역을
          찾습니다. <Kbd>X</Kbd>로 체크박스에 가서 <Kbd>Space</Kbd>로 켜고, <Kbd>NVDA</Kbd>+
          <Kbd>Tab</Kbd>으로 바뀐 상태를 다시 듣습니다
        </>,
        '제목과 영역으로 예제를 찾았는지. 체크박스의 이름과 켜짐 · 꺼짐을 조작 전후에 알 수 있었는지',
      ],
      [
        <TaskLink key="t" locale={locale} task="T2" />,
        <>
          <Kbd>Tab</Kbd>으로 입력란에 가서 값을 넣고 제출합니다. 제출 뒤 초점이 간 곳을{' '}
          <Kbd>NVDA</Kbd>+<Kbd>Tab</Kbd>으로 확인합니다. 요약의 링크를 <Kbd>Tab</Kbd>이나 탐색
          모드의 <Kbd>K</Kbd>로 하나씩 지나며 수를 세고, 이메일 링크에서 <Kbd>Enter</Kbd>를 누른 뒤
          바로 입력해 봅니다
        </>,
        '오류가 몇 개인지 알 수 있었는지. 각 링크의 목적지가 이름에서 드러나는지. 링크로 간 뒤 모드를 직접 바꾸지 않고도 고칠 수 있었는지. 다시 제출한 뒤 수가 1로 줄었는지',
      ],
      [
        <TaskLink key="t" locale={locale} task="T3" />,
        <>
          <Kbd>Tab</Kbd>으로 “행사 도시” 칸에 가서 포커스 모드인지 확인합니다. 글자를 지우고 입력한
          뒤 <Kbd>Shift</Kbd>+<Kbd>Tab</Kbd>이나 <Kbd>Tab</Kbd>으로 가상 서버의 버튼에 가서 응답을
          보내고, 같은 키로 칸에 돌아옵니다. <Kbd>↓</Kbd>로 후보를 가리키고, <Kbd>Esc</Kbd> 취소와{' '}
          <Kbd>Enter</Kbd> 확정을 각각 해 봅니다
        </>,
        '칸에 돌아왔을 때 위치와 모드. ↓가 후보를 움직였는지. 가리키는 후보와 확정한 값을 구별할 수 있었는지. Esc 뒤와 Enter 뒤에 확정값이 무엇인지',
      ],
    ],
    after:
      'T3에서 가상 서버의 버튼으로 갔다가 돌아오는 것은 과업의 일부입니다. 돌아온 뒤 초점이 “행사 도시” 칸에 있는지, 탐색 모드로 바뀌지 않았는지를 NVDA+Tab과 모드 확인으로 기록합니다. 돌아온 위치가 다르면 그것이 차이가 생긴 단계입니다.',
    vary: '바꿔 볼 조건: T1을 Tab만으로 한 번, 한 글자 탐색만으로 한 번 해 보고 닿는 순서가 어떻게 다른지 적어 보세요. 그다음 설정 하나(예: 소리로 모드 알림)를 바꿔 같은 과업을 하고, 끝나면 되돌립니다.',
  },
  en: {
    intro:
      'Do the three tasks from the easiest. The “Order” in the table is one way; other commands that reach the same result are fine. Under “What to record”, write not the sentence heard but whether the name, role, and state the task needed could be known then, and what you did next.',
    caption: 'Three tasks with NVDA (a procedure guide, not measured results)',
    head: ['Task', 'Order', 'What to record'],
    rows: (locale: Locale) => [
      [
        <TaskLink key="t" locale={locale} task="T1" />,
        <>
          In browse mode, find the “Example: Delivery note” heading with <Kbd>H</Kbd> or the region
          with <Kbd>D</Kbd>. Go to the checkbox with <Kbd>X</Kbd>, turn it on with <Kbd>Space</Kbd>,
          and hear the new state again with <Kbd>NVDA</Kbd>+<Kbd>Tab</Kbd>
        </>,
        'Whether the example was found by heading and region. Whether the checkbox’s name and on or off state could be known before and after',
      ],
      [
        <TaskLink key="t" locale={locale} task="T2" />,
        <>
          Go to the fields with <Kbd>Tab</Kbd>, enter the values, and submit. After submitting,
          check where focus went with <Kbd>NVDA</Kbd>+<Kbd>Tab</Kbd>. Pass the summary links one by
          one with <Kbd>Tab</Kbd> or <Kbd>K</Kbd> in browse mode and count them, press{' '}
          <Kbd>Enter</Kbd> on the email link, and try typing right away
        </>,
        'Whether the number of errors could be known. Whether each link’s destination shows in its name. Whether you could fix the field after the link without switching modes by hand. Whether the count dropped to 1 after resubmitting',
      ],
      [
        <TaskLink key="t" locale={locale} task="T3" />,
        <>
          Go to the “Event city” field with <Kbd>Tab</Kbd> and check that you are in focus mode.
          Clear and type, go to the simulated server’s buttons with <Kbd>Shift</Kbd>+<Kbd>Tab</Kbd>{' '}
          or <Kbd>Tab</Kbd> to send a response, and return to the field with the same keys. Move to
          a suggestion with <Kbd>↓</Kbd>, then try <Kbd>Esc</Kbd> to cancel and <Kbd>Enter</Kbd> to
          commit, each in turn
        </>,
        'Position and mode when back in the field. Whether ↓ moved through suggestions. Whether the active suggestion and the committed value could be told apart. What the committed value is after Esc and after Enter',
      ],
    ],
    after:
      'In T3, going to the simulated server’s buttons and coming back is part of the task. After returning, record with NVDA+Tab and a mode check whether focus is in the “Event city” field and whether the mode changed to browse. If the position you return to differs, that is the step where the difference arose.',
    vary: 'Conditions to change: do T1 once with Tab only and once with single-letter navigation only, and write how the order of what you reach differs. Then change one setting (for example, sounds for mode switches), do the same task, and put it back afterwards.',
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
