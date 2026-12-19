import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `// 응답을 처리한다. 화면이 기다리던 요청(owner)의 응답만 화면을 바꾼다
const respond = (state, label, ok) => {
  const request = state.pending.find((item) => item.label === label);
  const pending = state.pending.filter((item) => item !== request);
  const applied = request.generation === state.owner;

  // 무효가 된 요청: 기록만 남기고 확정값 · 초안 · 오류 · 안내를 건드리지 않는다
  if (!applied) return { ...state, pending, last: { label, ok, applied } };

  if (ok) {
    return { ...state, pending, owner: null, confirmed: request.value, fault: null,
      notice: { kind: 'confirmed', value: request.value } };
  }
  // 실패: 확정값은 그대로라 표시가 되돌아간다. 초안(draft)은 손대지 않는다
  return { ...state, pending, owner: null, fault: { kind: 'failed', value: request.value } };
};

// 표시 중인 값은 저장하지 않고 계산한다
const displayed = ownerRequest ? ownerRequest.value : state.confirmed;`,
  en: `// Handle a response. Only the response to the request the screen awaits (owner) changes the screen
const respond = (state, label, ok) => {
  const request = state.pending.find((item) => item.label === label);
  const pending = state.pending.filter((item) => item !== request);
  const applied = request.generation === state.owner;

  // Invalidated request: only log it; confirmed value, draft, error, and notice are untouched
  if (!applied) return { ...state, pending, last: { label, ok, applied } };

  if (ok) {
    return { ...state, pending, owner: null, confirmed: request.value, fault: null,
      notice: { kind: 'confirmed', value: request.value } };
  }
  // Failure: the confirmed value is unchanged, so the display goes back. The draft is not touched
  return { ...state, pending, owner: null, fault: { kind: 'failed', value: request.value } };
};

// The displayed value is computed, not stored
const displayed = ownerRequest ? ownerRequest.value : state.confirmed;`,
};

const content = {
  ko: {
    intro:
      '이 글의 정책은 한 문장입니다. 같은 회차에서 가장 최근에 보낸 유효한 요청 하나가 화면을 가집니다. 새 요청을 보내면 앞의 요청은 무효가 되고, 취소하거나 처음 상태로 돌려도 무효가 됩니다. 무효가 된 요청의 응답은 성공이든 실패든 화면을 바꾸지 않습니다.',
    caption: '사건마다 화면이 하는 일 (이 글의 정책)',
    head: ['사건', '확정값', '표시 중인 값', '초안', '오류와 안내'],
    rows: [
      ['새 값으로 저장', '그대로', '새 값 (예상)', '그대로', '앞의 오류 해제'],
      ['기다리던 요청 성공', '그 값으로', '그 값', '그대로', '확정 안내 한 번'],
      [
        '기다리던 요청 실패',
        '그대로',
        '확정값으로 복구',
        '그대로 (더 최근에 고쳤으면 그 값)',
        '입력에 연결된 오류와 재시도',
      ],
      ['무효가 된 요청의 성공 · 실패', '그대로', '그대로', '그대로', '없음. 기록에만 남음'],
      ['잘못된 값으로 저장', '그대로', '그대로', '그대로', '입력 오류. 요청 0건'],
      [
        '기다리는 요청과 같은 값으로 저장',
        '그대로',
        '그대로',
        '그대로',
        '이미 기다리는 중이라는 안내. 요청 0건',
      ],
      ['취소 · 처음 상태로', '그대로 · 15', '확정값', '그대로 · “15”', '기다리던 요청을 무효로'],
    ],
    codeLabel: '응답 처리의 핵심',
    reducer:
      '상태가 여러 조각이고 사건마다 함께 바뀌므로 reducer 하나에 모았습니다. 응답 순서는 타이머가 아니라 사용자가 누르는 버튼이 정합니다. 그래서 같은 순서를 몇 번이든 다시 만들 수 있습니다.',
    optimistic:
      'React의 useOptimistic은 Action이 진행되는 동안에만 낙관적 값을 보여 주고, 끝나면 넘겨받은 값으로 돌아가는 Hook입니다. 표시 중인 값을 만드는 부분을 대신할 수 있지만, 어느 응답이 유효한지 가리는 일과 서버의 중복 방지 · 버전 충돌 · 다시 조회를 대신해 주지는 않습니다.',
    calloutTitle: '취소는 화면의 약속입니다',
    callout:
      '“기다리는 요청 취소”는 화면이 그 응답을 더는 기다리지 않겠다는 뜻입니다. 이미 서버에 도착한 저장이 철회된다고 보장하지 않으므로, 버튼 옆 안내에도 그렇게 적습니다.',
  },
  en: {
    intro:
      'This page’s policy is one sentence. The single most recent valid request for the same session owns the screen. Sending a new request invalidates the earlier one, and so do canceling and resetting. The response to an invalidated request, success or failure, does not change the screen.',
    caption: 'What the screen does on each event (this page’s policy)',
    head: ['Event', 'Confirmed value', 'Displayed value', 'Draft', 'Error and notice'],
    rows: [
      [
        'Save with a new value',
        'Unchanged',
        'The new value (expected)',
        'Unchanged',
        'Earlier error cleared',
      ],
      [
        'The awaited request succeeds',
        'That value',
        'That value',
        'Unchanged',
        'One confirmation notice',
      ],
      [
        'The awaited request fails',
        'Unchanged',
        'Back to the confirmed value',
        'Unchanged (the newer edit, if any)',
        'Error connected to the field, and retry',
      ],
      [
        'An invalidated request succeeds or fails',
        'Unchanged',
        'Unchanged',
        'Unchanged',
        'None. Only logged',
      ],
      [
        'Save with an invalid value',
        'Unchanged',
        'Unchanged',
        'Unchanged',
        'Field error. 0 requests',
      ],
      [
        'Save with the same value as the awaited request',
        'Unchanged',
        'Unchanged',
        'Unchanged',
        'Notice that it is already awaited. 0 requests',
      ],
      [
        'Cancel, or reset',
        'Unchanged, or 15',
        'The confirmed value',
        'Unchanged, or “15”',
        'The awaited request is invalidated',
      ],
    ],
    codeLabel: 'The core of response handling',
    reducer:
      'The state has several pieces that change together on each event, so they are gathered in one reducer. The response order is set by the buttons the user presses, not by timers. So the same order can be reproduced any number of times.',
    optimistic:
      'React’s useOptimistic is a Hook that shows an optimistic value only while an Action is in progress and returns to the value passed in when it ends. It can replace the part that produces the displayed value, but it does not decide which response is valid, nor does it replace server-side duplicate prevention, version conflicts, or refetching.',
    calloutTitle: 'Cancel is a promise of the screen',
    callout:
      '“Cancel the awaited request” means the screen will no longer wait for that response. It does not guarantee that a save that already reached the server is undone, and the notice by the button says so.',
  },
};

export const PolicySection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.policy.id}>
      <DocH2 {...toc.policy} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <p>{c.reducer}</p>
      <p>{c.optimistic}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
