import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `const open = (row, button) => {
  const element = dialog.current;
  if (!element || element.open) return; // 아직 문서에 없거나 이미 열려 있으면 아무것도 하지 않는다
  invoker.current = button;             // 닫힌 뒤 돌아올 버튼
  element.returnValue = '';
  setEditing(row.id);
  element.showModal();
};

// 닫는 길은 모두 close(이유)를 거쳐 close 이벤트 하나로 모인다
<form onSubmit={(event) => { event.preventDefault(); if (valid) dialog.current.close('saved'); }}>
  <button type="submit">저장</button>
  <button type="button" onClick={() => dialog.current.close('cancel')}>취소</button>
  <button type="button" onClick={() => dialog.current.close('deleted')}>이 회차 삭제</button>
</form>

const onClose = () => {
  const why = dialog.current.returnValue || 'escape';
  if (why === 'saved') saveOnce();
  if (why === 'deleted') return removeAndMoveToNeighbor();
  // 브라우저가 이미 되돌렸으면 다시 옮기지 않는다
  if (document.activeElement !== invoker.current && invoker.current.isConnected) {
    invoker.current.focus();
  }
};`,
  en: `const open = (row, button) => {
  const element = dialog.current;
  if (!element || element.open) return; // do nothing if not in the document yet or already open
  invoker.current = button;             // the button to return to after closing
  element.returnValue = '';
  setEditing(row.id);
  element.showModal();
};

// Every way of closing goes through close(reason) and gathers into one close event
<form onSubmit={(event) => { event.preventDefault(); if (valid) dialog.current.close('saved'); }}>
  <button type="submit">Save</button>
  <button type="button" onClick={() => dialog.current.close('cancel')}>Cancel</button>
  <button type="button" onClick={() => dialog.current.close('deleted')}>Delete this session</button>
</form>

const onClose = () => {
  const why = dialog.current.returnValue || 'escape';
  if (why === 'saved') saveOnce();
  if (why === 'deleted') return removeAndMoveToNeighbor();
  // If the browser already returned focus, do not move it again
  if (document.activeElement !== invoker.current && invoker.current.isConnected) {
    invoker.current.focus();
  }
};`,
};

const content = {
  ko: {
    intro:
      '창은 이름 있는 네이티브 dialog로 그리고, 문서에 연결된 뒤에 showModal로 엽니다. HTML 표준에서 showModal은 문서에 연결되지 않은 dialog에 부르면 오류를 던지고, 이미 모달로 열려 있으면 아무것도 하지 않습니다. 열리면 문서의 나머지는 창에 가로막히고, 닫히면 브라우저가 열기 전에 초점이 있던 요소로 초점을 되돌립니다. 모달의 책임 전체는 ',
    introMid: '에서, 삭제와 지연 뒤의 복귀 정책은 ',
    introEnd: '에서 다뤘습니다. 여기서는 그 창이 Portal 안에 있을 때를 봅니다.',
    codeLabel: '여는 조건과 닫는 길 하나',
    caption: '닫는 경로마다 일어나는 일 (이 예제의 정책)',
    head: ['닫는 경로', '저장', '초점이 가는 곳'],
    rows: [
      ['Escape', '하지 않음', '호출한 “수정” 버튼'],
      ['취소 · 닫기 버튼', '하지 않음', '호출한 “수정” 버튼'],
      ['저장 (값이 유효함)', '한 번', '호출한 “수정” 버튼'],
      ['저장 (값이 유효하지 않음)', '하지 않음. 창이 열린 채', '오류가 연결된 입력'],
      ['이 회차 삭제', '하지 않음', '다음 회차의 버튼 → 이전 회차의 버튼 → “회차 추가”'],
    ],
    after:
      '저장은 close 이벤트에서 한 번만 합니다. 창 안의 폼 제출은 React 트리를 따라 목록 영역까지 올라가므로, 목록 영역의 핸들러가 같은 저장을 다시 하지 않게 합니다. 이 예제의 목록 영역은 올라온 횟수를 세기만 합니다.',
    calloutTitle: '앱 전체에 inert를 걸거나 Tab을 가두지 않습니다',
    callout:
      'showModal로 연 dialog는 브라우저가 배경을 가로막습니다. 여기에 앱 전체 inert나 직접 만든 Tab 순환을 더하면 설정 패널이나 다른 층까지 막히고, 닫을 때 풀지 못한 채 남을 수 있습니다.',
  },
  en: {
    intro:
      'The window is a named native dialog, opened with showModal after it is connected to the document. In the HTML standard, showModal throws when called on a dialog that is not connected, and does nothing when the dialog is already open as modal. Once open, the rest of the document is blocked by the window, and on closing the browser returns focus to the element that had it before opening. The full responsibilities of a modal were covered in ',
    introMid: ', and the return policy after deletion and delay in ',
    introEnd: '. Here you look at that window when it is inside a portal.',
    codeLabel: 'The condition for opening and one way of closing',
    caption: 'What happens for each closing path (this example’s policy)',
    head: ['Closing path', 'Save', 'Where focus goes'],
    rows: [
      ['Escape', 'Not done', 'The “Edit” button that opened it'],
      ['Cancel or Close button', 'Not done', 'The “Edit” button that opened it'],
      ['Save (valid value)', 'Once', 'The “Edit” button that opened it'],
      [
        'Save (invalid value)',
        'Not done; the window stays open',
        'The field the error is connected to',
      ],
      [
        'Delete this session',
        'Not done',
        'Next session’s button → previous session’s button → “Add a session”',
      ],
    ],
    after:
      'Saving happens once, in the close event. A form submission inside the window travels up the React tree to the list area, so make sure the list area’s handler does not save again. In this example the list area only counts what reached it.',
    calloutTitle: 'Do not put inert on the whole app or trap Tab',
    callout:
      'For a dialog opened with showModal, the browser blocks the background. Adding inert on the whole app or a hand-made Tab loop on top also blocks the settings panel and other layers, and can be left behind when closing.',
  },
};

export const DialogSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.dialog.id}>
      <DocH2 {...toc.dialog} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="modal-dialog" />
        {c.introMid}
        <PageLink locale={locale} id="focus-return-paths" />
        {c.introEnd}
      </p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
