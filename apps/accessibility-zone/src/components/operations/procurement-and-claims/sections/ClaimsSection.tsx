import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const blanket = {
  ko: `이 서비스는 모든 사용자가 이용할 수 있습니다.`,
  en: `This service can be used by all users.`,
};

const grounded = {
  ko: `접근성 안내 (가상의 교육 예시. 인증이나 법적 적합 선언이 아닙니다)

- 목표: 이 서비스는 WCAG 2.2 AA를 목표로 개선하고 있습니다.
- 평가 범위와 평가일: (평가한 화면의 범위와 평가를 마친 날짜를 적는다)
- 알려진 한계: 외부 신청 위젯의 일부 오류 안내, 한글 확인서 PDF의 읽기 순서를 아직 확인하지 못했습니다.
- 대안: 신청은 (대체 경로를 적는다)로도 할 수 있습니다. 확인서와 같은 내용을 웹 화면에서 볼 수 있습니다.
- 회신 경로: 문제를 겪으면 (연락 방법 두 가지 이상을 적는다)로 알려 주세요. (회신 예정 기간을 적는다) 안에 답합니다.`,
  en: `Accessibility statement (fictional teaching example; not certification or a legal declaration of conformity)

- Target: this service is being improved toward WCAG 2.2 AA.
- Scope and date of evaluation: (write the scope of screens evaluated and the date the evaluation finished)
- Known limitations: some error messages of the external registration widget, and the reading order of the Korean confirmation PDF, have not been confirmed yet.
- Alternatives: registration is also possible by (write the alternative path). The same content as the confirmation can be viewed on a web screen.
- Reply path: if you run into a problem, tell us by (write two or more contact methods). We reply within (write the expected reply period).`,
};

