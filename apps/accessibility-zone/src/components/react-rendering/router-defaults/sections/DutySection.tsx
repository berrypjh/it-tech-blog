import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const bad = {
  ko: `// 나쁜 예: 경로가 바뀔 때마다 전역에서 초점과 스크롤을 강제한다
useEffect(() => {
  document.querySelector('h1')?.focus();
  window.scrollTo(0, 0);
}, [pathname]);
// 뒤로 가기의 위치 복원과 겹치고, 필터처럼 자리를 지켜야 하는 변경까지 끌고 간다

// 나쁜 예: 라우터의 안내 옆에 같은 내용을 한 번 더 알린다
<p aria-live="assertive">{title} 페이지로 이동했습니다</p>`,
  en: `// Bad: forces focus and scroll globally whenever the path changes
useEffect(() => {
  document.querySelector('h1')?.focus();
  window.scrollTo(0, 0);
}, [pathname]);
// Collides with Back’s position restore, and drags along changes that must keep their place, like filters

// Bad: announces the same thing again next to the router’s announcement
<p aria-live="assertive">Navigated to {title}</p>`,
};

const good = {
  ko: `// 글마다 고유한 제목: 한국어와 영어 각각
export const generateMetadata = async () => metadata[await getServerLocale()];

// 국소 수정: 결과로 바로 가야 하는 링크만, 초점을 받을 수 있는 자리를 해시로 가리킨다
<Link href="/route-transitions?time=pm#session-results">오후 회차 결과로 가기</Link>

<section id="session-results" tabIndex={-1} aria-label="필터 결과">…</section>`,
  en: `// A unique title per page: one each for Korean and English
export const generateMetadata = async () => metadata[await getServerLocale()];

// Local fix: only the link that must land on the results points, by hash, at a place that can take focus
<Link href="/route-transitions?time=pm#session-results">Go to the afternoon results</Link>

<section id="session-results" tabIndex={-1} aria-label="Filter results">…</section>`,
};

const content = {
  ko: {
    intro:
      '기록에서 차이가 보였다면 고칠 곳을 좁힙니다. 라우터의 기본 동작은 조건이 맞을 때만 쓸모가 있으므로 먼저 그 조건을 채우고, 그래도 남는 차이는 그 화면에서만 고칩니다.',
    caption: '앱이 맡을 일과 하지 않을 일',
    head: ['맡을 일', '하지 않을 일'],
    rows: [
      [
        '한국어 · 영어 글마다 고유한 제목과 h1을 준다',
        '여러 글이 같은 제목을 쓰게 둔다 (달라진 제목이 없으면 안내도 없음)',
      ],
      [
        '제목이 바뀌지 않는 변경은 보이는 상태 메시지로 알린다',
        '라우터의 안내와 같은 내용을 자체 live 영역으로 한 번 더 알린다',
      ],
      [
        '초점이 필요한 흐름만 그 화면에서 처리한다',
        '이동할 때마다 전역에서 focus()와 scrollTo()를 부른다',
      ],
      [
        '이동 뒤의 값을 엔진별로 기록하고 차이를 보고한다',
        '기본 스크롤과 안내가 초점 복원까지 보장한다고 적는다',
      ],
      ['공통 셸의 결함은 따로 재현해 보고한다', '글 하나를 위해 공통 셸의 기본 동작을 바꾼다'],
    ],
    badLabel: '전역 강제와 중복 안내',
    goodLabel: '조건을 채우고 필요한 곳만 고치기',
    after:
      '아래 코드의 해시 링크는 16.5의 필터 결과 영역을 가리킵니다. 해시가 있는 이동에서는 그 요소가 스크롤과 초점의 대상이 되므로, 초점을 받을 수 있게 tabindex="-1"을 둔 자리를 가리키면 그 링크에서만 초점이 결과로 갑니다. 이것도 관찰로 확인한 뒤에 씁니다.',
    vary: '바꿔 볼 조건: 다른 브라우저, 모바일 폭, 글자 크기 최대, 모션 줄이기를 켠 상태에서 같은 기록표를 다시 채워 보세요. 값이 달라진 칸에는 브라우저 이름과 버전을 함께 적습니다. 화면 낭독기로 확인하지 않은 안내는 미확인으로 남깁니다.',
    calloutTitle: '이 글에는 관찰 패널이 없습니다',
    callout:
      '여기서 볼 것은 실제 이동과 그 결과입니다. 페이지가 값을 대신 읽어 보여 주면 이동 자체에 영향을 줄 수 있어, 콘솔에서 직접 읽고 기록표에 적습니다.',
  },
  en: {
    intro:
      'If the record shows a difference, narrow down where to fix. The router’s defaults are useful only when their conditions hold, so meet those conditions first, and fix any remaining difference only in that screen.',
    caption: 'What the app takes on and what it leaves alone',
    head: ['Take on', 'Leave alone'],
    rows: [
      [
        'Give each Korean and English page a unique title and h1',
        'Let several pages share a title (no changed title means no announcement)',
      ],
      [
        'Tell changes that keep the title through a visible status message',
        'Announce the same thing as the router again with your own live region',
      ],
      [
        'Handle only the flows that need focus, in that screen',
        'Call focus() and scrollTo() globally on every move',
      ],
      [
        'Record values after a move per engine and report differences',
        'Write that default scroll and announcement guarantee focus restore too',
      ],
      [
        'Report shared-shell defects with a separate reproduction',
        'Change the shared shell’s defaults for one page',
      ],
    ],
    badLabel: 'Global forcing and duplicate announcements',
    goodLabel: 'Meeting the conditions and fixing only where needed',
    after:
      'The hash link in the code below points at the filter results region in 16.5. On a move with a hash, that element becomes the target of scroll and focus, so pointing at a place with tabindex="-1" sends focus to the results for that link only. Use this too only after checking it by observation.',
    vary: 'Conditions to change: fill in the same record again in another browser, at mobile width, at the largest text size, and with reduced motion on. In cells whose values differ, write the browser name and version. Leave announcements you did not check with a screen reader as not checked.',
    calloutTitle: 'This page has no observation panel',
    callout:
      'What you look at here is the real move and its result. If the page read values for you it could affect the move itself, so read them in the console and write them in the record.',
  },
};

export const DutySection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.duty.id}>
      <DocH2 {...toc.duty} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <p>{c.after}</p>
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <p>{c.vary}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
