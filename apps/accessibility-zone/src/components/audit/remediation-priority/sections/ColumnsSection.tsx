import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '순서를 정할 때 흔히 네 가지를 한 낱말로 뭉칩니다. “심각한 A 수준 문제라 먼저 고친다” 같은 문장입니다. 네 가지는 서로 다른 질문에 답하므로 다른 열에 둡니다.',
    caption: '네 열을 따로 적은 표 (가상의 예시 판단)',
    head: [
      '발견',
      '심각도 (사용자에게 일어나는 일)',
      '배포 전 조치 순서와 근거',
      '기준 수준',
      '수정 비용',
    ],
    rows: [
      [
        'F-01',
        '과업을 시작하지 못하거나 잘못 조작함. 동등하지 않은 대안이 있음',
        '2. 공용 부품이라 한 번 고치면 소비 화면 두 곳에 반영됨. 대안이 남아 있는 동안은 F-02 다음',
        'WCAG 2.2 4.1.2, A (21.4의 A 행)',
        '작음. 부품의 이름 규칙 한 곳',
      ],
      [
        'F-02',
        '과업이 완전히 막히고 입력 내용을 잃음. 대안 없음. 시간 제약 있음',
        '1. 대안이 없고 복구할 수 없는 손실이 생김. 빈도는 모르지만 0으로 보지 않음',
        '이 페이지에서 판정하지 않음',
        '중간. 창의 초점 처리와 검사 추가',
      ],
      [
        'F-03',
        '과업은 끝남. 뷰마다 이동이 길어짐',
        '3. 범위는 가장 넓지만 막지 않음. 공통 머리말 한 곳을 고치면 됨',
        '이 페이지에서 판정하지 않음',
        '작음. 공통 머리말 한 곳',
      ],
    ],
    after:
      '순서는 수준 열에서 나오지 않았습니다. F-02와 F-03은 수준이 아직 판정되지 않았는데도 순서가 정해졌습니다. 순서의 근거는 사용자에게 일어나는 일, 대안, 범위입니다. 수준은 어떤 적합성 목표에 걸리는지를 알려 주고, 비용은 일정을 잡을 때 씁니다. 비용이 작다고 순서가 앞서지 않고, 비용이 크다고 미충족이 사라지지도 않습니다.',
    noSum:
      '이 표는 점수를 더하지 않습니다. “차단 3점, 범위 2점”처럼 숫자로 바꿔 더하면, 과업을 완전히 막는 한 건과 조금 불편한 여러 건이 같은 합계가 될 수 있습니다. 그 합계는 근거를 가리고, 받는 사람이 따져 볼 수 없습니다. 대신 순서 옆에 근거를 문장으로 적습니다.',
    waiverTitle: '유예를 적는 법',
    waiver: [
      'F-03을 다음 배포로 미루기로 했다면 유예 기록을 남깁니다. 승인한 역할, 기한, 기한이 지났을 때의 조치, 그동안의 임시 대안을 적습니다. 유예는 일정에 대한 결정이고 판정을 바꾸지 않습니다. 실패를 보인 증거와 미충족 판정은 그대로 둡니다. 예외와 유예의 기록은 ',
      '에서 다뤘습니다.',
    ],
    waiverCaption: 'F-03 유예 기록 (가상의 채운 예)',
    waiverHead: ['항목', '내용'],
    waiverRows: [
      ['승인한 역할', '제품 책임자 (이름은 적지 않음)'],
      ['기한', '다음 정기 배포'],
      ['만료 시 조치', '기한까지 고치지 못하면 배포를 막는 항목으로 올림'],
      ['임시 대안', '없음. 사용자에게 남는 영향을 보고서 요약에 적음'],
      ['유지하는 증거', '표본 14개 뷰의 관찰 기록과 판정 행'],
    ],
  },
  en: {
    intro:
      'When setting an order, four things are often packed into one word, as in “a severe Level A problem, so fix it first”. The four answer different questions, so they go in different columns.',
    caption: 'A table with the four columns apart (fictional example judgment)',
    head: [
      'Finding',
      'Severity (what happens to the user)',
      'Order of action before release, with grounds',
      'Criterion level',
      'Cost of the fix',
    ],
    rows: [
      [
        'F-01',
        'The task cannot start or is mis-operated. A non-equivalent alternative exists',
        '2. A shared part, so one fix reaches both consumer screens. While the alternative remains, after F-02',
        'WCAG 2.2 4.1.2, A (the A row of 21.4)',
        'Small. One place, the naming rule of the part',
      ],
      [
        'F-02',
        'The task is completely blocked and input is lost. No alternative. Time constraint',
        '1. No alternative and an unrecoverable loss. Frequency unknown but not treated as zero',
        'Not judged on this page',
        'Medium. Focus handling of the window, plus checks',
      ],
      [
        'F-03',
        'The task finishes. Movement is longer on every view',
        '3. The widest spread but not blocking. Fixed in one place, the common header',
        'Not judged on this page',
        'Small. One place, the common header',
      ],
    ],
    after:
      'The order did not come from the level column. F-02 and F-03 have an order although their level is not yet judged. The grounds for the order are what happens to the user, the alternative, and the spread. The level tells which conformance target is at stake, and the cost is used when scheduling. A small cost does not move an item ahead, and a large cost does not make a failure disappear.',
    noSum:
      'This table does not add scores. Turn it into numbers such as “blocking 3, spread 2” and add them, and one item that blocks a task completely can total the same as several mildly inconvenient ones. That total hides the grounds, and the recipient cannot examine it. Instead write the grounds as a sentence beside the order.',
    waiverTitle: 'How to write a deferral',
    waiver: [
      'If F-03 is postponed to the next release, leave a deferral record: the approving role, the deadline, the action when the deadline passes, and the temporary alternative meanwhile. A deferral is a decision about schedule and does not change the verdict. The evidence of failure and the not-met verdict stay. Records of exceptions and deferrals were covered in ',
      '.',
    ],
    waiverCaption: 'F-03 deferral record (fictional filled-in example)',
    waiverHead: ['Item', 'Content'],
    waiverRows: [
      ['Approving role', 'Product owner (no name written)'],
      ['Deadline', 'The next regular release'],
      ['Action on expiry', 'If not fixed by the deadline, raised to an item that blocks release'],
      ['Temporary alternative', 'None. The impact left for users is written in the report summary'],
      ['Evidence kept', 'Observation records of the 14 sampled views and the verdict rows'],
    ],
  },
};

export const ColumnsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.columns.id}>
      <DocH2 {...toc.columns} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <p>{c.noSum}</p>
      <p>
        <strong className="text-text-default">{c.waiverTitle}</strong>
      </p>
      <p>
        {c.waiver[0]}
        <PageLink locale={locale} id="evidence-management" hash="false-positives-and-waivers" />
        {c.waiver[1]}
      </p>
      <DocTable caption={c.waiverCaption} head={c.waiverHead} rows={c.waiverRows} />
    </section>
  );
};
