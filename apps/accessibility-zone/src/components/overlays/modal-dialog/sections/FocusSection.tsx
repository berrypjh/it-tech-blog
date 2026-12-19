import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      'showModal()은 열 때마다 초점을 창 안으로 옮깁니다. autofocus를 가진 후손이 있으면 그곳으로, 없으면 초점을 받을 수 있는 첫 후손으로 갑니다. 첫 후손이 늘 알맞은 자리는 아니어서, 내용에 따라 작성자가 autofocus로 자리를 고릅니다. 아래 기준은 APG의 권고이고, 표의 선택은 이 예제의 결정입니다.',
    caption: '세 모달의 처음 초점과 이유 (교육 예시)',
    head: ['모달', '처음 초점', '이유'],
    rows: [
      [
        '이름 수정 (입력 하나)',
        '이름 입력 칸',
        '열자마자 할 일이 입력이다. 가장 자주 쓰는 컨트롤에 둔다',
      ],
      [
        '참가 약관 (긴 안내)',
        'tabindex="-1"을 준 창 안의 제목',
        '첫 버튼에 두면 맨 아래로 가서 위의 글을 건너뛴다. 맨 위의 정적 요소에서 읽기 시작하게 한다',
      ],
      [
        '신청 삭제 (되돌릴 수 없음)',
        '취소 버튼',
        '습관적으로 Enter를 눌러도 지워지지 않는다. 가장 덜 위험한 조작에 둔다',
      ],
    ],
    pitfall: (
      <>
        <code>dialog</code> 요소 자체에는 <code>tabindex</code>를 주지 않습니다. HTML 표준이
        금지하는 조합입니다. 초점을 받을 자리가 필요하면 창 안의 제목 같은 정적 요소에{' '}
        <code>tabindex=&quot;-1&quot;</code>을 줍니다. 이 요소는 Tab 순서에는 들어가지 않습니다.
      </>
    ),
  },
  en: {
    intro:
      'showModal() moves focus into the window every time it opens: to a descendant with autofocus if there is one, otherwise to the first focusable descendant. The first descendant is not always the right place, so the author picks one with autofocus according to the content. The criteria below are APG advice, and the choices in the table are decisions of this example.',
    caption: 'Initial focus of the three modals and why (teaching example)',
    head: ['Modal', 'Initial focus', 'Why'],
    rows: [
      [
        'Edit name (one input)',
        'The name field',
        'The first thing to do on opening is to type. Put it on the control used most',
      ],
      [
        'Terms of participation (long guidance)',
        'The title inside the window, with tabindex="-1"',
        'On the first button, focus lands at the bottom and skips the text above. Start reading from a static element at the top',
      ],
      [
        'Delete application (cannot be undone)',
        'The cancel button',
        'Pressing Enter out of habit does not delete. Put it on the least destructive action',
      ],
    ],
    pitfall: (
      <>
        Do not put <code>tabindex</code> on the <code>dialog</code> element itself; the HTML
        standard forbids that combination. When a place to receive focus is needed, give{' '}
        <code>tabindex=&quot;-1&quot;</code> to a static element inside, such as the title. That
        element does not enter the Tab order.
      </>
    ),
  },
};

export const FocusSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.focus.id}>
      <DocH2 {...toc.focus} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
