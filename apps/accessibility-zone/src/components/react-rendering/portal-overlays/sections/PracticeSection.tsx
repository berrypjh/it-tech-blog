import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { PortalDialogDemo } from '../demos/PortalDialogDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '창은 목록 영역이 그리지만 실제 노드는 예제 끝의 host 안에 있습니다. 단계마다 먼저 예상한 뒤 관찰 값과 견주어 보세요.',
    steps: [
      '창을 열기 전에 관찰 값을 봅니다. dialog의 DOM 부모가 host인지, 목록 영역이 dialog를 포함하지 않는지, dialog가 하나인지 확인합니다.',
      '“S17 수정”을 누릅니다. 초점이 창 안의 “S17 좌석” 입력에 있는지, 배경의 버튼이 눌리지 않는지 봅니다.',
      'Escape로 닫습니다. 초점이 “S17 수정”으로 돌아왔는지, 저장 횟수가 0인지 확인합니다.',
      '다시 열어 좌석을 15로 고치고 Enter를 누릅니다. 저장 횟수가 1이고, 목록 영역까지 올라온 submit 횟수도 1인지 봅니다. 저장은 한 번뿐이어야 합니다.',
      '다시 열어 좌석을 지우고 “저장”을 누릅니다. 창이 열린 채 오류가 입력에 연결되고 저장 횟수가 그대로인지 확인한 뒤 “취소”로 닫습니다.',
      '“S18 수정”을 열고 “이 회차 삭제”를 누릅니다. 초점이 다음 회차의 수정 버튼으로 갔는지 봅니다.',
      '남은 회차도 차례로 삭제합니다. 마지막에는 초점이 “회차 추가” 버튼에 있는지 확인합니다.',
    ],
    vary: '바꿔 볼 조건: 테마와 글자 크기를 바꾼 뒤 창을 열어 host에서도 같은 설정이 적용되는지 보세요. 창을 연 채로 다른 페이지로 이동했다가 돌아와 다시 열어 봅니다.',
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '저장 횟수', '초점', 'dialog 수'],
    rows: [
      ['1. 열기 전', '0', '그대로', '1'],
      ['2. S17 수정', '0', '창 안의 “S17 좌석” 입력', '1'],
      ['3. Escape', '0', '“S17 수정”', '1'],
      ['4. 15로 저장', '1', '“S17 수정”', '1'],
      ['5. 빈 값 저장 뒤 취소', '1', '입력, 취소 뒤에는 “S17 수정”', '1'],
      ['6. S18 삭제', '1', '“S19 수정”', '1'],
      ['7. 모두 삭제', '1', '“회차 추가”', '1'],
    ],
  },
  en: {
    intro:
      'The list area renders the window, but the real node is inside the host at the end of the example. Predict at each step, then compare with the observed values.',
    steps: [
      'Look at the observed values before opening. Check that the dialog’s DOM parent is the host, that the list area does not contain the dialog, and that there is one dialog.',
      'Press “Edit S17”. See focus in the “S17 seats” field inside the window, and that background buttons cannot be pressed.',
      'Close with Escape. Check that focus is back on “Edit S17” and the save count is 0.',
      'Open again, change the seats to 15, and press Enter. See a save count of 1 and one submit that reached the list area. The save must happen only once.',
      'Open again, clear the seats, and press “Save”. Check that the window stays open with the error connected to the field and the save count unchanged, then close with “Cancel”.',
      'Open “Edit S18” and press “Delete this session”. See focus go to the next session’s edit button.',
      'Delete the remaining sessions in turn. Check that focus ends on the “Add a session” button.',
    ],
    vary: 'Conditions to change: switch theme and text size, then open the window and see the same settings apply at the host. Navigate to another page with the window open, come back, and open it again.',
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Save count', 'Focus', 'Dialogs'],
    rows: [
      ['1. Before opening', '0', 'Unchanged', '1'],
      ['2. Edit S17', '0', 'The “S17 seats” field in the window', '1'],
      ['3. Escape', '0', '“Edit S17”', '1'],
      ['4. Save as 15', '1', '“Edit S17”', '1'],
      ['5. Save empty, then cancel', '1', 'The field; “Edit S17” after cancel', '1'],
      ['6. Delete S18', '1', '“Edit S19”', '1'],
      ['7. Delete all', '1', '“Add a session”', '1'],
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
      <PortalDialogDemo />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
