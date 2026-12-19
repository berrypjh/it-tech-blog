'use client';

import { useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';

const DISTANCES = [22, 28] as const;
type Distance = (typeof DISTANCES)[number];

const SIDE = 20;
const RADIUS = 12;
const FIRST = 20;

const content = {
  ko: {
    practice: '실습',
    instructions:
      '어느 쪽이 간격 예외에 드는지 먼저 예측한 뒤 거리를 골라 그림과 계산을 견주어 보세요. 그림은 눌리지 않는 정적 도형입니다.',
    legend: '두 중심 사이의 거리',
    option: (distance: Distance) => `${distance} CSS px`,
    figure: (distance: Distance, overlap: boolean) =>
      `20×20 정사각형 두 개와 각 중심에 놓은 지름 24 원. 중심 사이는 ${distance}. 두 원은 ${overlap ? '겹칩니다' : '겹치지 않습니다'}.`,
    computed: '계산한 값',
    gap: '사각형 사이 틈',
    circles: '두 원의 반지름 합과 중심 간 거리',
    verdict: '간격 예외',
    overlap: '겹침',
    apart: '겹치지 않음',
    applies: '해당됨 (두 목표만 있다는 가정에서)',
    fails: '해당 안 됨. 다른 예외를 확인',
    px: 'CSS px',
    reveal: '풀이 보기',
    solution:
      '경계는 중심 간 거리 24, 곧 20×20 사각형 사이의 틈 4 CSS px입니다. 그보다 가까우면 두 원이 겹치고, 같거나 멀면 겹치지 않습니다. Understanding 문서도 20×20 목표에 4 CSS px 틈이 있는 경우를 통과하는 예로 듭니다. 그 문서는 해설이고 규범은 위의 원문입니다.',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Predict which one falls under the spacing exception, then choose a distance and compare the figure with the computation. The figure is a static drawing that takes no press.',
    legend: 'Distance between the two centers',
    option: (distance: Distance) => `${distance} CSS px`,
    figure: (distance: Distance, overlap: boolean) =>
      `Two 20 by 20 squares, each with a 24 diameter circle on its center. The centers are ${distance} apart. The two circles ${overlap ? 'overlap' : 'do not overlap'}.`,
    computed: 'Computed values',
    gap: 'Gap between the squares',
    circles: 'Sum of the two radii and the center distance',
    verdict: 'Spacing exception',
    overlap: 'overlap',
    apart: 'no overlap',
    applies: 'Applies (assuming only these two targets)',
    fails: 'Does not apply; check the other exceptions',
    px: 'CSS px',
    reveal: 'Show the solution',
    solution:
      'The boundary is a center distance of 24, that is, a 4 CSS pixel gap between 20 by 20 squares. Closer than that and the two circles overlap; equal or farther and they do not. The Understanding document also gives 20 by 20 targets with a 4 CSS pixel gap as a passing example. That document is guidance, and the normative text is the quote above.',
  },
};

/** 20×20 목표 둘의 중심 간 거리를 바꿔, 지름 24 원이 겹치는지만 견주는 정적 그림. 실제로 눌리는 작은 버튼은 만들지 않는다. */
export const SpacingDemo = () => {
  const c = useLang(content);
  const [distance, setDistance] = useState<Distance>(22);
  const overlap = RADIUS * 2 > distance;
  const centers = [FIRST, FIRST + distance];

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <fieldset className="flex flex-wrap gap-md text-xsm">
        <legend className="mb-sm font-semiBold text-text-default">{c.legend}</legend>
        {DISTANCES.map((value) => (
          <label key={value} className="inline-flex min-h-[2.75rem] items-center gap-sm">
            <input
              type="radio"
              name="spacing-distance"
              checked={distance === value}
              onChange={() => setDistance(value)}
            />
            {c.option(value)}
          </label>
        ))}
      </fieldset>
      <svg
        role="img"
        aria-label={c.figure(distance, overlap)}
        viewBox="0 0 68 40"
        className="w-full max-w-[26rem] text-text-default"
      >
        {centers.map((x) => (
          <rect
            key={`square-${x}`}
            x={x - SIDE / 2}
            y={20 - SIDE / 2}
            width={SIDE}
            height={SIDE}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        ))}
        {centers.map((x) => (
          <circle
            key={`circle-${x}`}
            cx={x}
            cy={20}
            r={RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="2 1.5"
          />
        ))}
      </svg>
      <ObservedPanel
        title={c.computed}
        source="computed"
        rows={[
          [c.gap, `${distance - SIDE} ${c.px}`],
          [c.circles, `${RADIUS * 2} / ${distance} — ${overlap ? c.overlap : c.apart}`],
          [c.verdict, overlap ? c.fails : c.applies],
        ]}
      />
      <details className="rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <p className="mt-sm">{c.solution}</p>
      </details>
    </PracticeFrame>
  );
};
