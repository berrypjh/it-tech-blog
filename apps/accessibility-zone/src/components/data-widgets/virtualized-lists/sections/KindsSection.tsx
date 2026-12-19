import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '긴 목록을 다루는 세 기법은 자주 한데 묶여 불리지만 푸는 문제가 다릅니다. 가상화는 이미 가진 자료 가운데 무엇을 문서에 그릴지를, 무한 로딩은 아직 받지 않은 자료를 언제 받을지를, feed는 글을 차례로 읽는 구조를 어떤 역할로 알릴지를 정합니다. 하나를 쓴다고 나머지가 따라오지 않습니다.',
    caption: '세 기법이 푸는 문제와 지킬 것',
    head: ['기법', '정하는 것', '사용자가 잃기 쉬운 것', '지킬 것'],
    rows: [
      [
        '가상화 (일부만 그리기)',
        '가진 자료 가운데 문서에 둘 범위',
        '전체 개수, 몇 번째인지, 창 밖으로 나간 초점',
        '전체 개수와 행 번호를 속성으로, 초점은 논리적 ID로',
      ],
      [
        '무한 로딩 (더 받아 오기)',
        '다음 자료를 받는 때',
        '목록 아래의 내용에 닿는 길, 끝이 있는지',
        '“더 보기” 버튼, 진행 · 끝 · 실패 알림, 초점을 옮기지 않기',
      ],
      [
        'Feed',
        '글을 이어 읽는 구조의 역할',
        '글 하나의 경계와 위치',
        '글마다 이름 · 위치 · 전체 수, 글 사이 이동과 빠져나가는 키',
      ],
    ],
    scroll:
      '바닥에 닿으면 저절로 더 받아 오는 방식은 키보드 사용자를 가둘 수 있습니다. Tab으로 목록의 끝에 닿을 때마다 새 항목이 붙으면 그 아래의 바닥글에는 영영 닿지 못합니다. 그래서 이 페이지의 예제는 저절로 받아 오지 않고 “더 보기” 버튼을 둡니다.',
    note: 'feed는 글을 읽어 내려가는 구조에 붙이는 역할입니다. 검색 결과, 상품 목록, 표의 행에는 붙이지 않습니다. 그런 곳은 평범한 목록이나 표로 두고 “더 보기”만 더합니다.',
  },
  en: {
    intro:
      'Three techniques for long lists are often named together, but they solve different problems. Virtualization decides which of the data already held goes into the document; infinite loading decides when data not yet received is fetched; a feed decides with what role a structure for reading articles in sequence is told. Using one does not bring the others.',
    caption: 'The problems three techniques solve and what to keep',
    head: ['Technique', 'What it decides', 'What users easily lose', 'What to keep'],
    rows: [
      [
        'Virtualization (rendering only part)',
        'The range of held data kept in the document',
        'The total count, the position, and focus that left the window',
        'The total and row numbers as attributes; focus by logical ID',
      ],
      [
        'Infinite loading (fetching more)',
        'When the next data is fetched',
        'A way to reach content below the list, and whether there is an end',
        'A “load more” button; progress, end, and failure messages; not moving focus',
      ],
      [
        'Feed',
        'The role of a structure for reading articles in sequence',
        'The boundary and position of one article',
        'A name, position, and set size per article; keys to move among articles and to leave',
      ],
    ],
    scroll:
      'Fetching more automatically on reaching the bottom can trap keyboard users. If new items are appended each time Tab reaches the end of the list, the footer below is never reached. So the examples on this page do not fetch automatically and provide a “load more” button.',
    note: 'A feed is a role for a structure of articles read downward. Do not put it on search results, product lists, or table rows. Keep those as ordinary lists or tables and only add “load more”.',
  },
};

export const KindsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.kinds.id}>
      <DocH2 {...toc.kinds} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.scroll}</p>
      <Callout variant="note">{c.note}</Callout>
    </section>
  );
};
