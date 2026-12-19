import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { NormativeQuote } from '@/components/shared/NormativeQuote';
import { wcag22 } from '@/components/shared/wcag';

import { INPUT_CHECKED_ON } from '../../shared/sources';
import { SpacingDemo } from '../demos/SpacingDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '간격 예외는 원문 그대로 읽어야 합니다. 작은 목표의 경계 상자 중심에 지름 24 CSS px 원을 놓고, 그 원이 다른 목표와 교차하는지, 그리고 다른 작은 목표의 같은 원과 교차하는지를 봅니다.',
    cite: 'WCAG 2.2 — 2.5.8 Target Size (Minimum), Spacing',
    model:
      '조건을 좁혀 계산해 봅니다. 화면에 20×20 CSS px 정사각형 목표가 둘만 있고 가로로 나란하다고 가정합니다. 바꾸는 값은 두 중심 사이의 거리 하나입니다. 원의 반지름은 12이므로 두 원은 중심 사이가 24보다 가까우면 겹칩니다.',
    caption: '20×20 목표 둘의 중심 간 거리에 따른 간격 예외 (계산한 교육 예시)',
    head: ['중심 간 거리', '사각형 사이 틈', '두 원', '원과 옆 사각형', '간격 예외'],
    rows: [
      ['22 CSS px', '2 CSS px', '겹침 (12 + 12 > 22)', '따질 필요 없음', '해당 안 됨'],
      [
        '28 CSS px',
        '8 CSS px',
        '겹치지 않음 (12 + 12 < 28)',
        '닿지 않음 (원의 끝 12, 옆 사각형의 가까운 변 18)',
        '해당됨',
      ],
    ],
    limit:
      '이 표는 두 목표만 있다는 가정에서만 맞습니다. 실제 화면에서는 위아래의 목표, 모양이 사각형이 아닌 목표, 겹쳐 놓인 목표가 더 있을 수 있고, 그때는 직사각형 숫자 하나로 적합성을 정하지 않습니다. 간격 예외가 안 되면 다른 네 예외를 차례로 봅니다.',
  },
  en: {
    intro:
      'The spacing exception has to be read as written. Place a 24 CSS pixel diameter circle on the center of an undersized target’s bounding box, and see whether that circle intersects another target, and whether it intersects the same circle of another undersized target.',
    cite: 'WCAG 2.2 — 2.5.8 Target Size (Minimum), Spacing',
    model:
      'Narrow the conditions and compute. Assume the screen holds only two square targets of 20 by 20 CSS pixels, side by side. The one value that changes is the distance between their centers. The circle’s radius is 12, so the two circles overlap when the centers are closer than 24.',
    caption:
      'The spacing exception by center distance for two 20 by 20 targets (computed teaching example)',
    head: [
      'Center distance',
      'Gap between squares',
      'The two circles',
      'Circle and the other square',
      'Spacing exception',
    ],
    rows: [
      ['22 CSS px', '2 CSS px', 'Overlap (12 + 12 > 22)', 'No need to check', 'Does not apply'],
      [
        '28 CSS px',
        '8 CSS px',
        'No overlap (12 + 12 < 28)',
        'No contact (circle edge at 12, the square’s near side at 18)',
        'Applies',
      ],
    ],
    limit:
      'This table holds only under the assumption of two targets. A real screen may have targets above and below, targets that are not rectangles, and stacked targets, and then one rectangle figure does not decide conformance. When the spacing exception fails, check the other four exceptions in turn.',
  },
};

export const SpacingSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.spacing.id}>
      <DocH2 {...toc.spacing} />
      <p>{c.intro}</p>
      <NormativeQuote
        locale={locale}
        href={wcag22('target-size-minimum')}
        cite={c.cite}
        checkedOn={INPUT_CHECKED_ON}
      >
        Undersized targets (those less than 24 by 24 CSS pixels) are positioned so that if a 24 CSS
        pixel diameter circle is centered on the bounding box of each, the circles do not intersect
        another target or the circle for another undersized target;
      </NormativeQuote>
      <p>{c.model}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <SpacingDemo />
      <p>{c.limit}</p>
    </section>
  );
};
