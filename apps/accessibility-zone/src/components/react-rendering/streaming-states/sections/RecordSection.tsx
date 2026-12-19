import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const bad = {
  ko: `'use client';
// 나쁜 예: 서버와 첫 클라이언트 출력이 달라진다
const Stamp = () => <p>{new Date().toLocaleTimeString()}에 불러옴</p>;
const Greeting = () => <p>{typeof window === 'undefined' ? '서버' : '브라우저'}에서 그림</p>;
const Field = () => <input id={\`seat-\${Math.random()}\`} />;

// 나쁜 예: 경고를 숨겨 차이를 덮는다
<p suppressHydrationWarning>{new Date().toLocaleTimeString()}</p>`,
  en: `'use client';
// Bad: server and first client output differ
const Stamp = () => <p>Loaded at {new Date().toLocaleTimeString()}</p>;
const Greeting = () => <p>Rendered in the {typeof window === 'undefined' ? 'server' : 'browser'}</p>;
const Field = () => <input id={\`seat-\${Math.random()}\`} />;

// Bad: hides the warning to cover the difference
<p suppressHydrationWarning>{new Date().toLocaleTimeString()}</p>`,
};

const command = {
  ko: `pnpm build:a11y
pnpm nx start @it-tech-blog/accessibility-zone

# 다른 터미널에서: 받은 순서대로 바로 출력한다 (-N)
curl -N "http://localhost:4001/accessibility/streaming-states?result=slow"`,
  en: `pnpm build:a11y
pnpm nx start @it-tech-blog/accessibility-zone

# In another terminal: print in the order received, without buffering (-N)
curl -N "http://localhost:4001/accessibility/streaming-states?result=slow"`,
};

const content = {
  ko: {
    intro:
      '이 글의 메모 칸은 클라이언트 컴포넌트입니다. 서버가 그린 HTML과 브라우저의 첫 렌더가 같아야 React가 이미 있는 요소에 처리기를 붙일 수 있습니다. 그래서 초기값은 빈 문자열, id는 useId, 언어는 서버가 읽은 설정 그대로입니다. id와 hydration의 관계는 ',
    introEnd: '에서 다뤘습니다.',
    badLabel: '불일치를 만드는 코드 (정적 예)',
    after:
      '불일치는 숨기지 않고 원인을 없앱니다. 시각 · 난수 · 브라우저 전용 값은 서버에서 정해 내려 주거나, 화면에 붙은 뒤 Effect에서 채웁니다. 이 글에서는 일부러 불일치를 일으키지 않습니다.',
    recordIntro:
      '스트리밍은 개발 서버가 아니라 운영 모드에서 확인합니다. 아래 네 가지는 서로 다른 사건이라 따로 적습니다. 하나가 확인됐다고 나머지를 확인한 것으로 치지 않습니다.',
    caption: '운영 모드 직접 요청의 기록표 (직접 채움)',
    head: ['적을 것', '확인 방법', '기록'],
    rows: [
      [
        '본문의 틀과 대기 문구가 먼저 도착했는가',
        '아래 명령의 출력에서 제목과 “불러오는 중” 문구가 먼저 나오고 잠시 멈추는지',
        '미확인',
      ],
      ['결과 조각이 나중에 도착했는가', '멈춘 뒤 회차 목록이 이어서 출력되는지', '미확인'],
      [
        'DOM에서 대기 문구가 결과로 바뀌었는가',
        '브라우저에서 결과 영역의 글이 바뀌는지, 그동안 메모와 초점이 남는지',
        '미확인',
      ],
      ['처음 조작할 수 있게 된 때', '메모를 치면 글자 수 문구가 따라 바뀌기 시작하는지', '미확인'],
    ],
    commandLabel: '운영 모드로 띄우고 직접 요청하기 (개발 서버 · E2E와 같은 포트라 따로 실행)',
    limits:
      '캐시, 프리페치, 중간의 프록시가 응답을 모아서 보내면 조각이 나뉘어 도착하는 모습이 보이지 않습니다. Next.js 문서는 일부 브라우저가 응답이 1024바이트를 넘을 때까지 스트리밍된 내용을 보여 주지 않을 수 있다고 적습니다. 그런 경우는 “스트리밍되지 않음”이 아니라 미확인입니다. 정해 둔 밀리초, 응답 헤더 하나, JavaScript를 끈 화면만으로 판정하지 않습니다.',
    calloutTitle: '화면 낭독기의 결과는 따로 확인합니다',
    callout:
      '상태 영역의 글이 바뀔 때 실제로 읽히는지, 대기 문구와 결과가 겹쳐 읽히지 않는지는 보조기술에서 직접 들어야 압니다. 이 글의 예제와 자동 검사는 DOM이 그렇게 바뀐다는 것까지만 보여 줍니다.',
  },
  en: {
    intro:
      'This page’s note field is a Client Component. The HTML the server rendered and the browser’s first render must match for React to attach handlers to the elements already there. So the initial value is an empty string, the id comes from useId, and the language is the setting the server read. The relation between ids and hydration was covered in ',
    introEnd: '.',
    badLabel: 'Code that causes a mismatch (static example)',
    after:
      'Do not hide a mismatch; remove its cause. Decide times, random numbers, and browser-only values on the server and pass them down, or fill them in an Effect after the screen is attached. This page does not cause a mismatch on purpose.',
    recordIntro:
      'Check streaming in production mode, not on the dev server. The four items below are different events, so note them separately. One being confirmed does not count as confirming the others.',
    caption: 'Record for a direct request in production mode (you fill it in)',
    head: ['What to note', 'How to check', 'Record'],
    rows: [
      [
        'Did the body frame and waiting text arrive first',
        'In the output of the command below, whether the heading and the “Loading” text come first and then it pauses',
        'Not checked',
      ],
      [
        'Did the result piece arrive later',
        'Whether the session list is printed after the pause',
        'Not checked',
      ],
      [
        'Did the waiting text change to the result in the DOM',
        'In the browser, whether the text in the results region changes, and whether note and focus stay meanwhile',
        'Not checked',
      ],
      [
        'When input first worked',
        'Whether the character count starts following what you type',
        'Not checked',
      ],
    ],
    commandLabel:
      'Start in production mode and request directly (same port as dev and E2E, so run separately)',
    limits:
      'If a cache, prefetching, or a proxy in between collects the response before sending, you will not see the pieces arrive apart. The Next.js docs note that some browsers may not show streamed content until the response exceeds 1024 bytes. Such a case is not “not streamed”; it is not checked. Do not judge by a fixed number of milliseconds, one response header, or the screen with JavaScript off alone.',
    calloutTitle: 'Check screen reader results separately',
    callout:
      'Whether the changed text in the status region is actually read, and whether waiting text and result are read on top of each other, is known only by listening in assistive technology. This page’s example and automated checks show only that the DOM changes that way.',
  },
};

export const RecordSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.record.id}>
      <DocH2 {...toc.record} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="stable-ids" />
        {c.introEnd}
      </p>
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <p>{c.after}</p>
      <p>{c.recordIntro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.commandLabel} code={command[locale]} />
      <p>{c.limits}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
