import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<!-- 부모 문서: 프레임이 무엇을 위한 것인지 알린다 -->
<iframe title="S17 행사장 경로 (교육 예시)" srcdoc="…" sandbox=""></iframe>

<!-- 프레임 안 문서: 스스로 언어 · 제목 · 구조 · 조작의 이름을 가진다 -->
<html lang="ko">
  <head><title>S17 행사장 오시는 길</title></head>
  <body>
    <h1>S17 행사장 오시는 길</h1>
    <details>
      <summary>지하철역에서 오는 경로</summary>
      <ol>…</ol>
    </details>
  </body>
</html>`,
  en: `<!-- parent document: says what the frame is for -->
<iframe title="S17 venue route (teaching example)" srcdoc="…" sandbox=""></iframe>

<!-- framed document: carries its own language, title, structure, and control names -->
<html lang="en">
  <head><title>Getting to the S17 venue</title></head>
  <body>
    <h1>Getting to the S17 venue</h1>
    <details>
      <summary>Route from the subway station</summary>
      <ol>…</ol>
    </details>
  </body>
</html>`,
};

const content = {
  ko: {
    intro: (
      <>
        과업은 가상의 행사 S17의 행사장 경로를 읽는 것입니다.{' '}
        <PageLink locale="ko" id="shadow-dom-boundaries" />의 shadow 트리는 같은 문서에 붙은 다른
        트리였습니다. iframe은 한 걸음 더 나갑니다. 안에 자기 언어 · 제목 · 스타일 · 초점을 가진
        별도의 문서가 들어갑니다.
      </>
    ),
    predict:
      '먼저 예상해 보세요. iframe에 title 속성을 잘 적으면, 프레임 안의 접힌 경로 버튼에도 이름이 생길까요?',
    codeLabel: '세 곳의 이름',
    answer:
      '생기지 않습니다. WCAG 기법 H64는 iframe의 title이 사용자가 어느 프레임에 들어가 살펴볼지 정하게 하는 라벨이라고 설명하고, 프레임 안의 내용에는 라벨을 붙이지 않는다고 적습니다. 이름은 세 곳에서 따로 책임집니다.',
    caption: '세 가지 이름과 책임',
    head: ['대상', '무엇을 알리나', '누가 쓰나'],
    rows: [
      ['iframe의 title 속성', '이 프레임이 무엇을 위한 것인지', '프레임을 넣는 부모 문서'],
      ['프레임 안 문서의 title과 lang', '안쪽 문서의 주제와 언어', '안쪽 문서를 만드는 쪽'],
      ['안쪽의 제목 · 조작의 이름', '안에서 무엇을 읽고 누를 수 있는지', '안쪽 문서를 만드는 쪽'],
    ],
    calloutTitle: '속성 하나로 전체를 해결했다고 쓰지 않습니다',
    callout:
      'H64는 충족 방법의 예시이고 요구 사항이 아닙니다. title을 붙였다는 사실은 프레임을 구별할 수 있다는 것까지만 말합니다. 안쪽 문서의 제목 · 언어 · 이름 · 키보드 조작은 그 문서에서 따로 확인합니다.',
    separate:
      '부모 문서의 테마 · 글자 크기 · 글꼴 · 포커스 링도 안쪽 문서에 전달되지 않습니다. 안쪽 문서는 자기 스타일을 스스로 갖습니다. 그래서 좁은 폭, 확대, 긴 번역문, 두 테마의 대비를 프레임 안에서 따로 봅니다.',
  },
  en: {
    intro: (
      <>
        The task is to read the venue route for the fictional event S17. The shadow tree in{' '}
        <PageLink locale="en" id="shadow-dom-boundaries" /> was another tree attached to the same
        document. An iframe goes one step further: it holds a separate document with its own
        language, title, styles, and focus.
      </>
    ),
    predict:
      'Predict first. If you write a good title attribute on the iframe, does the collapsed route button inside the frame get a name too?',
    codeLabel: 'Names in three places',
    answer:
      'It does not. WCAG technique H64 explains that the iframe’s title is a label that lets users decide which frame to enter and explore, and states that it does not label the content inside the frame. Names are owned in three separate places.',
    caption: 'Three names and their owners',
    head: ['What', 'What it tells', 'Who writes it'],
    rows: [
      [
        'The iframe’s title attribute',
        'What this frame is for',
        'The parent document that embeds it',
      ],
      [
        'The framed document’s title and lang',
        'The inner document’s topic and language',
        'Whoever makes the inner document',
      ],
      [
        'Inner headings and control names',
        'What can be read and pressed inside',
        'Whoever makes the inner document',
      ],
    ],
    calloutTitle: 'Do not write that one attribute solved everything',
    callout:
      'H64 is an example of a way to meet WCAG, not a requirement. Having a title only says the frame can be told apart. Check the inner document’s title, language, names, and keyboard operation in that document.',
    separate:
      'The parent’s theme, text size, font, and focus ring are not passed to the inner document either. The inner document carries its own styles. So look at narrow width, zoom, long translations, and contrast in both themes inside the frame separately.',
  },
};

export const NamesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.names.id}>
      <DocH2 {...toc.names} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <CodeBlock code={code[locale]} label={c.codeLabel} />
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>{c.separate}</p>
    </section>
  );
};
