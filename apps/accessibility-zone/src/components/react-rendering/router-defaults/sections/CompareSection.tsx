import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';
import { Steps } from '@/components/shared/Steps';

import { getToc } from '../toc';

const code = {
  ko: `// 개발자 도구 콘솔에서 지금 값을 읽는다. 초점을 페이지에 둔 채 읽으려면 5초 뒤에 찍는다
setTimeout(() => {
  const main = document.querySelector('#main-content');
  console.table({
    주소: location.pathname + location.search + location.hash,
    제목: document.title,
    초점: document.activeElement?.tagName + ' ' + (document.activeElement?.textContent ?? '').slice(0, 30),
    '본문 영역 scrollTop': main?.scrollTop,
    'window.scrollY': window.scrollY,
  });
}, 5000);`,
  en: `// Read the current values in the DevTools console. To read with focus still in the page, log after 5 seconds
setTimeout(() => {
  const main = document.querySelector('#main-content');
  console.table({
    address: location.pathname + location.search + location.hash,
    title: document.title,
    focus: document.activeElement?.tagName + ' ' + (document.activeElement?.textContent ?? '').slice(0, 30),
    'main region scrollTop': main?.scrollTop,
    'window.scrollY': window.scrollY,
  });
}, 5000);`,
};

const content = {
  ko: {
    intro:
      '과업은 이 글(16.6)을 두 가지 방법으로 열고, 무엇이 같고 무엇이 다른지 기록하는 것입니다. 하나는 주소로 직접 열거나 새로고침하는 것이고, 다른 하나는 ',
    introEnd:
      ' 끝의 “다음 페이지” 링크로 넘어오는 것입니다. 앞의 것은 브라우저가 문서를 새로 읽고, 뒤의 것은 라우터가 같은 문서 안에서 본문을 바꿉니다.',
    predict:
      '먼저 예상해 보세요. 두 방법에서 주소와 제목은 같을까요? 이동 직후 초점은 어디에 있고, 첫 Tab은 어디로 갈까요? 이 사이트는 창 전체가 아니라 본문 영역(main)이 스크롤됩니다. window.scrollY는 어떤 값일까요?',
    steps: [
      '이 글을 새로고침합니다. 아래 코드를 콘솔에 붙이고, 5초 안에 페이지를 한 번 눌러 초점을 페이지로 돌려놓은 뒤 값을 적습니다. Tab을 한 번 눌러 처음 닿는 곳도 적습니다.',
      '사이드바에서 16.5로 가서 글 끝까지 내려간 뒤 “다음 페이지” 링크를 Enter로 누릅니다. 이 글에 도착하면 같은 값을 적습니다.',
      '16.5로 돌아가 필터를 “오후”로 바꿉니다. 주소는 바뀌는데 제목은 그대로이고 본문의 결과만 바뀌는지 적습니다.',
      '폭을 좁혀 모바일 메뉴를 열고 16.6 항목을 누릅니다. 이동한 뒤 메뉴가 닫히는지, 초점이 어디에 있는지 적습니다.',
    ],
    codeLabel: '값을 읽는 코드 (콘솔용)',
    caption: '두 방법의 기록표',
    head: ['항목', '직접 방문 · 새로고침', '16.5에서 Link로 전환'],
    rows: [
      ['주소', '/router-defaults (앞에 /accessibility)', '같음'],
      ['document.title', '이 글의 제목', '같음'],
      ['이동 직후 초점', '문서 (body)', '관찰해서 기록'],
      ['첫 Tab이 닿는 곳', '건너뛰기 링크', '관찰해서 기록'],
      ['본문 영역의 scrollTop', '0', '글의 처음이 보이는지와 함께 관찰해서 기록'],
      ['window.scrollY', '0', '0 (창은 스크롤되지 않는 구조)'],
      ['모바일 메뉴', '닫혀 있음', '경로가 바뀌면 닫힘'],
    ],
    after:
      '주소와 제목이 같은 것은 이 사이트가 글마다 제목을 따로 주기 때문입니다. “관찰해서 기록”이라고 적은 칸은 브라우저와 라우터의 버전에 따라 달라질 수 있는 칸입니다. 이 칸을 예상만으로 채우지 않습니다.',
    reveal: '풀이 보기',
    solutionCaption: '기록을 읽는 법',
    solutionHead: ['기록한 값', '뜻', '다음에 할 일'],
    solutionRows: [
      [
        '전환 뒤 초점이 body',
        '누른 링크가 이전 글과 함께 사라졌고, 새 초점은 정해지지 않음',
        '첫 Tab이 건너뛰기 링크로 가는지 확인. 불편한 흐름이 있으면 그 화면만 고침',
      ],
      [
        '전환 뒤 초점이 사이드바 링크',
        '누른 링크가 남아 있어 초점도 남음',
        '다음 Tab이 본문까지 얼마나 걸리는지 기록',
      ],
      [
        '전환 뒤 본문 영역이 맨 위가 아님',
        '새 글의 처음이 이미 보이는 범위였거나 스크롤 대상이 달랐음',
        '글의 처음이 보이는지 확인. 보이지 않으면 재현 절차를 적어 보고',
      ],
      [
        '필터 변경 뒤 제목이 같음',
        '제목 안내는 없음',
        '적용 결과를 글로 알리는지 확인 (16.5의 상태 메시지)',
      ],
    ],
  },
  en: {
    intro:
      'The task is to open this page (16.6) in two ways and record what is the same and what differs. One is opening the address directly or reloading; the other is arriving through the “Next page” link at the end of ',
    introEnd:
      '. In the first the browser reads a new document; in the second the router swaps the body inside the same document.',
    predict:
      'Predict first. Are the address and title the same in both? Where is focus right after the move, and where does the first Tab go? On this site the main region scrolls, not the whole window. What will window.scrollY be?',
    steps: [
      'Reload this page. Paste the code below into the console, click the page once within 5 seconds to put focus back in the page, then note the values. Press Tab once and note where it lands first.',
      'Go to 16.5 from the sidebar, scroll to the end, and press the “Next page” link with Enter. When you arrive here, note the same values.',
      'Go back to 16.5 and change the filter to “Afternoon”. Note whether the address changes while the title stays and only the results in the body change.',
      'Narrow the width, open the mobile menu, and press the 16.6 item. Note whether the menu closes after the move and where focus is.',
    ],
    codeLabel: 'Code to read the values (for the console)',
    caption: 'Record for the two ways',
    head: ['Item', 'Direct visit or reload', 'Link transition from 16.5'],
    rows: [
      ['Address', '/router-defaults (after /accessibility)', 'Same'],
      ['document.title', 'This page’s title', 'Same'],
      ['Focus right after the move', 'The document (body)', 'Observe and record'],
      ['Where the first Tab lands', 'The skip link', 'Observe and record'],
      [
        'scrollTop of the main region',
        '0',
        'Observe and record, along with whether the start of the page is visible',
      ],
      ['window.scrollY', '0', '0 (the window does not scroll in this layout)'],
      ['Mobile menu', 'Closed', 'Closes when the path changes'],
    ],
    after:
      'The address and title match because this site gives each page its own title. The cells marked “observe and record” can differ by browser and router version. Do not fill them in from prediction alone.',
    reveal: 'Show the solution',
    solutionCaption: 'How to read the record',
    solutionHead: ['Recorded value', 'What it means', 'What to do next'],
    solutionRows: [
      [
        'Focus is body after the transition',
        'The pressed link disappeared with the old page, and no new focus was set',
        'Check that the first Tab goes to the skip link; if a flow is awkward, fix that screen only',
      ],
      [
        'Focus is a sidebar link after the transition',
        'The pressed link remained, so focus remained',
        'Record how many Tabs it takes to reach the body',
      ],
      [
        'The main region is not at the top after the transition',
        'The start of the new page was already in view, or the scroll target differed',
        'Check that the start of the page is visible; if not, report with steps to reproduce',
      ],
      [
        'Title is the same after a filter change',
        'No title announcement',
        'Check that the applied result is told in text (the status message in 16.5)',
      ],
    ],
  },
};

export const CompareSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.compare.id}>
      <DocH2 {...toc.compare} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="route-transitions" />
        {c.introEnd}
      </p>
      <p>{c.predict}</p>
      <Steps items={c.steps} />
      <CodeBlock label={c.codeLabel} code={code[locale]} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.solutionCaption} head={c.solutionHead} rows={c.solutionRows} />
      </details>
    </section>
  );
};
