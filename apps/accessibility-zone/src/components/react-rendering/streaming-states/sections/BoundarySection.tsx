import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `// page.tsx: 쿼리(searchParams)는 Promise다. 여기서 결과를 기다리지 않는다
const Page = async ({ searchParams }) => (
  <StreamingStatesPage locale={await getServerLocale()} searchParams={searchParams} />
);

// 본문: 조회를 시작만 하고 약속째 넘긴다
const result = loadSessions(scenario);

<nav aria-label="서버 결과 장면">…</nav>     {/* 경계 밖: 이동 경로 */}
<NoteField />                                {/* 경계 밖: 처음부터 쓸 수 있는 입력 */}
<section id="stream-results" tabIndex={-1} aria-label="회차 결과">
  <div role="status">                        {/* 경계 밖: 상태 영역의 틀은 남고 글만 바뀐다 */}
    <Suspense key={scenario} fallback={<p>회차를 불러오는 중입니다.</p>}>
      <ResultStatus result={result} />       {/* 경계 안: 결과를 기다리는 서버 자식 */}
    </Suspense>
  </div>
  <Suspense key={scenario} fallback={null}>
    <ResultBody result={result} />           {/* 경계 안: 목록, 빈 결과, 실패와 재시도 링크 */}
  </Suspense>
</section>`,
  en: `// page.tsx: the query (searchParams) is a Promise. Do not wait for the result here
const Page = async ({ searchParams }) => (
  <StreamingStatesPage locale={await getServerLocale()} searchParams={searchParams} />
);

// Body: only start the load and pass the promise along
const result = loadSessions(scenario);

<nav aria-label="Server result scenes">…</nav> {/* outside: navigation */}
<NoteField />                                  {/* outside: input usable from the start */}
<section id="stream-results" tabIndex={-1} aria-label="Session results">
  <div role="status">                          {/* outside: the status frame stays, only its text changes */}
    <Suspense key={scenario} fallback={<p>Loading the sessions.</p>}>
      <ResultStatus result={result} />         {/* inside: a server child waiting for the result */}
    </Suspense>
  </div>
  <Suspense key={scenario} fallback={null}>
    <ResultBody result={result} />             {/* inside: list, no results, failure and retry link */}
  </Suspense>
</section>`,
};

const bad = {
  ko: `// 나쁜 예: 위에서 결과를 먼저 기다린다. 제목과 입력까지 함께 늦어지고 경계는 할 일이 없다
const Page = async ({ searchParams }) => {
  const sessions = await loadSessions(scenario);
  return <Suspense fallback={<p>불러오는 중</p>}><List sessions={sessions} /></Suspense>;
};

// 나쁜 예: 제목을 만들면서 같은 결과를 기다린다
export const generateMetadata = async () => ({ title: (await loadSessions('slow')).title });`,
  en: `// Bad: waits for the result above. Heading and input are late too, and the boundary has nothing to do
const Page = async ({ searchParams }) => {
  const sessions = await loadSessions(scenario);
  return <Suspense fallback={<p>Loading</p>}><List sessions={sessions} /></Suspense>;
};

// Bad: waits for the same result while building the title
export const generateMetadata = async () => ({ title: (await loadSessions('slow')).title });`,
};