const content = {
  ko: {
    intro:
      '공급자와 주고받는 문서, 우리가 사용자에게 내놓는 문서에는 비슷해 보이는 이름이 여럿 있습니다. 목적이 서로 다릅니다.',
    predict:
      '먼저 예상해 보세요. 공급자가 “VPAT를 보유하고 있습니다”라고 했다면 그 제품이 기준을 충족한다는 뜻일까요?',
    caption: '여섯 가지 문서의 목적',
    head: ['문서', '누가 쓰는가', '목적', '말해 주지 않는 것'],
    rows: [
      [
        'VPAT',
        'ITI가 내는 서식',
        '제품의 접근성을 평가해 적는 빈 양식',
        '서식 자체는 아무 결과도 말하지 않음',
      ],
      [
        'ACR (작성된 접근성 적합성 보고서)',
        '공급자',
        '서식을 채운 문서. 밝힌 제품 · 버전 · 기준에 대한 공급자의 보고',
        '밝힌 범위 밖. 우리 화면에 붙인 결과',
      ],
      [
        '구매 요건서',
        '구매하는 쪽',
        '우리가 필요로 하는 것을 공급자에게 요구',
        '공급자가 실제로 충족하는지',
      ],
      [
        '제품 지원 명세',
        '공급자',
        '지원하는 브라우저 · 보조기술 조합과 기능',
        '그 조합에서 실제로 확인한 결과',
      ],
      [
        '공개 접근성 안내문',
        '서비스를 운영하는 쪽',
        '사용자에게 목표, 알려진 한계, 연락 방법을 알림',
        '기술 평가나 적합성 선언이 아님',
      ],
      [
        'WCAG 적합성 주장',
        '주장하는 쪽',
        '밝힌 페이지가 밝힌 수준을 충족한다는 정식 주장. 선택 사항',
        '밝힌 페이지 밖의 것',
      ],
    ],
    answer:
      '아닙니다. VPAT는 서식의 이름입니다. 서식을 채운 문서가 ACR이고, ACR도 “지원함”만 적혀 있는 것이 아니라 부분 지원, 미지원이 함께 적힙니다. 그래서 제목이 아니라 내용과 범위를 읽습니다.',
    blanketLabel: '고치기 전: 포괄 문구',
    groundedLabel: '고친 뒤: 범위와 한계가 있는 안내',
    rewrite:
      '포괄 문구는 확인할 수 없고, 문제를 겪은 사용자에게 아무 길도 주지 않습니다. 고친 안내는 목표, 평가 범위와 날짜, 알려진 한계, 대안, 회신 경로를 적습니다. W3C WAI의 안내는 접근성 안내문에 적어도 접근성에 대한 약속, 적용한 표준, 문제를 겪었을 때의 연락 정보를 담도록 하고, 안내문은 기술 평가나 적합성 선언이 아니라고 적습니다.',
    claimCaption: 'WCAG 2.2 적합성 주장의 필수 구성 요소 (5.3.1)',
    claimHead: ['구성 요소', '적는 것'],
    claim: [
      ['주장의 날짜', '주장한 날'],
      [
        '지침의 제목 · 버전 · URI',
        'Web Content Accessibility Guidelines 2.2, https://www.w3.org/TR/WCAG22/',
      ],
      ['충족한 적합성 수준', 'A, AA, AAA 가운데 하나'],
      ['웹 페이지의 간결한 설명', '주장하는 페이지의 URI 목록 등. 하위 도메인을 포함하는지'],
      ['의존하는 웹 콘텐츠 기술의 목록', '콘텐츠가 기대는 기술'],
    ],
    claimAfter:
      'WCAG 2.2는 적합성 주장이 필수가 아니라고 적습니다. 주장을 하지 않고도 기준을 충족할 수 있습니다. 정식 주장을 하려면 위 다섯 가지를 모두 적어야 하고, 그 전에 주장하는 페이지들이 적합성 요구사항(수준, 전체 페이지, 완전한 과정, 접근성 지원 방식, 비간섭)을 충족해야 합니다. 표본만 평가했거나 범위 밖 단계가 있는 과정이라면 정식 주장의 근거가 되지 않습니다. 이 페이지의 예시는 안내문이고 주장이 아닙니다.',
    change:
      '바꿔 볼 조건: 고친 안내에서 “알려진 한계”를 지우면 사용자가 무엇을 알 수 없게 되는지, 그리고 한계가 고쳐졌을 때 안내문의 어느 줄을 바꿔야 하는지 적어 보세요.',
  },
  en: {
    intro:
      'Among the documents exchanged with suppliers and the documents we put before users there are several with similar-looking names. Their purposes differ.',
    predict:
      'Predict first. If the supplier said “we have a VPAT”, does that mean the product meets the criteria?',
    caption: 'Purposes of six documents',
    head: ['Document', 'Who writes it', 'Purpose', 'What it does not tell'],
    rows: [
      [
        'VPAT',
        'A template issued by ITI',
        'A blank form for evaluating and documenting a product’s accessibility',
        'The template itself states no result',
      ],
      [
        'ACR (completed Accessibility Conformance Report)',
        'The supplier',
        'The filled-in document. The supplier’s report on the stated product, version, and criteria',
        'Outside the stated scope. The result of attaching it to our screen',
      ],
      [
        'Purchase requirements',
        'The buying side',
        'Asks the supplier for what we need',
        'Whether the supplier actually meets it',
      ],
      [
        'Product support specification',
        'The supplier',
        'Supported browser and assistive technology combinations and features',
        'Results actually confirmed in those combinations',
      ],
      [
        'Public accessibility statement',
        'The side operating the service',
        'Tells users the target, known limitations, and how to make contact',
        'Not a technical assessment or declaration of conformity',
      ],
      [
        'WCAG conformance claim',
        'The side making the claim',
        'A formal claim that stated pages satisfy a stated level. Optional',
        'Anything outside the stated pages',
      ],
    ],
    answer:
      'No. VPAT is the name of a template. The filled-in document is an ACR, and an ACR does not only say “supports”; partial support and no support are written too. So read the content and scope, not the title.',
    blanketLabel: 'Before: blanket wording',
    groundedLabel: 'After: a statement with scope and limitations',
    rewrite:
      'Blanket wording cannot be checked and gives no path to a user who ran into a problem. The rewritten statement gives the target, scope and date of evaluation, known limitations, alternatives, and a reply path. The W3C WAI guidance has accessibility statements contain at least a commitment to accessibility, the standard applied, and contact information for problems, and says statements are not technical assessments or declarations of conformity.',
    claimCaption: 'Required components of a WCAG 2.2 conformance claim (5.3.1)',
    claimHead: ['Component', 'What is written'],
    claim: [
      ['Date of the claim', 'The day the claim was made'],
      [
        'Guidelines title, version and URI',
        'Web Content Accessibility Guidelines 2.2, https://www.w3.org/TR/WCAG22/',
      ],
      ['Conformance level satisfied', 'One of A, AA, AAA'],
      [
        'A concise description of the web pages',
        'Such as a list of URIs the claim is made for, including whether subdomains are included',
      ],
      [
        'A list of the web content technologies relied upon',
        'The technologies the content depends on',
      ],
    ],
    claimAfter:
      'WCAG 2.2 says conformance claims are not required. Criteria can be met without making a claim. To make a formal claim all five above must be written, and before that the claimed pages must satisfy the conformance requirements (level, full pages, complete processes, accessibility-supported ways, non-interference). If only a sample was evaluated or a process has an out-of-scope step, that is not grounds for a formal claim. The example on this page is a statement, not a claim.',
    change:
      'A condition to change: write what users can no longer know if “known limitations” is removed from the rewritten statement, and which line of the statement must change when a limitation is fixed.',
  },
};

export const ClaimsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.claims.id}>
      <DocH2 {...toc.claims} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <CodeBlock label={c.blanketLabel} code={blanket[locale]} tone="bad" />
      <CodeBlock label={c.groundedLabel} code={grounded[locale]} tone="good" />
      <p>{c.rewrite}</p>
      <DocTable caption={c.claimCaption} head={c.claimHead} rows={c.claim} />
      <p>{c.claimAfter}</p>
      <p>{c.change}</p>
    </section>
  );
};
