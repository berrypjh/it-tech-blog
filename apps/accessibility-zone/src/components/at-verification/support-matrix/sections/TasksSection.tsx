import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { ReturnNote, TaskLink } from '../../shared/tasks';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 새로 만들지 않고 앞 장에서 이미 해 본 것을 다시 씁니다. 조합이 바뀌어도 과업과 기대는 그대로 두어야 차이가 조합에서 왔다고 말할 수 있습니다. 각 과업은 그 페이지 안에서 독립해 있고, 페이지 사이에 값이 이어지지 않습니다.',
    caption: '과업 여섯 개 (가상의 데이터)',
    head: ['과업', '시작 상태와 할 일', '기대하는 의미와 조작', '중단 조건'],
    rows: (locale: Locale) => [
      [
        <TaskLink key="t" locale={locale} task="T1" />,
        '처음 상태. “예제: 배송 메모” 제목과 영역을 찾고, 메모를 입력하고, 체크박스를 켬',
        '제목과 영역으로 예제를 찾을 수 있음. 입력란과 체크박스의 이름 · 역할 · 켜짐 상태를 알 수 있음',
        '예제 영역을 찾지 못한 채 5분이 지남',
      ],
      [
        <TaskLink key="t" locale={locale} task="T2" />,
        '이름을 비우고 이메일 kim@, 참가 인원 2로 제출. 요약의 링크로 이메일을 sky@example.com으로 고쳐 다시 제출하고, 이름을 채워 성공',
        '오류가 2개에서 1개로 줄어드는 것을 알 수 있음. 각 링크가 해당 입력란으로 감. 입력 중의 요약과 다시 제출한 뒤의 결과를 구별할 수 있음',
        '오류가 있다는 것을 알 방법이 없거나, 링크로 간 뒤 입력할 수 없음',
      ],
      [
        <TaskLink key="t" locale={locale} task="T3" />,
        '부산이 확정된 상태. 입력란을 비우고 “서”, 이어서 “서울”을 입력. 칸 위 가상 서버의 버튼으로 최신 응답을 보낸 뒤 입력란으로 돌아와 후보를 가리키고, Escape 취소와 Enter 확정을 비교',
        '입력한 글자, 가리키는 후보, 확정한 값을 구별할 수 있음. 늦게 온 이전 응답이 후보와 확정값을 바꾸지 않음. 가상 서버의 버튼에 다녀온 뒤 입력란으로 돌아올 수 있음',
        '후보를 가리킬 수 없거나, 확정됐는지 알 수 없음',
      ],
      [
        <TaskLink key="t" locale={locale} task="T4" />,
        '순서 A, B, C. “B 아래로”를 한 번, 이어서 같은 B의 “위로”를 한 번',
        'A, C, B가 됐다가 A, B, C로 돌아옴. 드래그 없이 버튼만으로 끝남. 누른 뒤 결과 위치를 다시 찾을 수 있음',
        '버튼을 찾지 못하거나, 한 번 눌렀는데 두 번 움직임',
      ],
      [
        <TaskLink key="t" locale={locale} task="T5" />,
        'S17 좌석 확정 15. 18과 20을 차례로 요청하고 모의 응답으로 20 성공, 18의 늦은 실패, 22 실패, 재시도 성공을 보냄',
        '표시가 20으로 남고, 22가 실패하면 표시는 20 · 초안은 22, 재시도 뒤 22. 응답 순서와 보조기술의 알림은 따로 기록',
        '어느 값이 확정인지 화면의 글자로도 알 수 없음',
      ],
      [
        <TaskLink key="t" locale={locale} task="T6" />,
        '프레임 앞 링크에서 시작. 프레임에 들어가 경로를 펼치고, 프레임 뒤 본문으로 나옴',
        '프레임의 목적을 알 수 있음. 안에서 경로 세 단계를 읽을 수 있음. 나온 뒤 다음 본문을 이어 읽을 수 있음',
        '프레임에서 나오지 못함. 이때는 글로 된 같은 경로로 과업을 끝내고 기록',
      ],
    ],
    after:
      '기대 칸에는 들릴 문장이 아니라 과업에 필요한 의미와 조작을 적습니다. 화면 낭독기마다 말하는 문장과 순서가 다르고, 그 차이만으로는 실패가 아닙니다. 영어로 볼 때 T3은 그 페이지의 영어 예시(Se, Seoul)를 따릅니다. 한글을 조합해 입력하면 요청 번호가 예시와 달라질 수 있으므로, 응답은 번호가 아니라 화면에 표시된 질의로 식별합니다.',
  },
  en: {
    intro:
      'The tasks are not new; they reuse what you already did in earlier chapters. The task and the expectation must stay the same across combinations so you can say a difference came from the combination. Each task stands alone inside its page, and no value carries over between pages.',
    caption: 'Six tasks (fictional data)',
    head: [
      'Task',
      'Start state and what to do',
      'Expected meaning and operation',
      'Stop condition',
    ],
    rows: (locale: Locale) => [
      [
        <TaskLink key="t" locale={locale} task="T1" />,
        'Initial state. Find the “Example: Delivery note” heading and region, type a note, and turn on the checkbox',
        'The example can be found by heading and region. The name, role, and checked state of the field and checkbox can be known',
        'Five minutes pass without finding the example region',
      ],
      [
        <TaskLink key="t" locale={locale} task="T2" />,
        'Submit with the name empty, email kim@, and 2 attendees. Use the summary link to fix the email to sky@example.com and resubmit, then fill in the name to succeed',
        'You can tell the errors drop from 2 to 1. Each link goes to its field. The summary while typing can be told from the result after resubmitting',
        'There is no way to know an error exists, or you cannot type after following the link',
      ],
      [
        <TaskLink key="t" locale={locale} task="T3" />,
        'Busan is committed. Clear the field and type “Se”, then “Seoul”. Send the latest response with the simulated server’s buttons above the field, return to the field and move to a suggestion, then compare Escape to cancel with Enter to commit',
        'Typed text, active suggestion, and committed value can be told apart. A late older response changes neither suggestions nor the committed value. You can return to the field after visiting the simulated server’s buttons',
        'A suggestion cannot be reached, or you cannot tell whether it was committed',
      ],
      [
        <TaskLink key="t" locale={locale} task="T4" />,
        'Order A, B, C. Press “Move B down” once, then “Move B up” for the same B once',
        'It becomes A, C, B and returns to A, B, C. It completes with buttons alone, no dragging. After pressing, the result position can be found again',
        'The button cannot be found, or one press moves twice',
      ],
      [
        <TaskLink key="t" locale={locale} task="T5" />,
        'S17 seats confirmed at 15. Request 18 and then 20, and send mock responses: 20 succeeds, 18 fails late, 22 fails, the retry succeeds',
        'The display stays at 20; when 22 fails the display is 20 and the draft 22; after the retry it is 22. Response order and assistive technology announcements are recorded apart',
        'Even the on-screen text does not tell which value is confirmed',
      ],
      [
        <TaskLink key="t" locale={locale} task="T6" />,
        'Start at the link before the frame. Enter the frame, expand the route, and leave to the body after the frame',
        'The purpose of the frame can be known. The three route steps can be read inside. After leaving, the following body can be read on',
        'You cannot leave the frame. Then finish the task with the same route in text and record that',
      ],
    ],
    after:
      'The expectation cell holds the meaning and operation the task needs, not a sentence to be heard. Screen readers differ in wording and order, and that difference alone is not a failure. When composing Hangul in T3 on the Korean page, request numbers can differ from the example, so identify a response by the query shown on screen, not by its number.',
  },
};

export const TasksSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.tasks.id}>
      <DocH2 {...toc.tasks} />
      <p>{c.intro}</p>
      <ReturnNote locale={locale} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <p>{c.after}</p>
    </section>
  );
};
