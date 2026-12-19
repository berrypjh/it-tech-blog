import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const markup = `<button type="button" aria-pressed="false">S17 알림 음소거</button>
<p>현재 상태: 음소거 해제</p>`;

const content = {
  ko: {
    intro:
      '과업은 사용자가 가상 회차 S17의 알림을 음소거하는 것이고, 이 페이지의 과업은 그 버튼이 지켜야 할 것을 다른 팀이 그대로 구현하고 검사할 수 있게 적는 것입니다.',
    links: [
      '같은 원리의 버튼을 ',
      '에서 “알림음 음소거”로, ',
      '에서 “S17 알림 음소거”로 조작하고 검사했습니다.',
    ],
    predict: '먼저 예상해 보세요. “키보드로 조작할 수 있어야 한다”는 문장은 검사할 수 있을까요?',
    answer:
      '그대로는 검사하기 어렵습니다. 어떤 키인지, 누른 뒤 무엇이 바뀌는지, 초점이 어디에 남는지가 없기 때문입니다. 계약의 한 행은 여섯 가지를 담습니다. 누가, 언제, 어떤 입력으로, 무엇이 바뀌고, 초점과 안내가 어디에 남으며, 어떻게 검증하는가입니다.',
    markupLabel: '계약이 가리키는 마크업',
    caption: 'S17 알림 음소거 토글의 계약',
    head: ['항목', '누가 · 언제', '입력', '바뀌는 것', '초점과 안내', '검증'],
    rows: [
      [
        '의미',
        '모든 사용자 · 항상',
        '—',
        '네이티브 button, type="button". 폼 안에서도 제출하지 않음',
        '—',
        '역할로 조회했을 때 버튼으로 찾아짐',
      ],
      [
        '이름',
        '모든 사용자 · 두 상태 모두',
        '—',
        '“S17 알림 음소거”로 같음. 보이는 글자를 포함하고 회차가 드러남',
        '—',
        '두 상태에서 같은 이름으로 조회됨. 이름 규칙 통과',
      ],
      [
        '상태',
        '모든 사용자 · 누른 뒤',
        '활성화 한 번',
        'aria-pressed가 false ↔ true로, 보이는 상태 문구가 함께 바뀜',
        '상태 문구는 버튼 옆에 남음',
        '누르기 전후의 속성과 문구를 읽음',
      ],
      [
        '키보드',
        '키보드 사용자 · 버튼에 초점이 있을 때',
        'Enter 또는 Space',
        '한 번에 한 번만 바뀜',
        '초점은 버튼에 남음',
        'Tab으로 도달해 각 키를 누르고 횟수를 확인',
      ],
      [
        '포커스',
        '키보드 사용자 · 도달하고 떠날 때',
        'Tab, Shift+Tab',
        '바뀌는 것 없음',
        '전역 포커스 표시가 보이고 가려지지 않음',
        '실제 Tab 이동과 눈으로 보는 수동 점검',
      ],
      [
        '알림',
        '화면을 보지 않는 사용자 · 상태가 바뀔 때',
        '활성화',
        '눌림 상태의 변화가 전달됨',
        '따로 완료 안내를 내지 않음',
        '실제 보조기술에서 확인. 하지 않았다면 미실행',
      ],
    ],
    after:
      '각 행의 마지막 칸은 19장의 검사 방법과 이어집니다. 이름과 상태는 규칙과 행동 검사로, 포커스 표시는 수동 점검으로, 알림은 실제 보조기술로 확인합니다. 검증 칸이 비어 있는 계약은 지켜졌는지 알 수 없습니다.',
  },
  en: {
    intro:
      'The user’s task is to mute notifications for S17, a fictional session, and the task of this page is to write what that button must hold so another team can implement and check it as written.',
    links: [
      'You operated and checked a button of the same principle as “Mute notification sound” in ',
      ' and as “Mute S17 notifications” in ',
      '.',
    ],
    predict: 'Predict first. Can the sentence “it must be operable by keyboard” be checked?',
    answer:
      'Hardly, as it stands. It does not say which key, what changes after pressing, or where focus stays. One row of a contract holds six things: who, when, with what input, what changes, where focus and notices stay, and how to verify it.',
    markupLabel: 'The markup the contract points at',
    caption: 'Contract for the Mute S17 notifications toggle',
    head: ['Item', 'Who, when', 'Input', 'What changes', 'Focus and notices', 'Verification'],
    rows: [
      [
        'Meaning',
        'Every user, always',
        '—',
        'A native button with type="button". It does not submit even inside a form',
        '—',
        'Found as a button when queried by role',
      ],
      [
        'Name',
        'Every user, in both states',
        '—',
        'The same “Mute S17 notifications”. It contains the visible text and shows the session',
        '—',
        'Found by the same name in both states; the name rule passes',
      ],
      [
        'State',
        'Every user, after pressing',
        'One activation',
        'aria-pressed goes false ↔ true, and the visible state text changes with it',
        'The state text stays beside the button',
        'Read the attribute and the text before and after pressing',
      ],
      [
        'Keyboard',
        'Keyboard users, while the button has focus',
        'Enter or Space',
        'It changes once per press',
        'Focus stays on the button',
        'Reach it by Tab, press each key, and confirm the count',
      ],
      [
        'Focus',
        'Keyboard users, when reaching and leaving',
        'Tab, Shift+Tab',
        'Nothing changes',
        'The global focus indicator is visible and not covered',
        'Real Tab movement and a manual check by eye',
      ],
      [
        'Notification',
        'Users not looking at the screen, when the state changes',
        'Activation',
        'The change of pressed state is conveyed',
        'No separate completion notice',
        'Confirm with real assistive technology; if not done, not run',
      ],
    ],
    after:
      'The last cell of each row connects to the check methods of chapter 19. Name and state are confirmed by rule and behavior checks, focus indication by manual review, and notification by real assistive technology. With an empty verification cell, you cannot know whether the contract held.',
  },
};

export const RowSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.row.id}>
      <DocH2 {...toc.row} />
      <p>{c.intro}</p>
      <p>
        {c.links[0]}
        <PageLink locale={locale} id="selection-controls" hash="settings-practice" />
        {c.links[1]}
        <PageLink locale={locale} id="behavior-tests" hash="path-practice" />
        {c.links[2]}
      </p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <CodeBlock label={c.markupLabel} code={markup} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