const content = {
  ko: {
    intro:
      '경계(Suspense)는 “여기부터는 늦을 수 있다”는 선입니다. 선 밖의 것은 결과와 상관없이 먼저 도착하고 그대로 남습니다. 그래서 무엇을 밖에 두는지가 대기 중의 접근성을 정합니다.',
    caption: '경계 밖과 안',
    head: ['자리', '두는 것', '이유'],
    rows: [
      [
        '경계 밖',
        '제목, 과업 안내, 장면 링크, 메모 입력, 결과 영역의 이름과 상태 영역의 틀',
        '결과가 늦어도 읽고 이동하고 입력할 수 있음. 초점이 있는 요소가 교체되지 않음',
      ],
      [
        'fallback',
        '“회차를 불러오는 중입니다.” 한 문장',
        '무엇을 기다리는지 알림. 뼈대 그림만 있으면 보조기술 사용자에게는 빈 화면',
      ],
      [
        '경계 안',
        '불러온 수, 목록, “조건에 맞는 회차가 없습니다.”, 예상한 실패와 “다시 시도” 링크',
        '결과에 따라 달라지는 것만 늦게 옴',
      ],
    ],
    codeLabel: '이 글의 예제가 쓰는 구조',
    notes:
      '이 예제에서 정한 것이 몇 가지 있습니다. 쿼리는 허용 목록(default · slow · empty · error)으로만 받고, 지연은 “지연” 장면에서 고정된 짧은 시간만 겁니다. 기본 요청은 일부러 늦추지 않습니다. 예상한 실패는 예외로 던지지 않고 값으로 돌려받아 같은 자리에 글과 재시도 링크로 남깁니다. 장면이 바뀌면 key로 경계를 새로 시작해 대기 문구가 다시 보이게 했습니다.',
    focus:
      '“다시 시도” 링크는 경계 안에 있어 누르면 사라집니다. 사라지는 요소에 초점을 두고 끝내지 않도록, 이 링크는 경계 밖에 남는 결과 영역을 해시로 가리킵니다. 이동 뒤 초점이 실제로 그 영역에 가는지는 실습에서 관찰해 적습니다.',
    badLabel: '경계를 무의미하게 만드는 코드',
    calloutTitle: '쿼리는 요청 때 정해지는 값입니다',
    callout:
      'Next.js 문서에 따르면 page의 searchParams는 v15부터 Promise이고, 이 값을 쓰면 그 페이지는 요청 때 렌더링됩니다. 이 사이트의 글은 설정 쿠키를 읽어 이미 요청 때 렌더링되므로, 이 글을 위해 전역 캐시 설정이나 루트의 loading · error 파일을 더하지 않았습니다.',
  },
  en: {
    intro:
      'A boundary (Suspense) is a line saying “from here on, things may be late”. What is outside the line arrives first regardless of the result, and stays. So what you keep outside decides accessibility while waiting.',
    caption: 'Outside and inside the boundary',
    head: ['Place', 'What goes there', 'Why'],
    rows: [
      [
        'Outside',
        'Heading, task guidance, scene links, note field, the results region’s name and the status frame',
        'Reading, navigating, and typing work even when the result is late. The focused element is not replaced',
      ],
      [
        'fallback',
        'One sentence: “Loading the sessions.”',
        'Says what is being waited for. A skeleton drawing alone is an empty screen to assistive technology users',
      ],
      [
        'Inside',
        'The loaded count, the list, “No sessions match.”, the expected failure and the “Try again” link',
        'Only what depends on the result arrives late',
      ],
    ],
    codeLabel: 'The structure this page’s example uses',
    notes:
      'This example fixes a few things. The query is accepted only from an allowlist (default, slow, empty, error), and the delay is a fixed short time only in the “Delayed” scene. The default request is not slowed on purpose. The expected failure is not thrown; it comes back as a value and stays in the same place as text with a retry link. When the scene changes, a key restarts the boundary so the waiting text shows again.',
    focus:
      'The “Try again” link is inside the boundary, so it disappears when pressed. To avoid ending with focus on an element that vanishes, the link points by hash at the results region that stays outside the boundary. Whether focus actually lands on that region after the move is something to observe and note in the exercise.',
    badLabel: 'Code that makes the boundary pointless',
    calloutTitle: 'The query is a value decided at request time',
    callout:
      'According to the Next.js docs, a page’s searchParams has been a Promise since v15, and using it makes that page render at request time. Pages on this site already render at request time because they read settings cookies, so no global cache setting and no root loading or error file was added for this page.',
  },
};

export const BoundarySection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.boundary.id}>
      <DocH2 {...toc.boundary} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <p>{c.notes}</p>
      <p>{c.focus}</p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
