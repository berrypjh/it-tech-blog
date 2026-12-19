import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 저시력 사용자가 화면을 키운 상태에서 S17 알림을 음소거하는 것입니다. “키운다”는 말에는 서로 다른 세 가지가 섞여 있습니다.',
    predict:
      '먼저 예상해 보세요. 창을 폭 320픽셀로 좁혀 본 것과, 폭 1280픽셀 창에서 400%로 확대한 것은 같은 화면일까요?',
    caption: '세 가지 조작과 점검하는 것',
    head: ['조작', '기준', '달라지는 것', '점검하는 것'],
    rows: [
      [
        '글자를 200%까지 키움',
        'WCAG 2.2의 1.4.4 Resize Text',
        '글자 크기. 브라우저의 기본 글자 크기에서 시작합니다',
        '내용과 기능이 사라지지 않는지. 라벨이 잘리거나 겹치지 않는지',
      ],
      [
        '폭 1280 CSS 픽셀 창에서 400% 확대',
        'WCAG 2.2의 1.4.10 Reflow. 폭 320 CSS 픽셀에 해당',
        '폭과 높이가 함께 줄어듭니다',
        '두 방향으로 스크롤하지 않고 읽고 조작할 수 있는지',
      ],
      [
        '창이나 개발자 도구로 폭만 320으로 줄임',
        '기준이 아닌 편의 수단',
        '폭만 줄고 높이는 그대로입니다',
        '배치를 빨리 훑어볼 때. 확대 점검을 대신하지 않습니다',
      ],
    ],
    answer:
      '같지 않습니다. Reflow의 해설 문서는 320 CSS 픽셀이 폭 1280 CSS 픽셀에서 시작해 400%로 확대한 것과 같다고 적습니다. 그런데 실제로 확대하면 높이도 4분의 1이 됩니다. 창만 좁히면 높이가 남아서, 고정된 머리말이 내용을 가리는 문제가 드러나지 않습니다.',
    scroll:
      '이 사이트는 본문이 문서 전체가 아니라 main 영역 안에서 스크롤됩니다. 그래서 확대한 상태에서는 main 안에 가로 스크롤이 생기는지, 그리고 Tab으로 간 버튼이 main 안에서 보이는 위치로 오는지를 봅니다.',
    exceptionTitle: '두 방향 배치가 필요한 콘텐츠',
    exception:
      'Reflow에는 쓰임이나 의미를 위해 두 방향 배치가 필요한 부분이라는 예외가 있습니다. 해설 문서는 지도와 도표 같은 이미지, 영상, 데이터 표를 예로 듭니다. 이 사이트의 넓은 표가 좁은 폭에서 가로로 스크롤되는 것은 이 예외에 해당할 수 있습니다. 예외는 그 표에만 적용되고, 표를 감싼 페이지 전체에는 적용되지 않습니다.',
    links: ['확대와 리플로의 원리는 ', ', 고정 영역에 가려지는 문제는 ', '에서 다뤘습니다.'],
  },
  en: {
    intro:
      'The task is for a low-vision user to mute S17 notifications with the screen enlarged. The word “enlarged” mixes three different things.',
    predict:
      'Predict first. Is a window narrowed to 320 pixels wide the same screen as a 1280-pixel-wide window zoomed to 400%?',
    caption: 'Three actions and what each checks',
    head: ['Action', 'Basis', 'What changes', 'What it checks'],
    rows: [
      [
        'Resize text up to 200%',
        '1.4.4 Resize Text in WCAG 2.2',
        'Text size. It starts from the browser’s default text size',
        'That no content or functionality is lost; that labels are not cut off or overlapping',
      ],
      [
        'Zoom to 400% in a window 1280 CSS pixels wide',
        '1.4.10 Reflow in WCAG 2.2; equivalent to a width of 320 CSS pixels',
        'Width and height both shrink',
        'That you can read and operate without scrolling in two dimensions',
      ],
      [
        'Shrink only the width to 320 with the window or developer tools',
        'A convenience, not a criterion',
        'Only the width shrinks; the height stays',
        'A quick look at layout. It does not replace a zoom check',
      ],
    ],
    answer:
      'They are not the same. The Understanding document for Reflow says 320 CSS pixels is equivalent to starting at 1280 CSS pixels wide and zooming to 400%. But when you really zoom, the height becomes a quarter too. Narrowing only the window leaves the height, so a fixed header covering the content does not show up.',
    scroll:
      'On this site the body scrolls inside the main area, not the whole document. So when zoomed, look at whether a horizontal scrollbar appears inside main, and whether a button reached by Tab comes to a visible position inside main.',
    exceptionTitle: 'Content that needs two-dimensional layout',
    exception:
      'Reflow has an exception for parts that require two-dimensional layout for usage or meaning. The Understanding document gives images such as maps and diagrams, video, and data tables as examples. A wide table on this site scrolling horizontally at a narrow width can fall under this exception. The exception applies only to that table, not to the whole page around it.',
    links: [
      'The principles of zoom and reflow were covered in ',
      ', and content covered by fixed areas in ',
      '.',
    ],
  },
};

export const ZoomSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.zoom.id}>
      <DocH2 {...toc.zoom} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.scroll}</p>
      <Callout variant="note" title={c.exceptionTitle}>
        {c.exception}
      </Callout>
      <p>
        {c.links[0]}
        <PageLink locale={locale} id="zoom-and-reflow" />
        {c.links[1]}
        <PageLink locale={locale} id="covered-content" />
        {c.links[2]}
      </p>
    </section>
  );
};
