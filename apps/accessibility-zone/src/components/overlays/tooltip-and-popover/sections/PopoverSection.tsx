import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<button type="button" popovertarget="entry-help">입장 조건 자세히</button>

<div id="entry-help" popover="auto" role="group" aria-labelledby="entry-help-title">
  <h3 id="entry-help-title">입장 조건</h3>
  <p>…</p>
  <a href="/venue">오시는 길</a>
  <button type="button" popovertarget="entry-help" popovertargetaction="hide">닫기</button>
</div>`,
  en: `<button type="button" popovertarget="entry-help">Entry conditions in detail</button>

<div id="entry-help" popover="auto" role="group" aria-labelledby="entry-help-title">
  <h3 id="entry-help-title">Entry conditions</h3>
  <p>…</p>
  <a href="/venue">Directions</a>
  <button type="button" popovertarget="entry-help" popovertargetaction="hide">Close</button>
</div>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        도움말 안에 링크나 버튼이 필요해지면 tooltip이 아닙니다. 호버로만 열리는 상자 안의 링크는
        키보드와 터치로 닿을 수 없습니다. 이런 도움말은 여는 버튼을 따로 두고, 누르면 열리게 합니다.
        HTML의 <code>popover</code> 속성과 <code>popovertarget</code>을 쓰면 여닫기와 닫히는 조건을
        브라우저가 맡습니다. <code>popover</code>는 표시 방식만 정하므로 역할과 이름은 따로 줍니다(
        <PageLink locale={locale} id="choosing-overlays" />
        ).
      </>
    ),
    label: '버튼으로 여는 popover',
    caption: 'popover="auto"에서 브라우저가 하는 일과 이 예제에서 확인할 것',
    head: ['상황', '일어나는 일'],
    rows: [
      ['버튼을 누른다', '열린다. 초점은 버튼에 그대로이고, 배경은 계속 조작할 수 있다'],
      [
        '버튼에서 Tab',
        'popover 안의 첫 링크로 들어간다. 끝에서 Tab을 누르면 버튼 다음 요소로 나온다',
      ],
      ['Escape', '닫힌다. 초점이 안에 있었다면 버튼으로 돌아온다'],
      [
        '바깥을 누르거나 터치한다',
        '닫힌다. 초점은 사용자가 누른 곳으로 간다. 버튼으로 되돌리지 않는다',
      ],
      ['버튼을 다시 누른다', '닫히고, 또 누르면 열린다'],
    ],
    after:
      '바깥을 눌러 닫았을 때 초점을 여는 버튼으로 끌어오면, 사용자가 방금 고른 입력 칸에서 초점을 빼앗게 됩니다. 닫히는 이유가 “다른 곳으로 갔다”일 때는 가던 길을 막지 않습니다. popover를 모르는 브라우저에서는 속성이 무시되어 내용이 본문에 그대로 보이고, 버튼은 아무 일도 하지 않습니다. 그래서 이 예제는 지원 여부를 확인해, 지원하지 않으면 버튼 없이 같은 내용을 본문에 보여 줍니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        Once help needs a link or a button inside, it is not a tooltip. A link inside a box that
        opens only on hover cannot be reached by keyboard or touch. Such help gets its own opening
        button and opens when pressed. With HTML’s <code>popover</code> attribute and{' '}
        <code>popovertarget</code>, the browser handles opening, closing, and the closing
        conditions. <code>popover</code> decides presentation only, so the role and the name are
        given separately (
        <PageLink locale={locale} id="choosing-overlays" />
        ).
      </>
    ),
    label: 'A popover opened by a button',
    caption: 'What the browser does for popover="auto" and what to check in this example',
    head: ['Situation', 'What happens'],
    rows: [
      ['Press the button', 'It opens. Focus stays on the button and the background stays operable'],
      [
        'Tab from the button',
        'Focus enters the first link in the popover. Tab at the end comes out to the element after the button',
      ],
      ['Escape', 'It closes. If focus was inside, it returns to the button'],
      [
        'Press or touch outside',
        'It closes. Focus goes where the user pressed; it is not pulled back to the button',
      ],
      ['Press the button again', 'It closes, and opens on the next press'],
    ],
    after:
      'Pulling focus back to the opening button after an outside press would take focus away from the field the user just chose. When the reason for closing is “went somewhere else”, do not block the way. In a browser that does not know popover, the attribute is ignored, the content shows in the page as is, and the button does nothing. So this example checks for support and, without it, shows the same content in the page with no button.',
  },
};

export const PopoverSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.popover.id}>
      <DocH2 {...toc.popover} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.label} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
