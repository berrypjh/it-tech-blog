import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      'WCAG-EM 2.0은 다섯 단계입니다. 단계 이름은 원문의 것이고, 오른쪽 칸은 가상의 행사 서비스에 적용한 예시입니다.',
    caption: 'WCAG-EM 2.0의 다섯 단계와 가상 서비스의 예',
    head: ['단계', '하는 일', '가상의 행사 서비스 예시'],
    rows: [
      [
        '1. 평가 범위 정하기',
        '대상 제품과 범위, 적합성 목표, 접근성 지원 기준선, 추가 요구(선택)',
        '대상: 행사 서비스 웹, 빌드 “아이콘만 남긴 목록”. 고유 뷰 30개. 목표: WCAG 2.2 AA',
      ],
      [
        '2. 대상 제품 탐색하기',
        '공통 뷰, 필수 기능, 표본의 유형, 의존하는 기술, 그 밖의 관련 표본 찾기',
        '공통: 머리말과 메뉴. 필수 기능: 회차 음소거, 행사 신청. 유형: 목록, 양식, 문서. 외부 의존: 지도 임베드, 결제',
      ],
      [
        '3. 대표 표본 고르기',
        '구조화 표본, 무작위 표본, 완전한 과정 포함',
        'V01~V10 → V11 추가 → V12~V14 추가 (아래 섹션)',
      ],
      [
        '4. 고른 표본 평가하기',
        '처음 표본 모두 확인, 완전한 과정 모두 확인, 구조화 표본과 무작위 표본 비교',
        '뷰마다 해당하는 모든 기준을 확인. 과정은 단계마다 바뀌는 내용을 확인',
      ],
      [
        '5. 평가 결과 보고하기',
        '각 단계의 결과 기록, 평가 세부 기록(선택), 평가 진술(선택), 종합 점수(선택), 기계 판독 보고(선택)',
        '범위, 표본, 쓴 도구와 조합, 한계를 함께 보고',
      ],
    ],
    scopeCaption: '1단계 범위 기록 (가상의 채운 예)',
    scopeHead: ['항목', '내용'],
    scope: [
      ['대상 제품 · 빌드', '가상의 행사 서비스 웹, 빌드 “아이콘만 남긴 목록”'],
      ['포함', '회차 목록, 알림 설정, 행사 신청 네 단계, 도움말 문서 등 고유 뷰 30개'],
      [
        '제외와 사유',
        '외부 결제 사업자의 결제 창. 이 조직이 고칠 수 없는 제3자 화면이라 평가 범위에서 뺌. 다만 신청 과정이 그 창을 거친다는 사실을 보고에 적음',
      ],
      ['목표 판본 · 수준', 'WCAG 2.2, AA'],
      [
        '접근성 지원 기준선',
        '(지원한다고 정한 브라우저 · 보조기술 조합과 그 근거를 적는다. 이 예에서는 정하지 않음)',
      ],
      ['추가 요구', 'KWCAG 2.2 기준의 기록을 따로 남김 (21.4에서 다룸)'],
    ],
    baseline: [
      '접근성 지원 기준선은 “이 조합에서 동작해야 한다”고 정한 운영체제 · 브라우저 · 보조기술의 최소 묶음입니다. WCAG 2는 어떤 조합을 지원해야 하는지를 미리 정해 주지 않으므로 평가하는 쪽이 근거와 함께 정합니다. 조합을 정하는 방법은 ',
      '에서 다뤘습니다.',
    ],
    calloutTitle: '범위에서 뺀다고 과정이 통과되는 것은 아닙니다',
    callout: [
      '결제 창을 평가 범위에서 뺐더라도, 신청 과정은 그 창 없이는 끝나지 않습니다. 과정의 한 단계를 평가하지 않았다면 그 과정 전체를 “통과”로 적을 수 없습니다. 보고에는 “신청 과정의 결제 단계는 범위 밖이라 평가하지 않음”이라고 적습니다. 제3자 화면의 책임 범위는 ',
      '에서 다뤘습니다.',
    ],
  },
  en: {
    intro:
      'WCAG-EM 2.0 has five steps. The step names are the original’s, and the right column is an example applied to a fictional event service.',
    caption: 'The five steps of WCAG-EM 2.0 and a fictional service example',
    head: ['Step', 'What is done', 'Fictional event service example'],
    rows: [
      [
        '1. Define the evaluation scope',
        'Target product and scope, conformance target, accessibility support baseline, additional requirements (optional)',
        'Target: the event service website, build “list with icons only”. 30 unique views. Target: WCAG 2.2 AA',
      ],
      [
        '2. Explore the target digital product',
        'Identify common views, essential functionality, types of samples, technologies relied upon, other relevant samples',
        'Common: header and menu. Essential: session muting, event registration. Types: list, form, document. External: map embed, payment',
      ],
      [
        '3. Select a representative sample set',
        'Structured sample, randomly selected sample, include complete processes',
        'V01–V10 → add V11 → add V12–V14 (section below)',
      ],
      [
        '4. Evaluate the selected sample set',
        'Check all initial samples, check all complete processes, compare structured and random sample sets',
        'Check every applicable criterion per view. For processes, check the content that changes at each step',
      ],
      [
        '5. Report the evaluation findings',
        'Document the outcomes of each step, record evaluation specifics (optional), evaluation statement (optional), aggregated score (optional), machine-readable reports (optional)',
        'Report scope, sample, tools and combinations used, and limits together',
      ],
    ],
    scopeCaption: 'Step 1 scope record (fictional filled-in example)',
    scopeHead: ['Item', 'Content'],
    scope: [
      [
        'Target product, build',
        'The fictional event service website, build “list with icons only”',
      ],
      [
        'Included',
        '30 unique views, including the session list, notification settings, the four registration steps, and help documents',
      ],
      [
        'Excluded, with reason',
        'The payment window of an external payment provider. A third-party screen this organization cannot fix, so it is left out of the evaluation scope. The report still states that the registration process passes through that window',
      ],
      ['Target version, level', 'WCAG 2.2, AA'],
      [
        'Accessibility support baseline',
        '(Write the browser and assistive technology combinations declared supported, and the basis. Not set in this example)',
      ],
      ['Additional requirements', 'Keep a separate record against KWCAG 2.2 (covered in 21.4)'],
    ],
    baseline: [
      'The accessibility support baseline is the minimum set of operating system, browser, and assistive technology combinations declared as “it must work in these”. WCAG 2 does not pre-define which combinations must be supported, so the evaluating side sets it with a basis. How to set combinations was covered in ',
      '.',
    ],
    calloutTitle: 'Leaving something out of scope does not make the process pass',
    callout: [
      'Even with the payment window out of the evaluation scope, the registration process does not finish without it. If one step of a process was not evaluated, the whole process cannot be recorded as “passed”. In the report write “the payment step of the registration process is out of scope and was not evaluated”. The scope of responsibility for third-party screens was covered in ',
      '.',
    ],
  },
};

export const StepsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.steps.id}>
      <DocH2 {...toc.steps} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <DocTable caption={c.scopeCaption} head={c.scopeHead} rows={c.scope} />
      <p>
        {c.baseline[0]}
        <PageLink locale={locale} id="support-matrix" hash="scope-and-tiers" />
        {c.baseline[1]}
      </p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout[0]}
        <PageLink locale={locale} id="embedded-frames" />
        {c.callout[1]}
      </Callout>
    </section>
  );
};
