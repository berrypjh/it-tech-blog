import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '“이건 오탐이에요”라는 말은 주장입니다. WAI의 도구 선택 안내는 평가 도구가 잘못되거나 오해를 부르는 결과를 낼 수 있다고 적습니다. 그렇다고 주장만으로 결과를 지우지는 않습니다. 먼저 다시 확인합니다.',
    stepsTitle: '오탐 주장을 재확인하는 순서',
    steps: [
      '규칙의 적용 조건을 다시 읽습니다. 그 요소가 정말 대상인가요?',
      '도구와 규칙의 버전을 적습니다.',
      '원본 마크업을 봅니다. 렌더된 뒤의 DOM과 다를 수 있습니다.',
      '브라우저가 계산한 값을 봅니다. 개발자 도구의 접근성 패널에서 이름과 역할을 읽습니다.',
      '그 요소만 남긴 최소 재현을 만들어 같은 규칙을 다시 돌립니다.',
    ],
    caption: '재확인 뒤의 세 갈래',
    head: ['결론', '뜻', '다음 행동'],
    rows: [
      [
        '잘못된 검사 구현',
        '규칙의 조건에 맞지 않는데 도구가 위반으로 보고함',
        '최소 재현과 버전을 붙여 도구에 보고하고, 그 대상만 근거와 함께 기록',
      ],
      ['실제 결함', '재현에서도 기대를 충족하지 못함', '결함으로 등록하고 고침'],
      [
        '판정 보류',
        '자료가 부족해 어느 쪽인지 정하지 못함',
        '무엇이 부족한지와 재검사할 사람을 적음',
      ],
    ],
    diffCaption: '예외와 유예는 다릅니다',
    diffHead: ['', '규범상의 예외', '팀의 한시적 유예 (프로젝트 예시 정책)'],
    diff: [
      [
        '근거',
        '표준의 문장. 예: 리플로에서 두 방향 배치가 필요한 부분',
        '팀이 위험을 감수하기로 한 결정',
      ],
      ['결과', '그 부분에는 요구 사항이 적용되지 않음', '결과는 그대로 실패'],
      ['기간', '조건이 맞는 동안', '만료일까지'],
      [
        '남기는 것',
        '어느 문장에 근거했는지, 예외가 적용되는 좁은 범위',
        '좁은 대상, 영향, 대안, 담당, 만료, 재검사 조건',
      ],
    ],
    after:
      '유예는 “지금은 고치지 않는다”는 결정이지 “문제가 없다”는 판정이 아닙니다. 그래서 유예해도 원래 결과를 통과로 바꾸지 않습니다. 사용자에게는 그동안 쓸 수 있는 대안을 함께 적습니다.',
    calloutTitle: '하지 않는 것',
    callout:
      '한 건의 오탐 때문에 규칙 전체를 끄지 않습니다. 디렉터리나 페이지를 통째로 검사에서 빼지 않습니다. 달라진 스냅숏을 이유를 확인하지 않고 덮어쓰지 않습니다. 셋 모두 앞으로 생길 실제 결함까지 함께 가립니다.',
  },
  en: {
    intro:
      '“That’s a false positive” is a claim. WAI’s guidance on selecting tools says evaluation tools can sometimes produce false or misleading results. Still, a claim alone does not erase a result. Recheck first.',
    stepsTitle: 'Order for rechecking a false-positive claim',
    steps: [
      'Read the rule’s applicability again. Is the element really a target?',
      'Write the versions of the tool and the rule.',
      'Look at the source markup. It can differ from the DOM after rendering.',
      'Look at the values the browser computed. Read the name and role in the accessibility panel of the developer tools.',
      'Make a minimal reproduction with only that element and run the same rule again.',
    ],
    caption: 'Three branches after rechecking',
    head: ['Conclusion', 'Meaning', 'Next action'],
    rows: [
      [
        'Wrong check implementation',
        'The tool reports a violation although the rule’s conditions do not match',
        'Report it to the tool with the minimal reproduction and versions, and record only that target with the evidence',
      ],
      [
        'Real defect',
        'The reproduction also fails the expectation',
        'File it as a defect and fix it',
      ],
      [
        'Verdict held',
        'Not enough material to decide either way',
        'Write what is missing and who will retest',
      ],
    ],
    diffCaption: 'An exception and a waiver are different',
    diffHead: ['', 'Normative exception', 'Team’s time-limited waiver (example project policy)'],
    diff: [
      [
        'Basis',
        'A sentence in the standard; for example, parts needing two-dimensional layout in Reflow',
        'A team decision to accept a risk',
      ],
      ['Result', 'The requirement does not apply to that part', 'The result stays failed'],
      ['Duration', 'While the condition holds', 'Until the expiry date'],
      [
        'What to keep',
        'Which sentence it rests on, and the narrow range the exception covers',
        'Narrow target, impact, alternative, owner, expiry, retest condition',
      ],
    ],
    after:
      'A waiver is a decision “not to fix it now”, not a verdict that “there is no problem”. So even with a waiver the original result is not changed to passed. Write the alternative users can use in the meantime as well.',
    calloutTitle: 'What not to do',
    callout:
      'Do not turn off a whole rule because of one false positive. Do not remove a whole directory or page from the check. Do not overwrite a changed snapshot without finding out why. All three also hide real defects that appear later.',
  },
};

export const WaiversSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.waivers.id}>
      <DocH2 {...toc.waivers} />
      <p>{c.intro}</p>
      <p>{c.stepsTitle}</p>
      <Steps items={c.steps} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <DocTable caption={c.diffCaption} head={c.diffHead} rows={c.diff} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
