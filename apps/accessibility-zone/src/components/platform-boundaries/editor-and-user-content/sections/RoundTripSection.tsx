import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<!-- 편집기가 가진 초안 (구조화된 값) -->
{ title: "S17 준비물 안내", items: ["신분증", "노트북"],
  use: "informative", alt: "행사장 입구는 3층 동쪽 문입니다." }

<!-- 발행본: 값이 실제 제목 · 목록 · 대체 텍스트가 된다 -->
<h3>발행본 (이 페이지 안)</h3>
<h4>S17 준비물 안내</h4>
<ul><li>신분증</li><li>노트북</li></ul>
<img src="…" alt="행사장 입구는 3층 동쪽 문입니다.">

<!-- 쓰임을 장식으로 고른 발행본: 정보는 문장으로, alt는 일부러 비운다 -->
<p>입구는 3층 동쪽 문입니다.</p>
<img src="…" alt="">`,
  en: `<!-- the draft the editor holds (structured values) -->
{ title: "What to bring to S17", items: ["Photo ID", "Laptop"],
  use: "informative", alt: "The venue entrance is the east door on the third floor." }

<!-- published copy: the values become a real heading, list, and text alternative -->
<h3>Published copy (inside this page)</h3>
<h4>What to bring to S17</h4>
<ul><li>Photo ID</li><li>Laptop</li></ul>
<img src="…" alt="The venue entrance is the east door on the third floor.">

<!-- published copy with the use set to decoration: the information is a sentence, alt is left empty on purpose -->
<p>The entrance is the east door on the third floor.</p>
<img src="…" alt="">`,
};

const content = {
  ko: {
    intro:
      '실습의 편집기는 글자 모양이 아니라 뜻을 받습니다. “굵고 큰 글자”가 아니라 “공지 제목”을, “줄바꿈된 글자”가 아니라 “준비물 목록”을 받고, 발행할 때 그 값을 실제 요소로 만듭니다.',
    codeLabel: '초안의 값과 발행본의 요소',
    caption: '왕복에서 확인할 것',
    head: ['대상', '남아야 하는 것', '흔히 사라지는 방식'],
    rows: [
      [
        '제목',
        '제목 요소와 문맥에 맞는 수준. 페이지의 h1은 하나로 둠',
        '굵은 문단으로 저장됨. 또는 글마다 h1이 생김',
      ],
      ['목록', '목록 요소와 항목 수', '줄바꿈과 기호 글자로 저장됨'],
      ['정보를 전하는 이미지', '작성자가 적은 대체 텍스트', '저장 때 빠지거나 파일 이름으로 바뀜'],
      [
        '장식 이미지',
        '일부러 비운 alt. 정보는 본문 글자에 있음',
        '빈 alt가 “누락”으로 취급되어 자동 문구로 채워짐',
      ],
      [
        '초안과 발행본',
        '취소하면 발행본 그대로. 다시 발행해도 겹치지 않음',
        '미리보기만 했는데 발행본이 바뀜. 발행할 때마다 덧붙음',
      ],
    ],
    altIntro: (
      <>
        대체 텍스트를 어떻게 정하는지는 <PageLink locale="ko" id="image-alternatives" />
        에서 다뤘습니다. 편집기가 할 일은 그 판단을 작성자가 할 수 있게 하는 것입니다.
      </>
    ),
    calloutTitle: '글자 수로 대체 텍스트의 품질을 판정하지 않습니다',
    callout:
      '실습의 검사는 정보를 전하는 이미지에 대체 텍스트가 있는지만 봅니다. 열 글자를 넘으면 합격, 같은 규칙은 뜻 없는 긴 글도 통과시키고 알맞은 짧은 글은 막습니다. 같은 정보를 전하는지는 사람이 읽어 확인합니다.',
    levelNote:
      '제목 수준은 글이 놓일 자리에 맞춥니다. 실습의 공지 제목은 “발행본” 영역 제목(h3) 아래에 놓이므로 h4입니다. 편집기에 “제목 1”이라는 선택지를 두어 사용자가 두 번째 h1을 만들게 하지 않습니다.',
  },
  en: {
    intro:
      'The exercise’s editor takes meaning, not appearance. It takes a “notice title”, not “big bold text”, and a “list of what to bring”, not “text with line breaks”, and turns those values into real elements on publish.',
    codeLabel: 'Draft values and published elements',
    caption: 'What to check in the round trip',
    head: ['What', 'What must survive', 'How it commonly disappears'],
    rows: [
      [
        'Heading',
        'A heading element at a level that fits the context. The page keeps one h1',
        'Saved as a bold paragraph. Or every post gets an h1',
      ],
      ['List', 'A list element and its item count', 'Saved as line breaks and bullet characters'],
      [
        'An image that conveys information',
        'The text alternative the author wrote',
        'Dropped on save, or replaced by the file name',
      ],
      [
        'A decorative image',
        'An alt left empty on purpose. The information is in body text',
        'The empty alt is treated as “missing” and filled with automatic text',
      ],
      [
        'Draft and published copy',
        'Discarding leaves the published copy as is. Publishing again does not duplicate',
        'A preview alone changes the published copy. Each publish appends',
      ],
    ],
    altIntro: (
      <>
        How to decide a text alternative was covered in{' '}
        <PageLink locale="en" id="image-alternatives" />. The editor’s job is to let the author make
        that decision.
      </>
    ),
    calloutTitle: 'Do not judge a text alternative by its length',
    callout:
      'The exercise only checks that an image conveying information has a text alternative. A rule like “passes above ten characters” lets meaningless long text through and blocks fitting short text. Whether it conveys the same information is checked by a person reading it.',
    levelNote:
      'The heading level follows where the post will sit. The exercise’s notice title sits under the “Published copy” region heading (h3), so it is an h4. Do not offer a “Heading 1” choice in the editor that lets users create a second h1.',
  },
};

export const RoundTripSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.round.id}>
      <DocH2 {...toc.round} />
      <p>{c.intro}</p>
      <CodeBlock code={code[locale]} label={c.codeLabel} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.altIntro}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>{c.levelNote}</p>
    </section>
  );
};
