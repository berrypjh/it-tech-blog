import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';
import { Steps } from '@/components/shared/Steps';

import { FeedDemo } from '../demos/FeedDemo';
import { getToc } from '../toc';

const code = {
  ko: `<div role="feed" aria-label="행사 운영 소식" aria-busy="false">
  <article tabindex="0" aria-labelledby="t1" aria-describedby="b1"
           aria-posinset="1" aria-setsize="-1">
    <p id="t1">한강홀 좌석 배치 변경</p>
    <p id="b1">무대 앞 두 줄을 휠체어 이용자 자리로 바꿉니다.</p>
  </article>
  …
</div>
<button type="button">글 더 보기</button>
<p role="status">글 3개를 더 가져왔습니다.</p>`,
  en: `<div role="feed" aria-label="Event operations news" aria-busy="false">
  <article tabindex="0" aria-labelledby="t1" aria-describedby="b1"
           aria-posinset="1" aria-setsize="-1">
    <p id="t1">Seating change at Hangang Hall</p>
    <p id="b1">The two front rows become wheelchair spaces.</p>
  </article>
  …
</div>
<button type="button">Load more articles</button>
<p role="status">Loaded 3 more articles.</p>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        더 받아 오는 동안의 알림은 <PageLink locale={locale} id="loading-and-results" />의 방식
        그대로입니다. 받는 동안 진행 상태를 알리고, 끝나면 몇 개가 붙었는지, 실패하면 다시 시도할 수
        있는지를 알립니다. 새 항목이 붙어도 초점은 사용자가 있던 자리에 둡니다. 초점을 새 항목으로
        끌어가면 읽던 자리를 잃습니다.
      </>
    ),
    feed: 'feed는 위젯이 아니라 구조입니다. 그래서 화살표 키를 가로채지 않고, 스크린 리더의 읽기 방식에서 글 사이를 옮길 수 있게 돕는 속성을 답니다.',
    codeLabel: '글마다 이름 · 위치 · 전체 수를 준 feed',
    caption: 'APG Feed 패턴의 키와 이 예제 (교육 예시)',
    head: ['키', 'APG Feed 패턴', '이 예제'],
    rows: [
      ['Page Down', '다음 글로 초점', '같음. 마지막 글에서는 그대로'],
      ['Page Up', '이전 글로 초점', '같음. 첫 글에서는 그대로'],
      ['Ctrl+End', 'feed 다음의 첫 초점 요소로', '“글 더 보기” 버튼으로'],
      ['Ctrl+Home', 'feed 앞의 첫 초점 요소로', '“글 목록 다음 본문으로 건너뛰기” 링크로'],
      ['(대안)', '—', '“이전 글” · “다음 글” 버튼과 건너뛰기 링크'],
    ],
    states: [
      '가져오는 동안에는 feed에 aria-busy="true"를 두고, 끝나든 실패하든 취소하든 반드시 false로 되돌립니다. 풀지 않으면 보조기술이 바뀐 내용을 계속 기다릴 수 있습니다.',
      '전체 글 수를 모르는 동안 aria-setsize는 -1입니다. 마지막 쪽을 받으면 모든 글의 값을 실제 개수로 바꿉니다.',
      '글에는 aria-posinset · aria-setsize를 쓰고 aria-rowindex는 쓰지 않습니다. 글은 표의 행이 아닙니다.',
    ],
    steps: [
      '첫 글에 Tab으로 들어가 Page Down으로 세 번째 글까지 갑니다. 한 번 더 눌러도 그대로입니다.',
      '“글 더 보기”를 누르고 “실패 응답”을 보냅니다. 알림이 바뀌고 aria-busy가 false로 돌아오며, 버튼이 “다시 시도”가 됩니다.',
      '“다시 시도”를 누르고 “요청 취소”를 누릅니다. 글 수는 그대로이고 busy가 풀립니다.',
      '다시 누르고 “성공 응답”을 보냅니다. 글이 여섯이 되고 초점은 누른 버튼에 그대로 있습니다. aria-setsize는 아직 -1입니다.',
      '한 번 더 받아 아홉이 되면 aria-setsize가 9로 바뀌고 버튼이 “더 볼 글이 없습니다”가 됩니다.',
      '글에서 Ctrl+Home을 눌러 건너뛰기 링크로 가고, 링크를 눌러 글 목록 다음 본문에 닿습니다.',
    ],
    note: 'APG는 feed 패턴이 스크린 리더가 읽기 방식에서 글 단위로 옮기도록 돕는 약속이라고 설명합니다. 이 예제는 DOM의 속성과 초점까지만 확인했습니다. 실제 스크린 리더가 글의 위치와 전체 수를 어떻게 읽는지는 따로 확인해야 합니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        Messages while fetching more follow <PageLink locale={locale} id="loading-and-results" /> as
        is. Tell progress while fetching, how many were appended when done, and whether retry is
        possible on failure. Even when new items are appended, leave focus where the user was.
        Pulling focus to a new item loses the reading place.
      </>
    ),
    feed: 'A feed is a structure, not a widget. So it does not intercept arrow keys, and carries attributes that help screen readers move among articles in reading mode.',
    codeLabel: 'A feed giving each article a name, position, and set size',
    caption: 'Keys of the APG Feed pattern and this example (teaching example)',
    head: ['Key', 'APG Feed pattern', 'This example'],
    rows: [
      ['Page Down', 'Focus the next article', 'Same; stays on the last article'],
      ['Page Up', 'Focus the previous article', 'Same; stays on the first article'],
      [
        'Ctrl+End',
        'To the first focusable element after the feed',
        'To the “Load more articles” button',
      ],
      [
        'Ctrl+Home',
        'To the first focusable element before the feed',
        'To the “Skip to the content after the list of articles” link',
      ],
      ['(Alternative)', '—', '“Previous article” and “Next article” buttons and the skip link'],
    ],
    states: [
      'While fetching, put aria-busy="true" on the feed, and always return it to false whether it ends, fails, or is canceled. Left set, assistive technology may keep waiting for the changed content.',
      'While the total number of articles is unknown, aria-setsize is -1. Once the last page arrives, change every article’s value to the real count.',
      'Articles use aria-posinset and aria-setsize, not aria-rowindex. An article is not a table row.',
    ],
    steps: [
      'Tab into the first article and go to the third with Page Down. Pressing once more stays.',
      'Press “Load more articles” and send “Failure response”. The message changes, aria-busy returns to false, and the button becomes “Try again”.',
      'Press “Try again” and then “Cancel request”. The number of articles is unchanged and busy is released.',
      'Press it again and send “Success response”. There are six articles and focus stays on the button pressed. aria-setsize is still -1.',
      'Fetch once more to reach nine: aria-setsize becomes 9 and the button becomes “No more articles”.',
      'Press Ctrl+Home in an article to go to the skip link, and activate it to reach the content after the list of articles.',
    ],
    note: 'APG describes the feed pattern as an agreement that helps screen readers move by article in reading mode. This example was checked only as far as DOM attributes and focus. How a real screen reader speaks an article’s position and set size must be verified separately.',
  },
};

export const FeedSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.feed.id}>
      <DocH2 {...toc.feed} />
      <p>{c.intro(locale)}</p>
      <p>{c.feed}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <ul>
        {c.states.map((state) => (
          <li key={state}>{state}</li>
        ))}
      </ul>
      <Steps items={c.steps} />
      <FeedDemo />
      <Callout variant="note">{c.note}</Callout>
    </section>
  );
};
