import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const code = {
  ko: `<!-- 아이콘은 16px, 눌리는 영역은 버튼 전체인 44px -->
<button type="button" class="icon-button">
  <svg width="16" height="16" aria-hidden="true">…</svg>
  <span class="visually-hidden">B 기조 강연 즐겨찾기</span>
</button>

.icon-button {
  display: inline-grid;
  place-items: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
}`,
  en: `<!-- The icon is 16px; the pressable area is the whole 44px button -->
<button type="button" class="icon-button">
  <svg width="16" height="16" aria-hidden="true">…</svg>
  <span class="visually-hidden">Favorite B Keynote</span>
</button>

.icon-button {
  display: inline-grid;
  place-items: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
}`,
};

const content = {
  ko: {
    task: '과업은 행사 목록에서 한 회차를 즐겨찾기에 넣는 일입니다. 먼저 예측해 보세요. 16px짜리 별 아이콘이 있다면 이 목표의 크기는 16px일까요?',
    answer:
      '그렇게 정해지지 않습니다. 기준이 말하는 목표는 포인터 동작을 받아들이는 화면 영역입니다. 아이콘이 작아도 버튼의 안쪽 여백까지 눌린다면 그 영역 전체가 목표입니다. 반대로 아이콘만 눌리게 만들었다면 큰 여백은 목표에 들지 않습니다.',
    codeLabel: '아이콘보다 큰 눌리는 영역',
    levels:
      '목표 크기에는 수준이 다른 기준이 둘 있습니다. 2.5.8 Target Size (Minimum)는 AA이고 24×24 CSS px을 요구합니다. 2.5.5 Target Size (Enhanced)는 AAA이고 44×44 CSS px을 요구합니다. 플랫폼의 디자인 안내서가 권하는 크기는 pt나 dp 같은 각자의 단위로 적혀 있어, CSS px로 적힌 이 두 기준과 숫자만 떼어 섞지 않습니다.',
    caption: '2.5.8의 다섯 예외 (하나라도 맞으면 24×24보다 작아도 됨)',
    head: ['예외', '조건', '판정할 때 보는 것'],
    rows: [
      [
        '간격',
        '작은 목표마다 지름 24 CSS px 원을 놓았을 때 다른 목표나 다른 작은 목표의 원과 교차하지 않음',
        '경계 상자의 중심, 이웃 목표와의 거리',
      ],
      [
        '동등한 대상',
        '같은 페이지에 같은 기능을 하면서 이 기준을 충족하는 다른 컨트롤이 있음',
        '기능이 정말 같은지, 그 컨트롤의 크기',
      ],
      [
        '인라인',
        '목표가 문장 안에 있거나, 목표가 아닌 글의 줄 높이에 크기가 묶임',
        '본문 속 링크인지, 따로 놓인 컨트롤인지',
      ],
      [
        '사용자 에이전트',
        '크기를 사용자 에이전트가 정했고 작성자가 바꾸지 않음',
        '기본 모양을 CSS로 고쳤는지',
      ],
      ['필수', '그 표현이 필수이거나 법으로 요구됨', '다른 표현으로는 정보를 전할 수 없는지'],
    ],
    calloutTitle: '모든 목표에 24px 여백을 두르라는 규칙이 아닙니다',
    callout:
      '24×24 이상인 목표는 서로 붙어 있어도 이 기준을 충족합니다. 간격 예외는 그보다 작은 목표에만 쓰는 길이고, 그때도 여백의 너비가 아니라 원의 교차를 봅니다.',
  },
  en: {
    task: 'The task is adding one session to favorites in an event list. Predict first. If there is a 16px star icon, is this target 16px in size?',
    answer:
      'That does not settle it. The target in the criterion is the region of the display that accepts a pointer action. Even with a small icon, if the button’s padding also takes the press, that whole region is the target. Conversely, if only the icon takes the press, large padding is not part of the target.',
    codeLabel: 'A pressable area larger than the icon',
    levels:
      'Two criteria at different levels cover target size. 2.5.8 Target Size (Minimum) is AA and requires 24 by 24 CSS pixels. 2.5.5 Target Size (Enhanced) is AAA and requires 44 by 44 CSS pixels. Sizes recommended by platform design guides are written in their own units such as pt or dp, so do not lift the numbers and mix them with these two criteria written in CSS pixels.',
    caption: 'The five exceptions of 2.5.8 (meeting any one allows less than 24 by 24)',
    head: ['Exception', 'Condition', 'What to look at'],
    rows: [
      [
        'Spacing',
        'With a 24 CSS pixel circle on each undersized target, it does not intersect another target or another undersized target’s circle',
        'The center of the bounding box and the distance to neighbors',
      ],
      [
        'Equivalent',
        'Another control on the same page achieves the function and meets this criterion',
        'Whether the function is truly the same, and that control’s size',
      ],
      [
        'Inline',
        'The target is in a sentence, or its size is constrained by the line-height of non-target text',
        'A link inside running text, or a control placed on its own',
      ],
      [
        'User agent control',
        'The size is determined by the user agent and not modified by the author',
        'Whether CSS changed the default appearance',
      ],
      [
        'Essential',
        'The presentation is essential or legally required',
        'Whether no other presentation can convey the information',
      ],
    ],
    calloutTitle: 'This is not a rule to wrap every target in 24px of margin',
    callout:
      'Targets of 24 by 24 or more meet this criterion even when they touch. The spacing exception is a path only for smaller targets, and even then it looks at intersecting circles, not at the width of a margin.',
  },
};

export const SizeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.size.id}>
      <DocH2 {...toc.size} />
      <p>{c.task}</p>
      <p>{c.answer}</p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <p>{c.levels}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
