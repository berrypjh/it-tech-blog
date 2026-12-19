import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `| 항목 | 내용 |
| --- | --- |
| 과업 · 사용 문맥 | |
| props와 금지 조합 | |
| 상태 전이 · 키 · 포커스 · 안내 | |
| 토큰과 번역 | |
| 렌더된 마크업 | |
| 책임 (제공자 · 소비자 · 디자인 · 콘텐츠 · 개발 · QA) | |
| 지원 조합 · 미확인 · 예외 | |
| 검사와 변경 시점 | |
| 변경 제안과 판정 | |`,
  en: `| Item | Content |
| --- | --- |
| Task, usage context | |
| Props and forbidden combinations | |
| State transitions, keys, focus, notices | |
| Tokens and translation | |
| Rendered markup | |
| Responsibility (provider, consumer, design, content, development, QA) | |
| Supported combinations, unknowns, exceptions | |
| Checks and when to run them on change | |
| Proposed change and judgment | |`,
};

const content = {
  ko: {
    intro: [
      '20장의 내용을 하나의 계약서로 묶습니다. 대상은 ',
      '의 두 소비 화면입니다. 개인 설정의 “알림 음소거” 하나와, 회차 목록의 “S17 알림 음소거” · “S18 알림 음소거”입니다. 모두 가상의 화면입니다.',
    ],
    proposal:
      '변경 제안이 하나 들어왔습니다. “두 화면에서 보이는 회차명을 없애고 음소거 아이콘만 남긴다.”',
    predict:
      '먼저 예상해 보세요. 이 변경은 두 화면에 같은 영향을 줄까요? 아래 빈 계약서를 복사해 직접 채운 뒤 풀이와 견주세요.',
    blankLabel: '빈 계약서 (복사해서 쓰기)',
    solutionTitle: '풀이: 채운 계약서',
    solutionNote:
      '아래는 한 가지 예시 답입니다. 정책이 다르면 내용도 달라집니다. 검사 칸의 “미실행”은 이 페이지가 그 검사를 실행하지 않았다는 뜻입니다.',
    caption: 'S17 음소거 계약서 (예시 풀이)',
    head: ['항목', '내용'],
    rows: [
      [
        '과업 · 사용 문맥',
        '개인 설정: 이 기기의 모든 알림을 음소거. 회차 목록: 회차마다 따로 음소거하고 저장',
      ],
      [
        'props와 금지 조합',
        'label(필수, 보이는 글자), pressed, onPressedChange, unavailable, description. 금지: 상태에 따라 바뀌는 label, 이름 · 역할 · 이벤트를 덮는 속성 전개, 제어형과 비제어형 혼용',
      ],
      [
        '상태 전이 · 키 · 포커스 · 안내',
        'Enter · Space 한 번에 한 번. 목록은 저장 성공 때만 확정 상태가 바뀜. 대기 중 중복 요청 차단. 초점은 누른 토글에 남고, 사라지는 컨트롤에 있던 초점은 같은 항목의 토글로. 실패와 완료만 상태 안내로 알림',
      ],
      [
        '토큰과 번역',
        '색은 --ds-* 토큰, 포커스는 전역 규칙 하나, 최소 높이 2.75rem. 이름은 한국어 “S17 알림 음소거”, 영어 “Mute S17 notifications”. 회차가 이름에 들어감',
      ],
      [
        '렌더된 마크업',
        'button type="button", aria-pressed, 대기 중 aria-disabled="true", 설명은 aria-describedby로 연결',
      ],
      [
        '책임',
        '제공자: 역할 · 상태 · 키 · 초점. 소비자: 넘기는 이름과 문맥. 디자인: 이름이 보이는 배치와 상태별 모양. 콘텐츠: 이름 규칙과 번역. QA: 수동 점검과 실제 보조기술',
      ],
      [
        '지원 조합 · 미확인 · 예외',
        '지원: 키보드와 포인터, 두 테마, 두 언어. 미확인: 화면 낭독기와 음성 입력의 실제 결과, 강제 색. 예외: 없음',
      ],
      [
        '검사와 변경 시점',
        '단위: 상태 전이 (컴포넌트 변경 때). 스토리: 변형별 이름과 눌림 상태 (컴포넌트 변경 때). 소비 E2E: 두 화면의 키보드 경로와 다른 항목 불변 (화면과 공용 패키지 변경 때). 수동: 포커스 표시 · 대비 · 320픽셀 (배포 전). 실제 보조기술: 지원 조합 (배포 전, 미실행)',
      ],
      [
        '변경 제안과 판정',
        '개인 설정: 조건부 가능. 목록: 그대로는 불가. 아래 영향표와 보완안 참고',
      ],
    ],
    impactTitle: '변경 제안의 영향',
    impactCaption: '“회차명을 없애고 아이콘만 남긴다”의 영향표',
    impactHead: ['소비 화면', '바뀌는 것', '라이트 · 다크', '한국어 · 영어', '판정'],
    impact: [
      [
        '개인 설정 (토글 하나)',
        '보이는 글자가 사라짐. 영역 제목이 문맥을 줌',
        '아이콘이 배경과 구별되는지 두 테마에서 따로 확인',
        '숨은 이름의 번역이 두 언어에 모두 있어야 함',
        '조건부 가능. 이름을 유지하고 아이콘 대비와 번역을 확인한 뒤',
      ],
      [
        '회차 목록 (S17 · S18)',
        '같은 아이콘이 둘. 보이는 것으로는 어느 회차인지 알 수 없음',
        '같음',
        '같음',
        '그대로는 불가. 대상을 식별할 수 없음',
      ],
    ],
    judgment:
      '판단의 기준은 “같은 이름이 둘이면 위반이다”가 아닙니다. 같은 이름이 여럿인 것 자체를 WCAG의 위반으로 단정할 수 없습니다. 계약이 묻는 것은 “사용자가 대상을 식별할 수 있는가”입니다. 개인 설정에는 토글이 하나라서 영역 제목만으로 식별됩니다. 목록에서는 행마다 무엇의 음소거인지가 보이거나 전달되어야 합니다.',
    remedyCaption: '목록 화면의 보완안과 확인할 것',
    remedyHead: ['보완안', '복원되는 문맥', '확인할 것', '상태'],
    remedy: [
      [
        '행에 회차명을 글로 남기고 버튼은 아이콘으로',
        '보는 사용자는 같은 행의 글로 식별',
        '버튼의 이름에 회차가 들어가는지. 확대했을 때 글과 버튼이 같은 행에 남는지',
        '미실행',
      ],
      [
        '버튼의 이름을 “S17 알림 음소거”로 유지',
        '화면 낭독기 사용자가 버튼만 훑어도 식별',
        '실제 화면 낭독기에서 두 버튼이 구별되어 전달되는지',
        '미실행',
      ],
      [
        '음성 입력을 위한 보이는 단서',
        '보이는 글로 대상을 지목',
        '보이는 회차명으로 그 행의 버튼을 지목할 수 있는지',
        '미실행',
      ],
      [
        '키보드',
        '초점이 어느 행에 있는지 보임',
        'Tab으로 이동하며 초점 표시와 행의 글이 함께 보이는지',
        '미실행',
      ],
    ],
    after:
      '세 표의 상태 칸은 모두 미실행입니다. 이 페이지는 판정의 틀을 주고, 실제 결과는 변경을 구현한 화면에서 담당자가 채웁니다. 바꿔 볼 조건: 목록에 회차가 하나만 남았을 때, 그리고 회차명이 아주 긴 영어일 때 같은 판정이 나오는지 생각해 보세요.',
  },
  en: {
    intro: [
      'Bundle chapter 20 into one contract. The targets are the two consumer screens of ',
      ': the single “Mute notifications” in the personal setting, and “Mute S17 notifications” and “Mute S18 notifications” in the session list. All are fictional screens.',
    ],
    proposal:
      'A change has been proposed: “On both screens remove the visible session name and leave only the mute icon.”',
    predict:
      'Predict first. Does this change affect both screens the same way? Copy the blank contract below, fill it in yourself, and then compare with the solution.',
    blankLabel: 'Blank contract (copy and use)',
    solutionTitle: 'Solution: the filled-in contract',
    solutionNote:
      'Below is one example answer. A different policy gives different content. “Not run” in a check cell means this page did not run that check.',
    caption: 'S17 mute contract (example solution)',
    head: ['Item', 'Content'],
    rows: [
      [
        'Task, usage context',
        'Personal setting: mute all notifications on this device. Session list: mute each session separately and save',
      ],
      [
        'Props and forbidden combinations',
        'label (required, visible text), pressed, onPressedChange, unavailable, description. Forbidden: a label that changes with state, attribute spreading that overrides name, role, or events, mixing controlled and uncontrolled',
      ],
      [
        'State transitions, keys, focus, notices',
        'Enter or Space changes once per press. In the list the confirmed state changes only when saving succeeds. Duplicate requests are blocked while waiting. Focus stays on the pressed toggle, and focus on a disappearing control goes to the toggle of the same item. Only failure and completion are announced as status',
      ],
      [
        'Tokens and translation',
        'Colors from --ds-* tokens, one global focus rule, minimum height 2.75rem. The name is “S17 알림 음소거” in Korean and “Mute S17 notifications” in English. The session is part of the name',
      ],
      [
        'Rendered markup',
        'button type="button", aria-pressed, aria-disabled="true" while waiting, description wired by aria-describedby',
      ],
      [
        'Responsibility',
        'Provider: role, state, keys, focus. Consumer: the name and context passed. Design: layout where the name is visible and appearance per state. Content: naming rule and translation. QA: manual checks and real assistive technology',
      ],
      [
        'Supported combinations, unknowns, exceptions',
        'Supported: keyboard and pointer, both themes, both languages. Unknown: real results in screen readers and voice input, forced colors. Exceptions: none',
      ],
      [
        'Checks and when to run them on change',
        'Unit: state transitions (on component change). Story: name and pressed state per variant (on component change). Consumer E2E: keyboard path on both screens and other items unchanged (on screen and shared package change). Manual: focus indication, contrast, 320 pixels (before release). Real assistive technology: supported combinations (before release, not run)',
      ],
      [
        'Proposed change and judgment',
        'Personal setting: possible with conditions. List: not possible as is. See the impact table and remedies below',
      ],
    ],
    impactTitle: 'Impact of the proposed change',
    impactCaption: 'Impact table for “remove the session name and leave only the icon”',
    impactHead: ['Consumer screen', 'What changes', 'Light, dark', 'Korean, English', 'Judgment'],
    impact: [
      [
        'Personal setting (one toggle)',
        'The visible text disappears. The region title gives context',
        'Confirm separately in both themes that the icon is distinguishable from the background',
        'The translation of the hidden name must exist in both languages',
        'Possible with conditions: after keeping the name and confirming icon contrast and translation',
      ],
      [
        'Session list (S17, S18)',
        'Two identical icons. From what is visible you cannot tell which session',
        'Same',
        'Same',
        'Not possible as is. The target cannot be identified',
      ],
    ],
    judgment:
      'The criterion is not “two identical names are a violation”. Several identical names cannot in themselves be concluded to be a WCAG violation. What the contract asks is “can the user identify the target”. The personal setting has one toggle, so the region title alone identifies it. In the list, what each row mutes must be visible or conveyed.',
    remedyCaption: 'Remedies for the list screen and what to confirm',
    remedyHead: ['Remedy', 'Context restored', 'What to confirm', 'Status'],
    remedy: [
      [
        'Keep the session name as text in the row and make the button an icon',
        'Sighted users identify it by the text in the same row',
        'Whether the session is in the button’s name. Whether text and button stay in the same row when zoomed',
        'Not run',
      ],
      [
        'Keep the button’s name as “Mute S17 notifications”',
        'Screen reader users identify it even when skimming buttons only',
        'Whether the two buttons are conveyed distinctly in a real screen reader',
        'Not run',
      ],
      [
        'A visible cue for voice input',
        'The target is addressed by visible text',
        'Whether the button of a row can be addressed by its visible session name',
        'Not run',
      ],
      [
        'Keyboard',
        'Which row has focus is visible',
        'Whether the focus indicator and the row text are visible together while moving by Tab',
        'Not run',
      ],
    ],
    after:
      'Every status cell in the three tables is not run. This page gives the frame for judgment, and the real results are filled in by the owner on the screen that implements the change. Conditions to change: think about whether the judgment is the same when only one session remains in the list, and when the session name is very long English.',
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>
        {c.intro[0]}
        <PageLink locale={locale} id="component-api-defaults" hash="api-practice" />
        {c.intro[1]}
      </p>
      <p>{c.proposal}</p>
      <p>{c.predict}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <DocH3>{c.solutionTitle}</DocH3>
      <p>{c.solutionNote}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <DocH3>{c.impactTitle}</DocH3>
      <DocTable caption={c.impactCaption} head={c.impactHead} rows={c.impact} />
      <p>{c.judgment}</p>
      <DocTable caption={c.remedyCaption} head={c.remedyHead} rows={c.remedy} />
      <p>{c.after}</p>
    </section>
  );
};
