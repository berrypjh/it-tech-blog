import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '토큰을 설계할 때 숫자가 여럿 등장합니다. 4.5:1, 3:1, 24픽셀, 44픽셀입니다. 숫자마다 기준과 등급, 적용 대상이 다릅니다. 아래 표는 WCAG 2.2의 기준을 등급별로 나눈 것입니다.',
    caption: 'WCAG 2.2 기준의 범위와 등급',
    head: ['기준', '등급', '요구하는 것', '범위 밖이거나 예외인 것'],
    rows: [
      [
        '1.4.3 명도 대비(최소)',
        'AA',
        '글자와 글자 이미지 4.5:1, 큰 글자 3:1',
        '비활성 컴포넌트의 글자, 순수 장식, 로고',
      ],
      [
        '1.4.11 비텍스트 명도 대비',
        'AA',
        '컴포넌트와 상태를 식별하는 데 필요한 시각 정보, 이해에 필요한 그래픽이 인접 색과 3:1',
        '비활성 컴포넌트, 브라우저가 정하고 저자가 바꾸지 않은 모양',
      ],
      ['2.4.7 초점 표시', 'AA', '키보드 초점 표시가 보임', '—'],
      [
        '2.4.11 초점이 가려지지 않음(최소)',
        'AA',
        '초점을 받은 컴포넌트가 저자가 만든 콘텐츠에 완전히 가려지지 않음',
        '일부만 가려진 경우는 이 기준의 실패가 아님',
      ],
      [
        '2.4.13 초점 모양',
        'AAA',
        '2 CSS 픽셀 두께 둘레만큼의 면적, 초점 전후 같은 픽셀의 대비 3:1',
        '브라우저가 정하고 저자가 바꾸지 않은 표시',
      ],
      [
        '2.5.8 목표 크기(최소)',
        'AA',
        '24 × 24 CSS 픽셀',
        '간격, 동등한 다른 컨트롤, 문장 안, 브라우저가 정한 크기, 필수적 표현',
      ],
      ['2.5.5 목표 크기(강화)', 'AAA', '44 × 44 CSS 픽셀', '—'],
      [
        '2.3.3 상호작용에 의한 애니메이션',
        'AAA',
        '상호작용으로 생기는 모션 애니메이션을 끌 수 있음',
        '기능이나 정보 전달에 필수적인 애니메이션',
      ],
    ],
    after:
      '표의 요구 칸은 원문을 줄여 옮긴 해설입니다. 판정할 때는 참고 자료의 원문을 봅니다. 이 표에서 조심할 곳은 세 군데입니다. 초점 표시의 2픽셀과 3:1은 AAA인 2.4.13의 내용이고, AA에서 요구하는 것은 표시가 보이고 완전히 가려지지 않는 것입니다. 44픽셀은 AAA이고 AA는 24픽셀에 예외가 붙습니다. 그리고 초점 표시도 인접한 배경과의 대비를 1.4.11이 다룹니다.',
    calloutTitle: '제품 결정과 기준 충족은 다른 문장입니다',
    callout:
      '이 존은 모션 줄이기 설정을 제공하고, 예제 버튼의 최소 높이를 2.75rem으로 잡았습니다. 둘 다 이 제품이 고른 결정입니다. “설정을 제공한다”는 문장은 “2.3.3을 충족한다”와 같지 않고, “2.75rem으로 정했다”는 문장은 “2.5.5를 충족한다”와 같지 않습니다. 충족 여부는 실제 화면에서 범위를 정해 평가한 뒤에 적습니다.',
  },
  en: {
    intro:
      'Several numbers appear when designing tokens: 4.5:1, 3:1, 24 pixels, 44 pixels. Each number has a different criterion, level, and scope. The table below separates WCAG 2.2 criteria by level.',
    caption: 'Scope and level of WCAG 2.2 criteria',
    head: ['Criterion', 'Level', 'What it requires', 'Out of scope or excepted'],
    rows: [
      [
        '1.4.3 Contrast (Minimum)',
        'AA',
        'Text and images of text 4.5:1; large text 3:1',
        'Text in inactive components, pure decoration, logotypes',
      ],
      [
        '1.4.11 Non-text Contrast',
        'AA',
        'Visual information required to identify components and states, and graphics needed for understanding, 3:1 against adjacent colors',
        'Inactive components; appearance set by the browser and not modified by the author',
      ],
      ['2.4.7 Focus Visible', 'AA', 'The keyboard focus indicator is visible', '—'],
      [
        '2.4.11 Focus Not Obscured (Minimum)',
        'AA',
        'A focused component is not entirely hidden by author-created content',
        'Partly covered is not a failure of this criterion',
      ],
      [
        '2.4.13 Focus Appearance',
        'AAA',
        'An area as large as a 2 CSS pixel thick perimeter; 3:1 between the same pixels focused and unfocused',
        'Indicators set by the browser and not modified by the author',
      ],
      [
        '2.5.8 Target Size (Minimum)',
        'AA',
        '24 by 24 CSS pixels',
        'Spacing, an equivalent control, inline in a sentence, size set by the browser, essential presentation',
      ],
      ['2.5.5 Target Size (Enhanced)', 'AAA', '44 by 44 CSS pixels', '—'],
      [
        '2.3.3 Animation from Interactions',
        'AAA',
        'Motion animation triggered by interaction can be disabled',
        'Animation essential to the functionality or the information conveyed',
      ],
    ],
    after:
      'The requirement cells are a shortened explanation of the original. When judging, read the original in the references. Three places in this table need care. The 2 pixels and 3:1 for focus indication belong to 2.4.13, which is AAA; what AA requires is that the indicator is visible and not entirely hidden. 44 pixels is AAA, and AA is 24 pixels with exceptions. And 1.4.11 also covers the contrast of the focus indicator against the adjacent background.',
    calloutTitle: 'A product decision and meeting a criterion are different sentences',
    callout:
      'This zone offers a reduce-motion setting and sets the minimum height of the example buttons to 2.75rem. Both are decisions this product made. “It offers a setting” is not the same as “it meets 2.3.3”, and “it is set to 2.75rem” is not the same as “it meets 2.5.5”. Write conformance only after evaluating a defined scope on the real screen.',
  },
};

export const CriteriaSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.criteria.id}>
      <DocH2 {...toc.criteria} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
