import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '가상의 행사 신청 화면에 요구 넷이 있습니다. 모두 “버튼을 누르면 무언가 나타난다”로 적을 수 있지만, 세 질문에 답해 보면 서로 다른 것이 됩니다. 표의 선택은 이 예제의 결정이고, 근거가 달라지면 답도 달라집니다.',
    caption: '행사 신청 화면의 네 요구와 선택 (교육 예시)',
    head: ['요구', '본문으로 충분한가', '의미와 표시 방식', '모달 여부', '근거'],
    rows: [
      [
        '입장 조건을 짧게 설명한다',
        '자리가 있으면 본문 한 줄이 먼저. 꼭 알아야 하는 조건이면 띄우지 않는다',
        '설명(tooltip). 호버와 포커스에 뜬다',
        '모달 아님',
        '조작할 것이 없는 짧은 글이고, 읽는 동안 초점이 트리거를 떠나지 않는다',
      ],
      [
        '다른 항목도 보면서 필터를 조절한다',
        '충분하지 않다. 목록과 나란히 보여야 한다',
        '이름 있는 묶음. popover로 띄우고 밖을 누르면 닫힌다',
        '모달 아님',
        '배경을 막으면 목록을 보며 조절한다는 과업이 깨진다',
      ],
      [
        '독립된 작은 작업 창에서 메모를 쓴다',
        '충분하지 않다. 본문을 오가며 계속 열어 둔다',
        '대화상자. show()로 띄우고 직접 닫을 때까지 남는다',
        '모달 아님',
        '제목과 닫기를 가진 창이지만, 본문을 읽고 조작하는 일을 멈출 이유가 없다',
      ],
      [
        '선택한 신청을 삭제하기 전에 확인한다',
        '충분하지 않다. 답을 받아야 다음으로 갈 수 있다',
        '대화상자. showModal()로 띄운다',
        '모달',
        '답하기 전의 다른 조작은 뜻이 없고, 결과를 되돌리기 어렵다',
      ],
    ],
    after:
      '둘째와 셋째는 둘 다 모달이 아니지만 닫히는 조건이 다릅니다. 필터는 다른 곳을 누르면 닫히는 편이 자연스럽고, 메모 창은 본문을 눌러도 남아 있어야 합니다. 이 차이는 의미가 아니라 표시 방식의 답입니다.',
  },
  en: {
    intro:
      'A fictional event sign-up screen has four needs. Each can be written as “pressing a button shows something”, but answering the three questions makes them different things. The choices in the table are decisions of this example; if the reasons change, so do the answers.',
    caption: 'Four needs on the event sign-up screen and the choices (teaching example)',
    head: ['Need', 'Is page content enough', 'Semantics and presentation', 'Modality', 'Reason'],
    rows: [
      [
        'Briefly explain the entry conditions',
        'If there is room, one line in the page comes first. If the condition must be known, do not float it',
        'A description (tooltip), shown on hover and focus',
        'Not modal',
        'It is short text with nothing to operate, and focus does not leave the trigger while it is read',
      ],
      [
        'Adjust filters while looking at other items',
        'Not enough. It must be seen beside the list',
        'A named group, shown as a popover that closes on an outside press',
        'Not modal',
        'Blocking the background breaks the task of adjusting while looking at the list',
      ],
      [
        'Write a note in a small independent window',
        'Not enough. It stays open while going back and forth with the page',
        'A dialog, shown with show() and kept until closed directly',
        'Not modal',
        'It is a window with a title and a close control, but there is no reason to stop reading and operating the page',
      ],
      [
        'Confirm before deleting the selected application',
        'Not enough. An answer is needed before going on',
        'A dialog, shown with showModal()',
        'Modal',
        'Other actions mean nothing before the answer, and the result is hard to undo',
      ],
    ],
    after:
      'The second and third are both non-modal but close under different conditions. Filters naturally close when something else is pressed, while the note window must stay when the page is pressed. That difference is an answer about presentation, not semantics.',
  },
};

export const CasesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.cases.id}>
      <DocH2 {...toc.cases} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
