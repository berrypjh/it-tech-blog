import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const bad = {
  ko: `<!-- 확대를 막는다 -->
<meta name="viewport"
      content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">`,
  en: `<!-- Blocks zoom -->
<meta name="viewport"
      content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">`,
};

const good = {
  ko: `<!-- 폭만 기기에 맞추고 확대는 사용자에게 둔다 -->
<meta name="viewport" content="width=device-width, initial-scale=1">`,
  en: `<!-- Fits only the width to the device and leaves zoom to the user -->
<meta name="viewport" content="width=device-width, initial-scale=1">`,
};

const content = {
  ko: {
    before: '확대와 리플로의 기준은 ',
    middle: '에서, 고정 영역이 초점을 가리는 문제는 ',
    after:
      '에서 다뤘습니다. 여기서는 모바일에서 한 가지를 더합니다. 손가락으로 벌려 확대하는 동작을 페이지가 막지 않아야 하고, 확대하거나 키보드가 올라와 보이는 영역이 줄어도 지금 입력하는 칸과 완료 버튼에 닿을 수 있어야 합니다.',
    badLabel: '피할 코드: 확대 막기',
    goodLabel: '확대를 막지 않는 viewport',
    values:
      '보이는 영역이 얼마나 줄었는지는 몇 가지 값으로 읽을 수 있습니다. 다만 값마다 말해 주는 것이 다르고, 어느 값도 “키보드가 떠 있다”를 직접 알려 주지 않습니다.',
    caption: '읽을 수 있는 값과 그 한계',
    head: ['값', '뜻', '한계'],
    rows: [
      [
        '스크롤 영역의 clientHeight · scrollTop',
        '본문을 스크롤하는 요소의 보이는 높이와 스크롤 위치. 이 사이트에서는 main 요소',
        '스크롤 소유자가 문서인지 다른 요소인지 먼저 확인해야 함',
      ],
      [
        'window.innerWidth · innerHeight',
        '레이아웃 뷰포트의 크기',
        '확대나 키보드로 달라지는지는 브라우저마다 다름',
      ],
      [
        'visualViewport.height · scale',
        '지금 실제로 보이는 영역의 높이와 손가락 확대 배율',
        '지원하지 않는 브라우저에서는 읽을 수 없어 미확인으로 적음',
      ],
    ],
    calloutTitle: '높이가 줄었다고 키보드가 떴다고 단정하지 않습니다',
    callout:
      '보이는 높이는 화면을 돌려도, 확대해도, 브라우저의 주소 표시줄이 나타나도 줄어듭니다. 그래서 높이 변화에 맞춰 초점을 옮기거나 화면을 다시 배치하지 않고, 초점을 받은 칸이 스크롤 영역 안에서 보이도록 여유(scroll-padding)를 두는 쪽을 택합니다.',
  },
  en: {
    before: 'The criteria for zoom and reflow were covered in ',
    middle: ', and fixed areas covering focus in ',
    after:
      '. Here mobile adds one thing. The page must not block pinch zoom, and when zooming or a keyboard shrinks the visible area, the field being typed in and the finish button must still be reachable.',
    badLabel: 'Code to avoid: blocking zoom',
    goodLabel: 'A viewport that does not block zoom',
    values:
      'How much the visible area shrank can be read from a few values. Each tells a different thing, though, and none of them tells you directly that “a keyboard is showing”.',
    caption: 'Readable values and their limits',
    head: ['Value', 'Meaning', 'Limit'],
    rows: [
      [
        'clientHeight and scrollTop of the scroll area',
        'The visible height and scroll position of the element that scrolls the content; on this site, the main element',
        'First confirm whether the scroll owner is the document or another element',
      ],
      [
        'window.innerWidth and innerHeight',
        'The size of the layout viewport',
        'Whether zoom or a keyboard changes it differs by browser',
      ],
      [
        'visualViewport.height and scale',
        'The height of the area actually visible now and the pinch zoom factor',
        'Unreadable where unsupported, so record it as not checked',
      ],
    ],
    calloutTitle: 'A smaller height does not prove a keyboard is showing',
    callout:
      'The visible height also shrinks when the screen rotates, when zoomed, and when the browser’s address bar appears. So do not move focus or rearrange the screen on height changes; instead leave room (scroll-padding) so the focused field stays visible inside the scroll area.',
  },
};

export const ZoomSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.zoom.id}>
      <DocH2 {...toc.zoom} />
      <p>
        {c.before}
        <PageLink locale={locale} id="zoom-and-reflow" />
        {c.middle}
        <PageLink locale={locale} id="covered-content" />
        {c.after}
      </p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <p>{c.values}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
