import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { FocusLifetimeDemo } from '../demos/FocusLifetimeDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '목록의 각 줄은 같은 key로 다시 그리고, 아래의 설명 편집기는 편집 대상이 바뀌면 key를 바꿔 새로 만듭니다. 단계마다 먼저 예상한 뒤 관찰 값과 견주어 보세요.',
    steps: [
      'S17 메모에 “접근성 점검”을 적고 “순서 뒤집기”를 누릅니다. 글이 S17 줄에 남고, 초점이 누른 버튼에 있는지 봅니다.',
      '“1.5초 뒤 순서 뒤집기”를 누르고 바로 S17 메모를 눌러 글자 사이에 커서를 둡니다. 순서가 뒤집힌 뒤에도 값 · 선택 범위 · 초점이 S17 메모에 있는지, “마지막 초점 처리”가 무엇인지 확인합니다.',
      '다시 “1.5초 뒤 순서 뒤집기”를 누르고 이번에는 버튼에 그대로 있습니다. 초점이 입력으로 끌려가지 않는지 봅니다.',
      '“S17 행 지우기”를 누릅니다. 초점이 다음 행의 입력으로 가는지, 다음 행이 없으면 이전 행으로 가는지 확인합니다.',
      '남은 행을 모두 지웁니다. 마지막에는 초점이 “회차 추가” 버튼에 있는지 봅니다.',
      'S17 설명에 글을 적고 “S18 설명 편집”을 누릅니다. 입력이 비고 알림 글이 나오는지 본 뒤 “비운 초안 되돌리기”로 되찾습니다.',
    ],
    vary: '바꿔 볼 조건: 다른 브라우저에서 2단계를 반복해 “마지막 초점 처리”가 같은지 견주어 보세요. 한글을 조합하는 도중이나 화면 낭독기를 켠 상태에서 목록이 바뀔 때의 동작은 이 페이지가 확인하지 않으므로 실제 환경에서 따로 봅니다.',
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '값', '초점', '마지막 초점 처리'],
    rows: [
      ['1. 순서 뒤집기', 'S17 메모에 남음', '“순서 뒤집기” 버튼', '입력 밖이라 옮기지 않음'],
      [
        '2. 입력 중 늦은 갱신',
        'S17 메모에 남음',
        'S17 메모',
        '초점이 남음, 또는 놓친 초점을 되돌림',
      ],
      ['3. 버튼에 머문 채 늦은 갱신', '그대로', '누른 버튼', '입력 밖이라 옮기지 않음'],
      [
        '4. 행 지우기',
        '지운 행의 값은 사라짐',
        '다음 행, 없으면 이전 행의 입력',
        '다음 또는 이전 행으로 옮김',
      ],
      ['5. 모두 지우기', '없음', '“회차 추가” 버튼', '“회차 추가” 버튼으로 옮김'],
      ['6. 대상 바꾸고 되돌리기', '비워졌다가 되돌아옴', '누른 버튼', '바뀌지 않음'],
    ],
  },
  en: {
    intro:
      'Each row of the list is re-rendered with the same key, and the description editor below is recreated with a new key when the target changes. Predict at each step, then compare with the observed values.',
    steps: [
      'Type “accessibility check” into the S17 note and press “Reverse order”. See the text stay on the S17 row with focus on the button you pressed.',
      'Press “Reverse order after 1.5 seconds” and immediately click into the S17 note, placing the caret between letters. After the order reverses, check that the value, selection range, and focus are still in the S17 note, and what “Last focus handling” says.',
      'Press “Reverse order after 1.5 seconds” again and stay on the button this time. See that focus is not pulled into a field.',
      'Press “Remove the S17 row”. Check that focus goes to the field of the next row, or the previous row when there is no next.',
      'Remove every remaining row. See focus end on the “Add a session” button.',
      'Type into S17 description and press “Edit S18 description”. See the field empty and a notice appear, then bring it back with “Restore the cleared draft”.',
    ],
    vary: 'Conditions to change: repeat step 2 in another browser and compare “Last focus handling”. This page does not check what happens when the list changes in the middle of composing text with an input method or with a screen reader running, so look at those in a real environment.',
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Value', 'Focus', 'Last focus handling'],
    rows: [
      [
        '1. Reverse order',
        'Stays in the S17 note',
        'The “Reverse order” button',
        'Outside the fields, so not moved',
      ],
      [
        '2. Late update while typing',
        'Stays in the S17 note',
        'The S17 note',
        'Focus stayed, or dropped focus was returned',
      ],
      [
        '3. Late update while on the button',
        'Unchanged',
        'The pressed button',
        'Outside the fields, so not moved',
      ],
      [
        '4. Remove a row',
        'The removed row’s value is gone',
        'The next row’s field, or the previous',
        'Moved to the next or previous row',
      ],
      [
        '5. Remove all',
        'None',
        'The “Add a session” button',
        'Moved to the “Add a session” button',
      ],
      ['6. Switch target and restore', 'Cleared, then back', 'The pressed button', 'Unchanged'],
    ],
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
      <FocusLifetimeDemo />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
