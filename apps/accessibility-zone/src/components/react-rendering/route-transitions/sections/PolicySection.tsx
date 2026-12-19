import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `// 필터: 실제 주소가 있는 링크. 스크롤과 초점은 옮기지 않는다
<nav aria-label="회차 시간대 필터">
  <Link href="/route-transitions?time=pm" scroll={false} aria-current={isPm ? 'true' : undefined}>
    오후
  </Link>
</nav>

// 적용 결과는 보이는 글로 두고, 바뀔 때 한 번 알린다
<section id="session-results" tabIndex={-1} aria-label="필터 결과">
  <p role="status">오후 회차 2개를 보여 줍니다.</p>
  <ul>…</ul>
</section>

// 결과로 가고 싶은 사람은 해시 링크로 직접 간다
<Link href="#session-results">결과 목록으로 가기</Link>

// 주소의 값은 허용 목록으로만 받는다. 모르는 값은 전체로 다루고 그 사실을 알린다
const filter = FILTERS.find((item) => item === searchParams.get('time')) ?? 'all';`,
  en: `// Filter: a link with a real address. Scroll and focus are not moved
<nav aria-label="Session time filter">
  <Link href="/route-transitions?time=pm" scroll={false} aria-current={isPm ? 'true' : undefined}>
    Afternoon
  </Link>
</nav>

// Keep the applied result as visible text, and tell it once when it changes
<section id="session-results" tabIndex={-1} aria-label="Filter results">
  <p role="status">Afternoon: showing 2 of 3 sessions.</p>
  <ul>…</ul>
</section>

// Anyone who wants the results goes there directly with a hash link
<Link href="#session-results">Go to the results</Link>

// Accept address values only from an allowlist. Treat unknown values as all, and say so
const filter = FILTERS.find((item) => item === searchParams.get('time')) ?? 'all';`,
};

