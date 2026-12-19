import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    given:
      '주어진 값(교육용): 대상은 도움말 문서 V07의 본문 문단입니다. 글자는 16 CSS px, 보통 굵기입니다. 장식, 로고, 비활성 요소가 아닌 실제 본문이고, 글자와 배경의 대비는 4.0:1로 측정됐다고 가정합니다.',
    basis: [
      '두 문서의 대비 항목이 무엇을 요구하는지는 ',
      '에서 원문과 함께 견줬습니다. 여기서는 증거가 더해질 때 각 행이 어떻게 되는지만 봅니다.',
    ],
    predict:
      '먼저 예상해 보세요. “화면 확대가 되는지”를 아직 확인하지 않았다면 두 문서의 판정은 각각 무엇일까요?',
    caption: '대비 4.0:1의 판정: 확대 조건의 증거에 따른 세 경우',
    head: ['확대 조건의 증거', 'WCAG 2.2 — 1.4.3 (AA)', 'KWCAG 2.2 — 5.4.3'],
    rows: [
      ['아직 없음', '미충족', '미확인'],
      ['조건을 만족한다고 확인', '미충족', '충족'],
      ['조건을 만족하지 못한다고 확인', '미충족', '미충족'],
    ],
    answer:
      'WCAG 1.4.3은 미충족이고 KWCAG 5.4.3은 미확인입니다. WCAG의 판정은 세 경우 모두 같습니다.',
    wcag: 'WCAG 1.4.3의 기본 요구는 4.5:1이고, 낮은 값이 허용되는 것은 큰 글자, 부수적인 글자, 로고입니다. 16 CSS px 보통 굵기는 큰 글자가 아니고 주어진 값에서 다른 예외도 없습니다. 이 항목에는 확대 가능 여부에 따른 조건이 없으므로, 확대 증거가 어떻게 나오든 4.0:1은 4.5:1에 미달합니다.',
    kwcag:
      'KWCAG 5.4.3도 기본은 4.5 대 1입니다. 다만 화면 확대가 가능하도록 구현한 텍스트 콘텐츠는 3 대 1까지 낮출 수 있다는 조건이 있습니다. 그래서 4.0:1의 판정은 그 조건이 입증되는지에 달려 있습니다. 증거가 없으면 충족도 미충족도 아닌 미확인입니다.',
    rowCaption: '보고서에 적는 두 행 (확대 증거가 아직 없는 경우)',
    rowHead: ['열', 'WCAG 행', 'KWCAG 행'],
    row: [
      ['문서 · 판본', 'WCAG 2.2 (W3C 권고, 2024-12-12)', 'KWCAG 2.2 (KS X OT0003:2022)'],
      ['항목 · 수준', '1.4.3 Contrast (Minimum), AA', '5.4.3 텍스트 콘텐츠의 명도 대비'],
      ['대상 · 상태', 'V07 본문 문단, 기본 상태', 'V07 본문 문단, 기본 상태'],
      [
        '적용 조건',
        '보이는 글자. 16 CSS px 보통 굵기라 큰 글자가 아님',
        '보이는 텍스트 콘텐츠. 큰 폰트 조건에 해당하지 않음',
      ],
      [
        '예외와 증거',
        '부수적인 글자 · 로고 아님 (주어진 값)',
        '로고 · 장식 · 초점 시 대비 증가 아님 (주어진 값). 확대 조건: 증거 없음',
      ],
      ['측정 · 출처', '4.0:1 (가정한 측정값)', '4.0:1 (가정한 측정값)'],
      ['판정', '미충족', '미확인'],
      [
        '미확인과 다음 확인',
        '없음',
        '화면 확대 구현 조건을 만족하는지. 프로젝트가 정한 확인 방법으로 실제 뷰에서 확인',
      ],
    ],
    calloutTitle: '확대 조건의 증거로 쓰지 않는 것',
    callout:
      '이 페이지에는 확대를 흉내 내는 데모가 없습니다. 글자 크기를 CSS로 키워 보이는 모형은 실제 뷰가 조건을 만족한다는 증거가 아닙니다. 조건을 어떻게 확인할지는 원문과 프로젝트의 확인 절차로 정하고, 그 절차와 결과를 행에 적습니다.',
    notOpposite:
      '두 문서의 판정이 늘 갈리는 것은 아닙니다. 같은 문단이 4.6:1이라면 두 행 모두 충족이고, 2.8:1이라면 확대 조건과 무관하게 두 행 모두 미충족입니다. 갈리는 것은 값이 3:1과 4.5:1 사이에 있고 KWCAG의 조건이 문제가 될 때입니다.',
    change:
      '바꿔 볼 조건: 같은 4.0:1인데 글자가 24 CSS px 굵은 제목이라면 두 행의 “적용 조건”과 판정이 어떻게 바뀌는지 적어 보세요. 크기 조건은 두 문서의 원문에서 각각 확인합니다.',
  },
  en: {
    given:
      'Given values (for teaching): the target is a body paragraph of the help document V07. The text is 16 CSS px, regular weight. It is real body text, not decoration, a logo, or an inactive element, and the contrast of text against background is assumed to have been measured at 4.0:1.',
    basis: [
      'What the contrast items of the two documents require was compared with the original text in ',
      '. Here we look only at what happens to each row as evidence is added.',
    ],
    predict:
      'Predict first. If “whether the screen can be zoomed” has not been checked yet, what is the verdict under each document?',
    caption: 'Verdicts for contrast 4.0:1: three cases by evidence for the zoom condition',
    head: ['Evidence for the zoom condition', 'WCAG 2.2 — 1.4.3 (AA)', 'KWCAG 2.2 — 5.4.3'],
    rows: [
      ['None yet', 'Not met', 'Unknown'],
      ['Confirmed that the condition is satisfied', 'Not met', 'Met'],
      ['Confirmed that the condition is not satisfied', 'Not met', 'Not met'],
    ],
    answer:
      'WCAG 1.4.3 is not met and KWCAG 5.4.3 is unknown. The WCAG verdict is the same in all three cases.',
    wcag: 'The base requirement of WCAG 1.4.3 is 4.5:1, and lower values are allowed for large text, incidental text, and logotypes. 16 CSS px regular weight is not large text, and no other exception applies in the given values. This item has no condition based on whether zoom is possible, so however the zoom evidence turns out, 4.0:1 falls short of 4.5:1.',
    kwcag:
      'KWCAG 5.4.3 also has 4.5 to 1 as the default. But it has a condition that text content implemented so the screen can be zoomed may go down to 3 to 1. So the verdict for 4.0:1 depends on whether that condition is demonstrated. With no evidence it is neither met nor not met, but unknown.',
    rowCaption: 'The two rows written in the report (when there is no zoom evidence yet)',
    rowHead: ['Column', 'WCAG row', 'KWCAG row'],
    row: [
      [
        'Document, version',
        'WCAG 2.2 (W3C Recommendation, 12 December 2024)',
        'KWCAG 2.2 (KS X OT0003:2022)',
      ],
      ['Item, level', '1.4.3 Contrast (Minimum), AA', '5.4.3 Contrast of text content'],
      ['Target, state', 'V07 body paragraph, default state', 'V07 body paragraph, default state'],
      [
        'Applicability',
        'Visible text. 16 CSS px regular weight, so not large text',
        'Visible text content. Does not fall under the large font condition',
      ],
      [
        'Exception and evidence',
        'Not incidental text or a logotype (given values)',
        'Not a logo, decoration, or contrast that increases on focus (given values). Zoom condition: no evidence',
      ],
      ['Measurement, source', '4.0:1 (assumed measurement)', '4.0:1 (assumed measurement)'],
      ['Verdict', 'Not met', 'Unknown'],
      [
        'Unknowns and next check',
        'None',
        'Whether the zoom implementation condition is satisfied. Confirm on the real view with the method the project has set',
      ],
    ],
    calloutTitle: 'What is not used as evidence for the zoom condition',
    callout:
      'This page has no demo that imitates zoom. A mock that enlarges text with CSS is not evidence that the real view satisfies the condition. Decide how to confirm the condition from the original text and the project’s checking procedure, and write that procedure and its result in the row.',
    notOpposite:
      'The verdicts of the two documents do not always diverge. If the same paragraph were 4.6:1, both rows are met; if 2.8:1, both rows are not met regardless of the zoom condition. They diverge when the value is between 3:1 and 4.5:1 and the KWCAG condition is at issue.',
    change:
      'A condition to change: write how the “applicability” and verdict of the two rows change if the same 4.0:1 is on a 24 CSS px bold heading. Confirm the size condition in the original text of each document.',
  },
};

export const ContrastSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.contrast.id}>
      <DocH2 {...toc.contrast} />
      <p>{c.given}</p>
      <p>
        {c.basis[0]}
        <PageLink locale={locale} id="kwcag-and-wcag" hash="compare-contrast" />
        {c.basis[1]}
      </p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.wcag}</p>
      <p>{c.kwcag}</p>
      <DocTable caption={c.rowCaption} head={c.rowHead} rows={c.row} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>{c.notOpposite}</p>
      <p>{c.change}</p>
    </section>
  );
};
