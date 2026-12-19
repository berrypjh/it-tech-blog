import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 가상의 회차 목록을 시간대로 거르고, 다음 글로 갔다가 뒤로 돌아와 하던 자리를 되찾는 것입니다. SPA(한 번 읽은 문서 안에서 화면을 바꿔 가는 앱)에서는 주소가 바뀌어도 브라우저가 문서를 새로 읽지 않습니다. 그래서 먼저 이 이동이 사용자에게 “새 문서”인지 “같은 문서의 다른 모습”인지를 정해야 합니다. 현재 위치를 표시하는 법은 ',
    introEnd: '에서 다뤘고, 여기서는 이동 자체를 설계합니다.',
    predict:
      '먼저 예상해 보세요. 아래 다섯 가지 이동에서 제목이 바뀌어야 하는 것은 무엇이고, 초점이 지금 자리에 남아야 하는 것은 무엇일까요? 표의 오른쪽 세 칸을 가리고 직접 적어 본 뒤 견줍니다.',
    caption: '이동의 종류와 먼저 정할 것 (이 글의 설계 예)',
    head: ['이동', '사용자의 의도', '제목과 안내', '기대 초점과 다음 Tab', '스크롤'],
    rows: [
      [
        '주소로 직접 방문 · 새로고침',
        '이 글을 처음부터 읽기',
        '브라우저가 문서 제목을 알림',
        '문서의 처음. 첫 Tab은 건너뛰기 링크',
        '맨 위, 해시가 있으면 그 자리',
      ],
      [
        '내부 링크로 다른 글',
        '다른 글을 처음부터 읽기',
        '글마다 고유한 제목. 바뀐 제목을 한 번 알림',
        '새 글의 처음에 가까운 곳. 이전 글의 자리에 남지 않음',
        '새 글의 맨 위',
      ],
      [
        '같은 글의 쿼리 변경 (필터)',
        '같은 목록을 다르게 보기',
        '제목은 그대로. 적용 결과를 글로 한 번 알림',
        '누른 필터 링크에 그대로. 다음 Tab은 다음 필터',
        '옮기지 않음',
      ],
      [
        '같은 글의 앵커 (해시)',
        '글 안의 특정 자리로 가기',
        '제목은 그대로. 안내 없음',
        '가리킨 자리. 다음 Tab은 그 뒤의 컨트롤',
        '가리킨 자리가 보이도록',
      ],
      [
        '뒤로 · 앞으로',
        '전에 보던 모습으로 돌아가기',
        '그때의 제목',
        '브라우저와 라우터에 달림. 관찰해서 기록',
        '전에 보던 위치',
      ],
    ],
    after:
      '판단 기준은 주소의 모양이 아니라 사용자가 읽는 대상입니다. 주소의 경로가 그대로여도 본문 전체가 바뀌면 새 문서처럼 다루고, 경로가 바뀌어도 같은 목록의 정렬만 달라졌다면 같은 문서로 다룹니다.',
    calloutTitle: '링크의 기본 동작은 그대로 둡니다',
    callout:
      '이동은 실제 주소가 있는 링크로 만듭니다. 새 탭으로 열기, 주소 복사, 가운데 버튼 클릭이 그대로 동작해야 하므로, 클릭을 가로채 주소 없이 화면만 바꾸거나 button에 이동을 맡기지 않습니다.',
  },
  en: {
    intro:
      'The task is to filter a list of fictional sessions by time of day, go to the next page, and come back to where you were. In an SPA (an app that keeps changing the screen inside a document it loaded once), the browser does not read a new document when the address changes. So first decide whether this move is a “new document” or “another view of the same document” for the user. Marking the current location was covered in ',
    introEnd: '; here you design the move itself.',
    predict:
      'Predict first. Of the five moves below, which should change the title, and which should leave focus where it is? Cover the three right-hand columns, write your own, then compare.',
    caption: 'Kinds of moves and what to decide first (this page’s design example)',
    head: [
      'Move',
      'What the user intends',
      'Title and announcement',
      'Expected focus and next Tab',
      'Scroll',
    ],
    rows: [
      [
        'Direct visit or reload',
        'Read this page from the start',
        'The browser announces the document title',
        'The start of the document; the first Tab is the skip link',
        'Top, or the hash target if any',
      ],
      [
        'Internal link to another page',
        'Read another page from the start',
        'A unique title per page; announce the changed title once',
        'Near the start of the new page; not left at the old page’s place',
        'Top of the new page',
      ],
      [
        'Query change on the same page (filter)',
        'See the same list differently',
        'Title unchanged; tell the applied result once in text',
        'Stays on the pressed filter link; next Tab is the next filter',
        'Not moved',
      ],
      [
        'Anchor on the same page (hash)',
        'Go to a place inside the page',
        'Title unchanged; no announcement',
        'The target place; next Tab is the control after it',
        'So the target is visible',
      ],
      [
        'Back and Forward',
        'Return to the earlier view',
        'The title at that time',
        'Depends on browser and router; observe and record',
        'The earlier position',
      ],
    ],
    after:
      'The test is what the user reads, not the shape of the address. If the whole body changes while the path stays, treat it like a new document; if the path changes but only the sorting of the same list differs, treat it as the same document.',
    calloutTitle: 'Keep the default behavior of links',
    callout:
      'Make moves with links that have real addresses. Opening in a new tab, copying the address, and middle-click must keep working, so do not intercept clicks to change the screen without an address, or hand navigation to a button.',
  },
};

export const JudgeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.judge.id}>
      <DocH2 {...toc.judge} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="navigation-and-current" />
        {c.introEnd}
      </p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