const content = {
  ko: {
    intro:
      'WCAG는 결과를 요구하고, 그 결과에 이르는 방법은 앱이 고릅니다. 둘을 섞어 “기준이 초점을 h1으로 옮기라고 한다”처럼 쓰지 않습니다. 아래 표의 왼쪽은 WCAG 2.2의 성공 기준이고, 오른쪽은 이 글이 고른 정책입니다. 각 기준의 원문과 수준은 참고 자료의 링크에서 확인하세요.',
    caption: '기준이 다루는 것과 이 글의 정책',
    head: ['관련 성공 기준', '기준이 다루는 것', '이 글이 고른 정책 (예시)'],
    rows: [
      [
        '2.4.2 Page Titled',
        '문서가 주제나 목적을 설명하는 제목을 가짐',
        '글마다 고유한 제목. 필터는 같은 글이라 제목을 바꾸지 않음',
      ],
      [
        '2.4.3 Focus Order',
        '초점 순서가 뜻과 조작을 해치지 않음',
        '필터를 눌러도 초점은 그 링크에. 결과가 필터 바로 뒤에 오게 DOM 순서를 둠',
      ],
      [
        '3.2.2 On Input',
        '입력만으로 예고 없이 맥락이 바뀌지 않음',
        '필터는 사용자가 누른 링크로만 바뀜. 초점과 스크롤을 옮기지 않음',
      ],
      [
        '4.1.3 Status Messages',
        '초점을 받지 않는 상태 메시지를 보조기술이 알 수 있음',
        '적용 결과 글을 role="status"로 한 번 알림',
      ],
    ],
    choice:
      '필터에서 초점을 결과로 보내지 않은 이유는 사용자가 필터를 여러 번 바꿔 볼 수 있기 때문입니다. 누를 때마다 초점이 결과로 옮겨 가면 다음 필터를 고르려고 매번 되돌아와야 합니다. 대신 결과를 필터 바로 뒤에 두고, 결과로 가고 싶은 사람을 위해 해시 링크를 따로 둡니다. 결과가 멀리 떨어져 있거나 한 번 고르면 끝나는 화면이라면 초점을 결과로 보내는 쪽이 나을 수 있습니다.',
    codeLabel: '이 글의 필터가 쓰는 구조',
    edges: '경계도 미리 정합니다. 내용이 바뀐 뒤 초점을 어디에 둘지는 ',
    edgesEnd: '에서 다룬 기준을 그대로 씁니다.',
    edgeCaption: '필터의 경계와 남는 화면',
    edgeHead: ['상황', '남는 화면'],
    edgeRows: [
      ['모르는 쿼리 값', '전체 회차를 보여 주고, 모르는 필터였다고 글로 알림'],
      ['결과 없음', '“저녁 회차가 없습니다.”와 “전체 회차 보기” 링크'],
      ['초기화', '“전체” 링크. 쿼리가 없는 주소로 돌아감'],
      ['빠르게 여러 번 변경', '주소가 하나뿐인 출처라 마지막에 누른 필터가 남음'],
    ],
    calloutTitle: '안내를 겹치지 않습니다',
    callout:
      '글이 바뀌는 이동은 라우터나 브라우저가 제목을 알릴 수 있습니다. 거기에 앱이 같은 내용을 한 번 더 알리면 두 번 읽힙니다. 이 글의 상태 메시지는 제목이 바뀌지 않는 쿼리 변경에서만 쓰입니다. 라우터가 실제로 무엇을 알리는지는 다음 글에서 확인합니다.',
  },
  en: {
    intro:
      'WCAG requires outcomes, and the app chooses how to reach them. Do not mix the two by writing “the criterion says to move focus to the h1”. The left of the table below is WCAG 2.2 success criteria, and the right is the policy this page chose. Check the text and level of each criterion at the links in the references.',
    caption: 'What the criteria cover and this page’s policy',
    head: [
      'Related success criterion',
      'What the criterion covers',
      'The policy this page chose (example)',
    ],
    rows: [
      [
        '2.4.2 Page Titled',
        'Documents have titles that describe topic or purpose',
        'A unique title per page; a filter is the same page, so the title stays',
      ],
      [
        '2.4.3 Focus Order',
        'Focus order preserves meaning and operability',
        'Focus stays on the pressed filter link; DOM order puts results right after the filter',
      ],
      [
        '3.2.2 On Input',
        'Input alone does not change context without warning',
        'The filter changes only through a link the user pressed; focus and scroll are not moved',
      ],
      [
        '4.1.3 Status Messages',
        'Status messages that do not take focus can be known by assistive technology',
        'The applied-result text is told once with role="status"',
      ],
    ],
    choice:
      'Focus is not sent to the results on filtering because users may change the filter several times. If focus moved to the results on every press, they would have to come back each time to pick the next filter. Instead the results sit right after the filter, and a separate hash link is there for anyone who wants to go to them. If the results were far away, or the screen were done after one choice, sending focus to the results could be better.',
    codeLabel: 'The structure this page’s filter uses',
    edges:
      'Decide the boundaries in advance too. Where focus goes after content changes follows the rules from ',
    edgesEnd: '.',
    edgeCaption: 'Boundaries of the filter and the screen that remains',
    edgeHead: ['Situation', 'The screen that remains'],
    edgeRows: [
      ['Unknown query value', 'Shows all sessions and says in text that the filter was unknown'],
      ['No results', '“Evening: there are no sessions.” and a “Show all sessions” link'],
      ['Reset', 'The “All” link; back to the address with no query'],
      [
        'Many quick changes',
        'The address is the single source, so the last filter pressed remains',
      ],
    ],
    calloutTitle: 'Do not stack announcements',
    callout:
      'A move that changes the page may have its title announced by the router or the browser. If the app announces the same thing again, it is read twice. This page’s status message is used only for query changes, where the title does not change. What the router actually announces is checked on the next page.',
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
      <p>{c.choice}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <p>
        {c.edges}
        <PageLink locale={locale} id="focus-after-changes" />
        {c.edgesEnd}
      </p>
      <DocTable caption={c.edgeCaption} head={c.edgeHead} rows={c.edgeRows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
