import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `const remove = (id) => {
  const index = order.indexOf(id);
  // 지우기 전에 갈 곳을 정한다: 다음 행 → 이전 행 → “회차 추가” 버튼
  pending.current = order[index + 1] ?? order[index - 1] ?? 'add';
  setOrder(order.filter((item) => item !== id));
};

// 지워진 뒤(Effect)에, 정해 둔 곳으로 한 번만 옮긴다
useEffect(() => {
  const target = pending.current;
  pending.current = null;
  if (!target) return;
  const next = target === 'add' ? addButton.current : fieldOf(target);
  next?.focus();
}, [order]);`,
  en: `const remove = (id) => {
  const index = order.indexOf(id);
  // Decide where to go before removing: next row → previous row → the “Add a session” button
  pending.current = order[index + 1] ?? order[index - 1] ?? 'add';
  setOrder(order.filter((item) => item !== id));
};

// After the removal (Effect), move once to the place decided
useEffect(() => {
  const target = pending.current;
  pending.current = null;
  if (!target) return;
  const next = target === 'add' ? addButton.current : fieldOf(target);
  next?.focus();
}, [order]);`,
};

const content = {
  ko: {
    intro:
      '초점이 있던 요소가 문서에서 사라지면 초점은 갈 곳을 잃고, 키보드 사용자는 페이지 맨 위에서 다시 시작하게 될 수 있습니다. 그래서 지우기 전에 다음 자리를 정해 둡니다. 아래 순서는 React 문서가 정한 규칙이 아니라 이 예제가 고른 정책이고, 근거는 ',
    introEnd: '에서 다룬 복귀 순서와 같습니다.',
    codeLabel: '지우기 전에 갈 곳을 정하고, 지운 뒤에 한 번 옮기기',
    caption: '이 예제의 정책 (교육 예시)',
    head: ['상황', '초점이 가는 곳', '이유'],
    rows: [
      ['지운 행 뒤에 행이 있음', '다음 행의 입력', '읽던 방향을 그대로 이어 감'],
      ['지운 행이 마지막', '이전 행의 입력', '목록 안에 머묾'],
      ['행이 하나도 남지 않음', '“회차 추가” 버튼', '다음에 할 수 있는 일이 있는 곳'],
      [
        '편집 대상을 바꿔 초안을 비움',
        '누른 버튼에 그대로',
        '사용자가 고른 자리이고, 초안은 되돌릴 수 있게 보관',
      ],
    ],
    reset:
      '편집 대상을 바꾸면 key가 달라져 이전 초안이 사라집니다. 일부러 고른 초기화라도 사용자가 잃는 것이 있으므로, 비운 초안을 보관해 “비운 초안 되돌리기”로 되찾게 하고 무슨 일이 있었는지 글로 한 번 알립니다.',
    calloutTitle: '초점은 한 번만, 한 곳에서 옮깁니다',
    callout:
      '지우는 핸들러와 Effect가 각각 focus()를 부르면 초점이 두 번 움직입니다. 갈 곳을 정하는 일과 옮기는 일을 한 번씩만 하도록 한 자리에 모읍니다.',
  },
  en: {
    intro:
      'When the focused element leaves the document, focus has nowhere to go, and a keyboard user may have to start again from the top of the page. So decide the next place before removing. The order below is not a rule from the React documentation but the policy this example chose, and its basis is the return order covered in ',
    introEnd: '.',
    codeLabel: 'Decide where to go before removing, and move once after',
    caption: 'This example’s policy (teaching example)',
    head: ['Situation', 'Where focus goes', 'Why'],
    rows: [
      [
        'A row follows the removed one',
        'The field of the next row',
        'Carries on in the reading direction',
      ],
      ['The removed row was last', 'The field of the previous row', 'Stays inside the list'],
      ['No rows remain', 'The “Add a session” button', 'Where there is something to do next'],
      [
        'Switching the target clears a draft',
        'Stays on the pressed button',
        'The user chose that place, and the draft is kept so it can be restored',
      ],
    ],
    reset:
      'Switching the edit target changes the key, so the previous draft is gone. Even a deliberate reset costs the user something, so keep the cleared draft, let “Restore the cleared draft” bring it back, and say once in text what happened.',
    calloutTitle: 'Move focus once, from one place',
    callout:
      'If the remove handler and an Effect each call focus(), focus moves twice. Gather deciding where to go and moving into one place so each happens once.',
  },
};

export const RemovalSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.removal.id}>
      <DocH2 {...toc.removal} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="focus-return-paths" />
        {c.introEnd}
      </p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.reset}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
