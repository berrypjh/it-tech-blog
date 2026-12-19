import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = `const target = document.getElementById(nextRowButtonId ?? previousRowButtonId ?? addButtonId);
target?.focus();

// focus()를 불렀다고 도착한 것이 아니다 · calling focus() is not arriving
const arrived = target !== null && document.activeElement === target;`;

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        모달을 닫으면 브라우저는 그 모달을 열기 전에 초점이 있던 요소로 초점을 돌려보냅니다. 모달
        안에서 모달을 열었다면 Escape 한 번은 맨 위 창 하나만 닫고, 초점은 그 창을 연 요소로 갑니다.
        이 동작은 브라우저가 하므로 페이지가 Escape를 따로 들을 필요가 없습니다. 문서와 바깥 창과
        안쪽 창이 저마다 Escape를 처리하면 한 번 누른 키에 창이 여러 겹 닫힙니다. 작성자가 정할 것은
        브라우저가 돌려보낼 요소가 사라진 경우입니다(
        <PageLink locale={locale} id="focus-after-changes" />
        ).
      </>
    ),
    caption: '닫힌 이유와 초점의 도착지 (이 예제의 정책)',
    head: ['닫힌 층과 이유', '도착지', '누가 옮기는가'],
    rows: [
      ['안쪽 삭제 확인을 취소 · Escape', '바깥 수정 창의 “이 신청 삭제” 버튼', '브라우저'],
      ['바깥 수정 창을 닫기 · Escape · 저장 완료', '목록에서 그 창을 연 “수정” 버튼', '브라우저'],
      [
        '삭제를 확인해 그 행이 사라짐',
        '다음 행의 수정 버튼 → 없으면 이전 행 → 목록이 비면 “신청 추가” 버튼',
        '작성자',
      ],
      ['이전 창의 저장이 늦게 끝남', '옮기지 않음', '아무도'],
    ],
    label: '도착지를 정하고 도착을 확인하는 코드',
    pitfall: (
      <>
        사라진 요소, 숨긴 요소, 비활성 요소, <code>inert</code> 안의 요소에 <code>focus()</code>를
        불러도 오류는 나지 않습니다. 초점만 옮겨지지 않습니다. 그래서 호출한 것으로 끝내지 않고{' '}
        <code>document.activeElement</code>가 그 요소인지 확인합니다.
      </>
    ),
    after:
      '목록이 비었을 때의 도착지는 계속 쓸 수 있는 요소여야 합니다. 이 예제에서는 목록이 비어도 남아 있는 “신청 추가” 버튼입니다. 삭제 뒤 무엇이 남는지는 화면마다 다르므로 순서는 제품이 정합니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        When a modal closes, the browser sends focus back to the element that had it before the
        modal opened. If a modal was opened from inside a modal, one Escape closes only the top
        window and focus goes to the element that opened that window. The browser does this, so the
        page does not need to listen for Escape. If the document, the outer window, and the inner
        window each handle Escape, one key press closes several layers. What the author decides is
        the case where the element the browser would return to is gone (
        <PageLink locale={locale} id="focus-after-changes" />
        ).
      </>
    ),
    caption: 'Reason for closing and where focus arrives (policy of this example)',
    head: ['Layer closed and why', 'Destination', 'Who moves it'],
    rows: [
      [
        'Inner delete confirmation: cancel or Escape',
        'The “Delete this application” button in the outer edit window',
        'Browser',
      ],
      [
        'Outer edit window: close, Escape, or save completed',
        'The “Edit” button in the list that opened it',
        'Browser',
      ],
      [
        'Delete confirmed and that row is gone',
        'The edit button of the next row, else the previous row, else “Add application” when the list is empty',
        'Author',
      ],
      ['A save from an earlier window finishes late', 'Not moved', 'No one'],
    ],
    label: 'Code that sets a destination and checks arrival',
    pitfall: (
      <>
        Calling <code>focus()</code> on an element that is gone, hidden, disabled, or inside{' '}
        <code>inert</code> throws no error; focus simply does not move. So do not stop at the call:
        check that <code>document.activeElement</code> is that element.
      </>
    ),
    after:
      'The destination when the list is empty has to be an element that can still be used. Here it is the “Add application” button, which remains when the list is empty. What remains after deletion differs by screen, so the product decides the order.',
  },
};

export const RulesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.rules.id}>
      <DocH2 {...toc.rules} />
      <p>{c.intro(locale)}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.label} code={code} tone="good" />
      <Callout variant="pitfall">{c.pitfall}</Callout>
      <p>{c.after}</p>
    </section>
  );
};
