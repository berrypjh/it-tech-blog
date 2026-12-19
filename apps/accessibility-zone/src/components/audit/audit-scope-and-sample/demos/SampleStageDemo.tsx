'use client';

import { useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { selectionOf, type Stage, STAGES } from '../model';

const content = {
  ko: {
    practice: '실습',
    fictional:
      '가상의 행사 서비스입니다. 고유 뷰는 30개이고, 추출 결과 V11은 교육용으로 미리 정한 값입니다.',
    legend: '표본을 어디까지 골랐는지',
    stage: {
      structured: '구조화 표본만',
      random: '무작위 표본 추가',
      process: '완전한 과정 보완',
    },
    count: (n: number) => `표본에 든 뷰: ${n}개`,
    included: '포함한 뷰',
    added: '이 단계에서 더한 뷰',
    reason: '더한 이유',
    missing: '아직 빠진 과정 단계',
    review: '다시 검토할 사유',
    none: '없음',
    reasons: {
      structured: '탐색에서 찾은 공통 뷰, 필수 기능, 유형, 상태, 외부 의존을 대표하도록 고름',
      random: '구조화 표본 10개의 10%인 1개를, 구조화 표본에 없는 20개 뷰에서 추출',
      process: 'V11이 네 단계 신청 과정의 한 단계라서 그 과정의 나머지 단계를 모두 넣음',
    },
    reviews: {
      structured: '아직 비교할 무작위 표본이 없음',
      random:
        'V11은 구조화 표본에 없던 유형(여러 단계 양식)임. 비교 단계에서 3단계로 돌아갈 사유가 됨',
      process:
        'V11은 구조화 표본에 없던 유형(여러 단계 양식)임. 비교 단계에서 3단계로 돌아갈 사유가 됨',
    },
    reveal: '풀이 보기',
  },
  en: {
    practice: 'Exercise',
    fictional:
      'A fictional event service. It has 30 unique views, and the draw result V11 is a value fixed in advance for teaching.',
    legend: 'How far the sample has been selected',
    stage: {
      structured: 'Structured sample only',
      random: 'Add the random sample',
      process: 'Complete the processes',
    },
    count: (n: number) => `Views in the sample: ${n}`,
    included: 'Included views',
    added: 'Views added at this stage',
    reason: 'Why they were added',
    missing: 'Process steps still missing',
    review: 'Reason to re-examine',
    none: 'None',
    reasons: {
      structured:
        'Chosen to represent the common views, essential functionality, types, states, and external dependencies found in exploration',
      random:
        'One view, 10% of the 10 structured samples, drawn from the 20 views not in the structured sample',
      process:
        'V11 is one step of the four-step registration process, so all remaining steps of that process are included',
    },
    reviews: {
      structured: 'No random sample to compare yet',
      random:
        'V11 is a type not present in the structured sample (a multi-step form). That is a reason to go back to Step 3 at the comparison step',
      process:
        'V11 is a type not present in the structured sample (a multi-step form). That is a reason to go back to Step 3 at the comparison step',
    },
    reveal: 'Show solution',
  },
};

const rowClass = 'flex min-w-0 flex-col gap-xs sm:flex-row sm:gap-md';
const termClass = 'shrink-0 font-semiBold text-text-default sm:w-48';

/** 표본 선택의 세 단계를 라디오로 고르면 포함한 뷰 · 더한 이유 · 빠진 과정 단계가 그 단계의 값으로 바뀐다. */
export const SampleStageDemo = ({
  instructions,
  children,
}: {
  instructions: string;
  children: React.ReactNode;
}) => {
  const c = useLang(content);
  const [stage, setStage] = useState<Stage>('structured');
  const { included, added, missing } = selectionOf(stage);
  const list = (ids: string[]) => (ids.length ? ids.join(', ') : c.none);

  return (
    <PracticeFrame label={c.practice} instructions={instructions}>
      <p className="text-xsm text-text-light">{c.fictional}</p>

      <fieldset className="flex min-w-0 flex-col gap-xs rounded-sm border border-stroke-light p-md text-xsm">
        <legend className="px-xs font-semiBold text-text-default">{c.legend}</legend>
        {STAGES.map((value) => (
          <label key={value} className="inline-flex min-h-[2.75rem] items-center gap-sm">
            <input
              type="radio"
              name="sample-stage"
              value={value}
              checked={stage === value}
              onChange={() => setStage(value)}
            />
            {c.stage[value]}
          </label>
        ))}
      </fieldset>

      <p id="sample-count" role="status" className="text-xsm font-semiBold text-text-default">
        {c.count(included.length)}
      </p>

      <dl className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md text-xsm">
        <div className={rowClass}>
          <dt className={termClass}>{c.included}</dt>
          <dd id="sample-included" className="min-w-0 break-words">
            {list(included)}
          </dd>
        </div>
        <div className={rowClass}>
          <dt className={termClass}>{c.added}</dt>
          <dd id="sample-added">{list(added)}</dd>
        </div>
        <div className={rowClass}>
          <dt className={termClass}>{c.reason}</dt>
          <dd id="sample-reason">{c.reasons[stage]}</dd>
        </div>
        <div className={rowClass}>
          <dt className={termClass}>{c.missing}</dt>
          <dd id="sample-missing">{list(missing)}</dd>
        </div>
        <div className={rowClass}>
          <dt className={termClass}>{c.review}</dt>
          <dd id="sample-review">{c.reviews[stage]}</dd>
        </div>
      </dl>

      <details className="rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <div className="mt-sm flex flex-col gap-sm">{children}</div>
      </details>
    </PracticeFrame>
  );
};
