import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 EVT-17 한 건에서 출발해, 같은 종류의 문제가 서비스의 어디에 더 있는지를 근거 있게 살펴보는 것입니다. 살펴볼 곳을 정하는 절차로 WCAG-EM을 씁니다.',
    predict: '먼저 예상해 보세요. WCAG-EM을 따라 평가하면 “WCAG 2.2 적합”이라고 쓸 수 있을까요?',
    caption: '세 문서 · 제도의 자리',
    head: ['', '무엇인가', '정하는 것', '정하지 않는 것'],
    rows: [
      [
        'WCAG 2.2',
        'W3C 권고 (2024-12-12). 규범',
        '성공 기준과 적합성 요구사항',
        '평가를 어떤 순서로 할지',
      ],
      [
        'WCAG-EM 2.0',
        'W3C Group Note (2026-07-23). 평가 방법론',
        '범위 정하기, 탐색, 표본, 평가, 보고의 절차',
        '새 요구사항. WCAG 2를 더하거나 바꾸지 않음',
      ],
      [
        '인증 · 품질마크 제도',
        '기관이 운영하는 별도의 제도',
        '그 제도의 심사 기준과 절차',
        'WCAG나 WCAG-EM의 내용. 이 페이지는 다루지 않음',
      ],
    ],
    answer:
      '그것만으로는 쓸 수 없습니다. 원문은 이 방법론만으로는 WCAG 2 적합성 주장을 할 수 없다고 적고 있습니다. 표본을 평가한 결과는 표본에 대한 결과입니다.',
    terms:
      'WCAG-EM 2.0은 평가 단위를 “뷰”라고 부릅니다. 웹 페이지, 문서, 소프트웨어의 한 화면처럼 적합성을 따지는 단위입니다. 평가 대상 전체는 “디지털 제품”, 표본에 든 뷰는 “표본”이라고 부릅니다. 이 페이지도 같은 말을 씁니다.',
    conf: [
      'WCAG 2.2의 적합성 요구사항 가운데 두 가지가 표본과 직접 이어집니다. 전체 페이지(5.2.2)는 페이지의 일부를 빼고는 적합할 수 없다는 것이고, 완전한 과정(5.2.3)은 과정에 속한 모든 페이지가 그 수준을 충족해야 한다는 것입니다. 적합성 판단은 ',
      '에서 다뤘습니다.',
    ],
    calloutTitle: '작은 대상은 전부 봅니다',
    callout:
      '원문은 가능하면 디지털 제품 전체를 평가하도록 권하고, 그 경우 표본 절차를 건너뛸 수 있다고 적습니다. 뷰가 몇 개뿐인 서비스라면 전부 평가합니다. 표본은 전부 볼 수 없을 때의 방법입니다.',
  },
  en: {
    intro:
      'The task starts from the one case EVT-17 and looks, with a basis, at where else in the service the same kind of problem exists. WCAG-EM is the procedure used to decide where to look.',
    predict:
      'Predict first. If you evaluate following WCAG-EM, can you write “conforms to WCAG 2.2”?',
    caption: 'Where three documents and schemes sit',
    head: ['', 'What it is', 'What it defines', 'What it does not define'],
    rows: [
      [
        'WCAG 2.2',
        'W3C Recommendation (12 December 2024). Normative',
        'Success criteria and conformance requirements',
        'The order in which to evaluate',
      ],
      [
        'WCAG-EM 2.0',
        'W3C Group Note (23 July 2026). Evaluation methodology',
        'A procedure for scoping, exploring, sampling, evaluating, and reporting',
        'New requirements. It does not add to or change WCAG 2',
      ],
      [
        'Certification and quality-mark schemes',
        'Separate schemes run by organizations',
        'The review criteria and procedure of that scheme',
        'The content of WCAG or WCAG-EM. Not covered on this page',
      ],
    ],
    answer:
      'Not from that alone. The original says that using this methodology alone does not result in WCAG 2 conformance claims. The result of evaluating a sample is a result about the sample.',
    terms:
      'WCAG-EM 2.0 calls the unit of evaluation a “view”: a unit of conformance such as a web page, a document, or one screen of software. The whole target is the “digital product”, and a view in the sample set is a “sample”. This page uses the same words.',
    conf: [
      'Two of the conformance requirements of WCAG 2.2 connect directly to sampling. Full pages (5.2.2) says conformance cannot be achieved if part of a page is excluded, and Complete processes (5.2.3) says all pages in a process must conform at the level. Conformance judgment was covered in ',
      '.',
    ],
    calloutTitle: 'Small targets are evaluated whole',
    callout:
      'The original recommends evaluating the entire digital product if feasible, and says the sampling procedure may then be skipped. For a service with only a few views, evaluate all of them. Sampling is the method for when you cannot look at everything.',
  },
};

export const PlaceSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.place.id}>
      <DocH2 {...toc.place} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.terms}</p>
      <p>
        {c.conf[0]}
        <PageLink locale={locale} id="conformance" hash="five-requirements" />
        {c.conf[1]}
      </p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
