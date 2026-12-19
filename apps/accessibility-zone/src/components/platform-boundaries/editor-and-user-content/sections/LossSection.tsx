import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `<!-- 붙여 넣은 입력 (고정 사례) -->
<h2>준비물</h2>
<ul><li>신분증</li><li>노트북</li></ul>
<img src="sign.png" alt="행사장 입구는 3층 동쪽 문입니다.">

<!-- 정제 뒤의 출력 (고정 사례): 허용 목록에 h2와 alt가 없었다 -->
<p><b>준비물</b></p>
<ul><li>신분증</li><li>노트북</li></ul>
<img src="sign.png">`,
  en: `<!-- pasted input (fixed case) -->
<h2>What to bring</h2>
<ul><li>Photo ID</li><li>Laptop</li></ul>
<img src="sign.png" alt="The venue entrance is the east door on the third floor.">

<!-- output after sanitizing (fixed case): h2 and alt were not on the allowlist -->
<p><b>What to bring</b></p>
<ul><li>Photo ID</li><li>Laptop</li></ul>
<img src="sign.png">`,
};

const content = {
  ko: {
    intro:
      '실습의 편집기에는 붙여넣기 · HTML 정제 · 다른 형식으로 내보내기가 없습니다. 자유롭게 쓰는 리치 텍스트 편집기에는 그런 변환 단계가 여럿 있고, 정보는 그 단계에서 사라집니다. 여기서는 실행하지 않고 고정된 입력과 출력으로 진단하는 법만 봅니다.',
    codeLabel: '입력과 출력을 나란히 두기 (정적 예시, 실행하지 않음)',
    after:
      '편집 화면에서는 멀쩡해 보였더라도, 저장된 출력을 입력과 나란히 두면 무엇이 빠졌는지 보입니다. 위 사례에서는 목록은 남았고 제목 요소와 alt 속성이 사라졌습니다.',
    caption: '변환 단계별로 볼 것',
    head: ['단계', '입력과 출력에서 견줄 것', '빠졌을 때 조치할 곳'],
    rows: [
      [
        '붙여넣기',
        '다른 문서에서 가져온 제목 · 목록 · 표 머리글 · alt',
        '편집기의 붙여넣기 처리. 도구 제작자나 설정',
      ],
      [
        '정제 (허용 목록)',
        '허용된 요소와 속성 목록에 제목 수준, alt, lang, 표 머리글이 있는지',
        '정제 규칙을 가진 서버나 라이브러리 설정',
      ],
      [
        '저장과 다시 불러오기',
        '저장한 것을 다시 열었을 때 같은 구조인지',
        '저장 형식과 불러오는 변환',
      ],
      [
        '내보내기 (메일, PDF, 피드)',
        '다른 형식에서도 제목 · 목록 · 대안이 남는지',
        '내보내는 변환. 남길 수 없으면 무엇이 빠지는지 작성자에게 알림',
      ],
    ],
    atag: 'ATAG 2.0의 B.1.2.1은 구조를 바꾸거나 다른 형식으로 옮기는 변환에서, B.1.2.2는 도구 안의 복사와 붙여넣기에서 접근성 정보를 보존하는 것을 다룹니다. 보존할 수 없는 경우의 선택지도 함께 적혀 있으므로 판정할 때는 원문을 읽습니다.',
    calloutTitle: '이 글은 실제 CMS를 검증하지 않았습니다',
    callout:
      '위 입력과 출력은 진단 방법을 보이려고 만든 고정 사례입니다. 특정 편집기나 정제 라이브러리의 동작이 아닙니다. 자신의 서비스에서는 같은 입력을 실제로 넣고 저장된 출력을 직접 읽어 기록합니다.',
  },
  en: {
    intro:
      'The exercise’s editor has no paste, HTML sanitizing, or export to another format. A free-form rich text editor has several such conversion steps, and information disappears in them. Here nothing runs; you only see how to diagnose with a fixed input and output.',
    codeLabel: 'Input and output side by side (static example, not run)',
    after:
      'Even if it looked fine on the editing screen, putting the saved output beside the input shows what is missing. In the case above the list stayed, and the heading element and the alt attribute are gone.',
    caption: 'What to look at in each conversion step',
    head: ['Step', 'What to compare between input and output', 'Where to act when it is lost'],
    rows: [
      [
        'Paste',
        'Headings, lists, table headers, and alt brought from another document',
        'The editor’s paste handling: the tool maker or its settings',
      ],
      [
        'Sanitizing (allowlist)',
        'Whether heading levels, alt, lang, and table headers are on the list of allowed elements and attributes',
        'The server or library settings that hold the sanitizing rules',
      ],
      [
        'Save and reload',
        'Whether what was saved has the same structure when opened again',
        'The storage format and the conversion that loads it',
      ],
      [
        'Export (mail, PDF, feed)',
        'Whether headings, lists, and alternatives stay in the other format',
        'The exporting conversion. If they cannot stay, tell the author what is lost',
      ],
    ],
    atag: 'In ATAG 2.0, B.1.2.1 covers preserving accessibility information in transformations that restructure or recode content, and B.1.2.2 covers copy and paste inside the tool. They also list options for when it cannot be preserved, so read the original when you judge.',
    calloutTitle: 'This page did not verify a real CMS',
    callout:
      'The input and output above are a fixed case made to show the diagnosis method. They are not the behavior of any particular editor or sanitizing library. In your own service, feed the same input for real and read the saved output yourself to record it.',
  },
};

export const LossSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.loss.id}>
      <DocH2 {...toc.loss} />
      <p>{c.intro}</p>
      <CodeBlock code={code[locale]} label={c.codeLabel} tone="bad" />
      <p>{c.after}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.atag}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
