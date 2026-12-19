import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `// next.js v16.1.7 app-router-announcer.tsx의 요지 (원문을 줄여 옮긴 것)
let currentTitle = '';
if (document.title) {
  currentTitle = document.title;
} else {
  const pageHeader = document.querySelector('h1');
  if (pageHeader) currentTitle = pageHeader.innerText || pageHeader.textContent || '';
}

// 첫 로드는 알리지 않고, 이전과 달라졌을 때만 알린다
if (previousTitle.current !== undefined && previousTitle.current !== currentTitle) {
  setRouteAnnouncement(currentTitle);
}
previousTitle.current = currentTitle;`,
  en: `// The gist of next.js v16.1.7 app-router-announcer.tsx (condensed from the source)
let currentTitle = '';
if (document.title) {
  currentTitle = document.title;
} else {
  const pageHeader = document.querySelector('h1');
  if (pageHeader) currentTitle = pageHeader.innerText || pageHeader.textContent || '';
}

// No announcement on first load; announce only when it differs from before
if (previousTitle.current !== undefined && previousTitle.current !== currentTitle) {
  setRouteAnnouncement(currentTitle);
}
previousTitle.current = currentTitle;`,
};

const content = {
  ko: {
    intro:
      '같은 주제라도 근거의 종류가 다르면 믿을 수 있는 범위가 다릅니다. 공식 문서는 일반적인 설명이고, 설치된 버전의 소스는 지금 이 앱에서 도는 코드이고, 관찰은 특정 브라우저에서 본 결과입니다. 넷째 칸은 그 셋으로 채워지지 않아 제품이 맡는 부분입니다.',
    caption: '네 가지 근거로 나눈 라우터의 동작',
    head: [
      '주제',
      'Next.js 문서의 설명',
      '설치된 v16.1.7의 구현',
      '직접 관찰할 것',
      '제품이 보완할 것',
    ],
    rows: [
      [
        '이동 안내',
        'Link로 하는 클라이언트 전환을 보조기술에 알리는 route announcer가 기본으로 있음. document.title, 그다음 h1, 마지막으로 URL 경로를 찾는다고 설명',
        '제목이 있으면 제목, 없으면 첫 h1의 글자. URL로 대신하는 단계는 이 파일에 없음. 첫 로드는 알리지 않고, 이전과 달라졌을 때만 알림',
        '화면 낭독기에서 실제로 무엇이 언제 읽히는지',
        '글마다 고유한 제목. 제목이 바뀌지 않는 변경(쿼리 필터)의 상태 메시지',
      ],
      [
        '스크롤',
        '새 페이지가 화면에 보이지 않으면 첫 요소의 맨 위로 스크롤. 보이면 위치를 유지. scroll={false}면 시도하지 않음',
        '새 구간의 첫 요소(고정 · sticky · 크기 0인 요소는 건너뜀)의 위쪽이 화면 안이면 그대로 둠. 아니면 문서를 맨 위로 올린 뒤, 그래도 안 보이면 scrollIntoView',
        '본문 영역이 따로 스크롤되는 이 사이트에서 새 글의 처음이 보이는지',
        '스크롤 영역이 창이 아닐 때 결과 확인. 필터처럼 자리를 지켜야 하는 링크에 scroll={false}',
      ],
      [
        '초점',
        '확인한 문서들에는 이동 뒤 초점에 대한 약속이 없음',
        '스크롤 처리 뒤 같은 요소에 focus()를 부름. 그 요소가 초점을 받을 수 있는지는 검사하지 않음. 해시가 있으면 해시가 가리키는 요소가 대상',
        '이동 직후의 activeElement와 다음 Tab의 목적지',
        '초점이 꼭 필요한 흐름만 그 화면에서 처리. 전역 강제는 하지 않음',
      ],
    ],
    codeLabel: '안내할 글자를 정하는 부분',
    after:
      '문서와 구현이 다른 곳이 하나 있습니다. 문서는 마지막에 URL 경로를 쓴다고 하지만 v16.1.7의 이 파일에는 그 단계가 없습니다. 그래서 “제목도 h1도 없으면 주소를 읽어 준다”를 라우터의 보장으로 가르치지 않습니다. 버전이 바뀌면 같은 태그의 소스를 다시 확인합니다.',
    calloutTitle: '구현을 읽었다고 관찰한 것은 아닙니다',
    callout:
      '소스는 무엇을 시도하는지를 말해 줄 뿐입니다. 안내 문구가 화면 낭독기에서 실제로 읽혔는지, 초점이 어디에 남았는지는 브라우저와 보조기술로 확인해야 합니다. 확인하기 전까지는 미확인으로 적습니다.',
  },
  en: {
    intro:
      'On the same topic, a different kind of evidence can be trusted to a different extent. Official docs are a general description, the installed version’s source is the code running in this app now, and an observation is what you saw in a particular browser. The fourth column is what those three do not cover, so the product takes it on.',
    caption: 'Router behavior split by four kinds of evidence',
    head: [
      'Topic',
      'What the Next.js docs say',
      'What the installed v16.1.7 implements',
      'What to observe yourself',
      'What the product adds',
    ],
    rows: [
      [
        'Navigation announcement',
        'A route announcer is included by default so client-side transitions with Link are announced to assistive technology. It is described as looking at document.title, then the h1, and finally the URL pathname',
        'The title if there is one, otherwise the text of the first h1. This file has no step that falls back to the URL. Nothing on first load; announces only when it differs from before',
        'What is actually read, and when, in a screen reader',
        'A unique title per page. A status message for changes that keep the title (a query filter)',
      ],
      [
        'Scroll',
        'If the new page is not visible, scroll to the top of its first element; if visible, keep the position. With scroll={false}, no attempt',
        'If the top of the new segment’s first element (skipping fixed, sticky, and zero-size elements) is in the viewport, leave it. Otherwise scroll the document to the top, then scrollIntoView if still not visible',
        'Whether the start of the new page is visible on this site, where the main region scrolls separately',
        'Check the result when the scroll container is not the window. Use scroll={false} on links that must keep their place, like filters',
      ],
      [
        'Focus',
        'The docs checked make no promise about focus after navigation',
        'After the scroll handling it calls focus() on the same element. It does not check whether that element can take focus. With a hash, the element the hash points to is the target',
        'activeElement right after the move and where the next Tab goes',
        'Handle only the flows that truly need focus, in that screen. No global forcing',
      ],
    ],
    codeLabel: 'The part that decides the text to announce',
    after:
      'There is one place where docs and implementation differ. The docs say the URL pathname is used last, but this file at v16.1.7 has no such step. So do not teach “with no title and no h1 it reads the address” as a guarantee of the router. When the version changes, check the source at the matching tag again.',
    calloutTitle: 'Reading the implementation is not observing',
    callout:
      'The source only says what is attempted. Whether the announcement was actually read by a screen reader, and where focus ended up, must be checked with a browser and assistive technology. Until checked, write it as not checked.',
  },
};

export const SourcesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.sources.id}>
      <DocH2 {...toc.sources} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.codeLabel} code={code[locale]} />
      <p>{c.after}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
