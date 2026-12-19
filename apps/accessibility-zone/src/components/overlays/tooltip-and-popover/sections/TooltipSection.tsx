import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<button type="button" aria-describedby="entry-tip">입장권 받기</button>
<span role="tooltip" id="entry-tip" hidden>행사 시작 30분 전부터 입장합니다.</span>`,
  en: `<button type="button" aria-describedby="entry-tip">Get entry pass</button>
<span role="tooltip" id="entry-tip" hidden>Entry opens 30 minutes before the event.</span>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        <PageLink locale={locale} id="hover-focus-content" />의 도움말은 눌러서 고정할 수 있는 메모(
        <code>role=&quot;note&quot;</code>)였습니다. 여기서는 더 좁은 것을 만듭니다. tooltip은
        트리거를 설명하는 짧은 글이고, 초점을 받지 않으며, 안에 링크나 버튼을 두지 않습니다.
        트리거는 <code>aria-describedby</code>로 tooltip을 가리킵니다. 숨겨져 있어도 직접 가리킨
        요소의 글은 설명으로 계산되므로, 화면에 떠 있지 않을 때도 설명은 전달됩니다(
        <PageLink locale={locale} id="reference-edge-cases" />
        ).
      </>
    ),
    label: 'Tooltip과 트리거의 관계',
    caption: 'WCAG 1.4.13의 요구와 이 예제가 더 정한 것',
    head: ['항목', 'WCAG 1.4.13 (AA)', '이 예제의 결정'],
    rows: [
      [
        '적용 조건',
        '호버나 포커스를 받고 잃을 때 추가 내용이 나타나고 사라지는 경우',
        '키보드 포커스와 마우스 호버에서 열림. 터치에서는 열지 않음',
      ],
      [
        '닫기',
        '호버나 포커스를 옮기지 않고 닫는 수단. 입력 오류를 알리거나 다른 내용을 가리지 않으면 예외',
        'Escape. 초점은 트리거에 그대로',
      ],
      [
        '호버 가능',
        '호버로 열렸다면 포인터를 추가 내용 위로 옮겨도 사라지지 않음',
        '트리거와 틈 없이 붙여 포인터가 건너갈 수 있게 함',
      ],
      [
        '유지',
        '트리거를 벗어나거나, 사용자가 닫거나, 정보가 무효가 될 때까지 유지',
        '타이머로 닫지 않음',
      ],
      [
        '다시 열림',
        '기준에 없음',
        'Escape로 닫은 뒤에는 포인터와 초점이 모두 트리거를 떠났다가 돌아와야 열림',
      ],
    ],
    after: (
      <>
        APG의 Tooltip 패턴은 “작업 중이며 아직 태스크포스의 합의가 없다”고 스스로 밝히고 있습니다.
        이 페이지의 tooltip은 그 문서의 요지(역할, <code>aria-describedby</code>, 초점은 트리거에,
        Escape로 닫기)를 따르되, 확정된 패턴이 아니라 이 예제의 선택으로 읽습니다.
      </>
    ),
    pitfall: (
      <>
        터치 화면에는 호버가 없습니다. 길게 누르기는 브라우저와 운영체제가 다른 용도로 씁니다.
        그래서 tooltip에는 없어도 과업을 마칠 수 있는 보충 설명만 담고, 꼭 알아야 하는 내용은 본문에
        둡니다. 아래 실습도 같은 글을 본문에 함께 적어 두었습니다.
      </>
    ),
  },
  en: {
    intro: (locale: Locale) => (
      <>
        The help in <PageLink locale={locale} id="hover-focus-content" /> was a note (
        <code>role=&quot;note&quot;</code>) that could be pinned by pressing. Here we build
        something narrower. A tooltip is short text describing its trigger; it does not receive
        focus and holds no links or buttons. The trigger points to the tooltip with{' '}
        <code>aria-describedby</code>. Text of a directly referenced element counts as the
        description even when hidden, so the description is conveyed even while it is not shown (
        <PageLink locale={locale} id="reference-edge-cases" />
        ).
      </>
    ),
    label: 'The relationship between a tooltip and its trigger',
    caption: 'What WCAG 1.4.13 requires and what this example decides beyond it',
    head: ['Item', 'WCAG 1.4.13 (AA)', 'Decision of this example'],
    rows: [
      [
        'When it applies',
        'Where receiving and then removing hover or focus makes additional content appear and go away',
        'Opens on keyboard focus and mouse hover; not opened on touch',
      ],
      [
        'Dismissible',
        'A way to dismiss without moving hover or focus; excepted if it conveys an input error or does not obscure other content',
        'Escape, with focus staying on the trigger',
      ],
      [
        'Hoverable',
        'If hover opened it, the pointer can move over the additional content without it disappearing',
        'Placed against the trigger with no gap so the pointer can cross',
      ],
      [
        'Persistent',
        'Stays until the trigger is left, the user dismisses it, or the information is no longer valid',
        'Never closed by a timer',
      ],
      [
        'Reopening',
        'Not in the criterion',
        'After Escape, it opens again only after both pointer and focus leave the trigger and come back',
      ],
    ],
    after: (
      <>
        The APG Tooltip pattern itself states that it is work in progress and does not yet have task
        force consensus. The tooltip on this page follows the gist of that document (the role,{' '}
        <code>aria-describedby</code>, focus staying on the trigger, Escape to dismiss), read as a
        choice of this example and not as a settled pattern.
      </>
    ),
    pitfall: (
      <>
        Touch screens have no hover, and long press is used by browsers and operating systems for
        other things. So a tooltip holds only supplementary text the task can be finished without,
        and what must be known stays in the page. The exercise below also writes the same text in
        the page.
      </>
    ),
  },
};

export const TooltipSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.tooltip.id}>
      <DocH2 {...toc.tooltip} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.label} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
