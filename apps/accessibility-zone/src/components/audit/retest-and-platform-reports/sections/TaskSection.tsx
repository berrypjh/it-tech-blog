import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const blank = {
  ko: `# 감사 보고서

## 요약
| 항목 | 내용 |
| --- | --- |
| 대상 제품 · 빌드 | |
| 평가자 역할 · 기간 | |
| 목표 문서 · 판본 · 수준 | |
| 접근성 지원 기준선 | |
| 표본 ID와 고른 이유 | |
| 완전한 과정 | |
| 제외와 사유 | |
| 검사 도구 · 수동 환경 | |
| 한계 | |
| 사용자에게 남는 영향 | |

## 발견 (발견 ID마다 한 벌)
| 항목 | 내용 |
| --- | --- |
| 발견 ID · 대상 | |
| 재현 단계 | |
| 기대 / 관찰 | |
| 증거 ID · 출처 | |
| 원인 가설과 반증 | |
| 문서별 판정 | |
| 책임자 · 기한 | |
| 임시 대안 | |
| 수정안 | |
| 재검증 (기대 · 미실행 · 실제 관찰) | |
| 잔여 위험 · 재검토 조건 | |`,
  en: `# Audit report

## Summary
| Item | Content |
| --- | --- |
| Target product, build | |
| Evaluator role, period | |
| Target document, version, level | |
| Accessibility support baseline | |
| Sample IDs and why chosen | |
| Complete processes | |
| Exclusions, with reasons | |
| Check tools, manual environment | |
| Limits | |
| Impact left for users | |

## Findings (one set per finding ID)
| Item | Content |
| --- | --- |
| Finding ID, target | |
| Steps to reproduce | |
| Expected / observed | |
| Evidence ID, source | |
| Cause hypothesis and refutation | |
| Verdict per document | |
| Owner, deadline | |
| Temporary alternative | |
| Proposed fix | |
| Retest (expectation, not run, actual observation) | |
| Residual risk, condition for review | |`,
};

const counter = {
  ko: `음소거 버튼 접근성 문제를 수정했습니다.
테스트를 통과했습니다.
이 서비스는 WCAG 2.2 AA에 적합합니다.`,
  en: `Fixed the accessibility problem of the mute button.
Tests passed.
This service conforms to WCAG 2.2 AA.`,
};

const content = {
  ko: {
    intro:
      '과업은 감사 결과를 보고서 한 벌로 쓰는 것입니다. 기준은 하나입니다. 이 감사에 참여하지 않은 검토자가 보고서만 읽고 같은 조건으로 다시 확인할 수 있어야 하고, 빠진 검증과 다음 조치를 찾을 수 있어야 합니다.',
    materialTitle: '주어진 자료',
    materialCaption: '최소 자료 (가상. 이 표만으로 과업을 풀 수 있음)',
    materialHead: ['자료', '내용'],
    material: [
      ['대상', '가상의 행사 서비스 웹, 빌드 “아이콘만 남긴 목록”. 고유 뷰 30개'],
      ['목표', 'WCAG 2.2 AA. KWCAG 2.2는 따로 기록'],
      [
        '표본',
        'V01~V10 (구조화: 공통 뷰, 필수 기능, 유형, 상태, 외부 의존), V11 (무작위 1개), V12~V14 (V11이 속한 신청 과정의 나머지). 모두 14개',
      ],
      ['제외', '외부 결제 사업자의 결제 창. 신청 과정이 이 창을 거침'],
      [
        '발견 F-01',
        '회차 목록 V02의 음소거 버튼에 이름이 없음. 제보: “S17만 음소거하려는데 어떤 버튼인지 구별하기 어렵다”',
      ],
      [
        '증거',
        'E-01 사용자 제보 1건. E-02 고정 코드 판독: 버튼에 글자와 aria-label이 없음. E-03 계산된 이름이 빈 문자열 (가정한 값)',
      ],
      [
        '확인하지 못한 것',
        '화면 낭독기와 음성 입력에서의 실제 관찰. 지원 조합(기준선)이 아직 정해지지 않음',
      ],
      ['수정', '수정안은 회차를 보이는 글자와 이름에 넣는 것. 수정 뒤의 검사와 관찰은 모두 미실행'],
    ],
    blankTitle: '빈 양식',
    blankNote: '먼저 아래 양식을 복사해 주어진 자료로 직접 채워 보세요.',
    blankLabel: '빈 감사 보고서 (복사해서 쓰기)',
    filledTitle: '채운 예',
    filledNote:
      '아래 값은 모두 교육용으로 정한 가상의 값입니다. 누가 실제로 감사한 결과가 아닙니다.',
    summaryCaption: '채운 예: 요약',
    head: ['항목', '내용'],
    summary: [
      ['대상 제품 · 빌드', '가상의 행사 서비스 웹, 빌드 “아이콘만 남긴 목록”'],
      ['평가자 역할 · 기간', '내부 접근성 담당 1명 (역할만 적음). (시작일과 종료일을 적는다)'],
      [
        '목표 문서 · 판본 · 수준',
        'WCAG 2.2 (W3C 권고, 2024-12-12), AA. KWCAG 2.2는 별도 행으로 기록',
      ],
      ['접근성 지원 기준선', '정해지지 않음. 정해질 때까지 보조기술 관련 판정은 미확인으로 둠'],
      [
        '표본 ID와 고른 이유',
        'V01~V10 구조화 표본, V11 무작위 표본, V12~V14 과정 보완. 고유 뷰 30개 중 14개',
      ],
      ['완전한 과정', '행사 신청 네 단계 (V11~V14). 결제 단계는 범위 밖이라 평가하지 않음'],
      ['제외와 사유', '외부 결제 창. 제3자 화면. 신청 과정 전체를 통과로 적지 않음'],
      ['검사 도구 · 수동 환경', '코드 판독. 자동 검사와 수동 조작은 미실행'],
      ['한계', '표본 14개에 대한 결과임. 표본 밖 16개 뷰와 제품 전체의 적합성은 말하지 않음'],
      ['사용자에게 남는 영향', 'F-01을 고치기 전에는 회차 목록에서 한 회차만 음소거하기 어려움'],
    ],
    findingCaption: '채운 예: 발견 F-01',
    finding: [
      ['발견 ID · 대상', 'F-01. 회차 목록 V02의 음소거 버튼. 같은 부품을 쓰는 V03도 해당'],
      [
        '재현 단계',
        '1. 회차 목록으로 이동 2. 버튼만 훑어 첫 번째 음소거 버튼에 도달 3. 다음 버튼으로 이동 4. S17의 버튼을 고름',
      ],
      [
        '기대 / 관찰',
        '기대: 2 · 3단계에서 각 버튼의 회차를 알 수 있음. 관찰: 직접 관찰은 미실행. 제보는 구별하기 어렵다고 함',
      ],
      ['증거 ID · 출처', 'E-01 제보, E-02 코드 판독, E-03 계산된 이름 (가정한 값)'],
      [
        '원인 가설과 반증',
        '가설: 이름이 비어 있어서. 반증 검사: 이름에 회차를 넣은 뒤에도 같은 조건에서 문제가 남는지. 결과: 미실행',
      ],
      [
        '문서별 판정',
        'WCAG 2.2 4.1.2 (A): 미충족, 근거 E-02 · E-03. KWCAG 2.2: 미확인, 해당 항목을 원문에서 아직 찾지 않음',
      ],
      ['책임자 · 기한', '공용 부품 담당 (역할). 다음 배포 전'],
      [
        '임시 대안',
        '회차 상세 V03에서 음소거. 동등하지 않음. V03도 같은 부품이라 이 대안이 실제로 되는지 미확인',
      ],
      ['수정안', '보이는 글자와 이름에 회차를 넣음. 눌림은 상태로 따로 전함'],
      [
        '재검증 (기대 · 미실행 · 실제 관찰)',
        '기대: S17만 true, S18은 false, 실패 시 오류와 초점이 S17에 남음. 자동 검사: 미실행. 실제 관찰: 미실행',
      ],
      [
        '잔여 위험 · 재검토 조건',
        '화면 낭독기와 음성 입력 확인이 미실행. 지원 기준선이 정해지면 그 조합으로 다시 확인',
      ],
    ],
    filledAfter:
      '채운 예에는 미실행과 미확인이 많습니다. 그것이 이 보고서의 쓸모입니다. 받는 사람은 무엇이 확인됐고 무엇이 남았는지를 그대로 볼 수 있습니다. 임시 대안 칸처럼, 채우다가 새로 드러난 미확인도 그대로 적습니다.',
    counterTitle: '근거가 부족한 반례',
    counterNote: '아래는 같은 감사를 세 문장으로 줄인 보고입니다. 무엇이 빠졌는지 먼저 찾아보세요.',
    counterLabel: '반례: 세 문장 보고',
    solutionTitle: '풀이',
    solutionCaption: '반례의 세 문장에서 빠진 것과 다음 조치',
    solutionHead: ['문장', '빠진 것', '다음 조치'],
    solution: [
      [
        '문제를 수정했습니다',
        '어느 발견인지, 어느 빌드인지, 무엇을 어떻게 바꿨는지',
        '발견 ID, 수정 전후 코드, 수정된 빌드를 적음',
      ],
      [
        '테스트를 통과했습니다',
        '어떤 검사를 어떤 환경에서 실행했는지, 실행하지 않은 것은 무엇인지',
        '검사 이름 · 환경 · 결과를 적고, 미실행을 따로 적음. 처음 막혔던 입력 방식으로 다시 확인',
      ],
      [
        'WCAG 2.2 AA에 적합합니다',
        '표본과 범위. 표본 14개와 범위 밖 결제 단계로는 제품 전체를 말할 수 없음',
        '“표본 14개에서 확인한 결과”로 고쳐 쓰고, 제외와 한계를 적음',
      ],
    ],
    solutionAfter:
      '세 문장은 틀렸다고 단정할 수는 없습니다. 다만 확인할 방법이 없습니다. 재검증할 수 있는 보고서는 결론보다 조건과 근거를 먼저 적습니다.',
    record:
      '검증 기록: 채운 보고서를 이 감사에 참여하지 않은 사람에게 건네고, 그 사람이 재현 단계를 따라갈 수 있는지와 미실행 항목을 모두 찾아내는지를 확인해 보세요. 찾지 못한 항목이 있다면 그 칸의 문장을 고칩니다.',
  },
  en: {
    intro:
      'The task is to write the audit result as one report. There is one standard: a reviewer who did not take part in this audit must be able to check again under the same conditions from the report alone, and to find the missing verification and the next action.',
    materialTitle: 'Given material',
    materialCaption: 'Minimal material (fictional; the task can be solved from this table alone)',
    materialHead: ['Material', 'Content'],
    material: [
      [
        'Target',
        'The fictional event service website, build “list with icons only”. 30 unique views',
      ],
      ['Target criteria', 'WCAG 2.2 AA. KWCAG 2.2 is recorded separately'],
      [
        'Sample',
        'V01–V10 (structured: common views, essential functionality, types, states, external dependencies), V11 (1 random), V12–V14 (the rest of the registration process V11 belongs to). 14 in all',
      ],
      [
        'Exclusion',
        'The payment window of an external payment provider. The registration process passes through it',
      ],
      [
        'Finding F-01',
        'The mute buttons on session list V02 have no name. Report: “I want to mute only S17, but it is hard to tell which button is which”',
      ],
      [
        'Evidence',
        'E-01 one user report. E-02 reading fixed code: the button has no text and no aria-label. E-03 the computed name is an empty string (assumed value)',
      ],
      [
        'Not confirmed',
        'Actual observation with a screen reader and with voice input. The supported combinations (baseline) are not set yet',
      ],
      [
        'Fix',
        'The proposed fix puts the session in the visible text and the name. Checks and observations after the fix are all not run',
      ],
    ],
    blankTitle: 'Blank form',
    blankNote: 'First copy the form below and fill it in yourself from the given material.',
    blankLabel: 'Blank audit report (copy and use)',
    filledTitle: 'Filled-in example',
    filledNote:
      'All values below are fictional, set for teaching. They are not the result of anyone’s actual audit.',
    summaryCaption: 'Filled-in example: summary',
    head: ['Item', 'Content'],
    summary: [
      [
        'Target product, build',
        'The fictional event service website, build “list with icons only”',
      ],
      [
        'Evaluator role, period',
        'One internal accessibility lead (role only). (Write the start and end dates)',
      ],
      [
        'Target document, version, level',
        'WCAG 2.2 (W3C Recommendation, 12 December 2024), AA. KWCAG 2.2 recorded in separate rows',
      ],
      [
        'Accessibility support baseline',
        'Not set. Until it is set, verdicts that depend on assistive technology stay unknown',
      ],
      [
        'Sample IDs and why chosen',
        'V01–V10 structured sample, V11 random sample, V12–V14 process completion. 14 of 30 unique views',
      ],
      [
        'Complete processes',
        'The four registration steps (V11–V14). The payment step is out of scope and was not evaluated',
      ],
      [
        'Exclusions, with reasons',
        'The external payment window. A third-party screen. The whole registration process is not recorded as passed',
      ],
      [
        'Check tools, manual environment',
        'Reading code. Automated checks and manual operation are not run',
      ],
      [
        'Limits',
        'A result about the 14 samples. Nothing is said about the 16 views outside the sample or conformance of the whole product',
      ],
      [
        'Impact left for users',
        'Until F-01 is fixed, muting one session only is hard on the session list',
      ],
    ],
    findingCaption: 'Filled-in example: finding F-01',
    finding: [
      [
        'Finding ID, target',
        'F-01. The mute buttons on session list V02. V03, which uses the same part, is also affected',
      ],
      [
        'Steps to reproduce',
        '1. Move to the session list 2. Skim buttons to reach the first mute button 3. Move to the next button 4. Pick the S17 button',
      ],
      [
        'Expected / observed',
        'Expected: at steps 2 and 3 the session of each button can be told. Observed: direct observation is not run. The report says they are hard to tell apart',
      ],
      ['Evidence ID, source', 'E-01 report, E-02 reading code, E-03 computed name (assumed value)'],
      [
        'Cause hypothesis and refutation',
        'Hypothesis: because the name is empty. Refuting check: whether the problem remains under the same conditions after the session is put in the name. Result: not run',
      ],
      [
        'Verdict per document',
        'WCAG 2.2 4.1.2 (A): not met, grounds E-02 and E-03. KWCAG 2.2: unknown, the item has not been located in the original yet',
      ],
      ['Owner, deadline', 'Owner of the shared part (role). Before the next release'],
      [
        'Temporary alternative',
        'Mute on session detail V03. Not equivalent. V03 uses the same part, so whether this alternative actually works is unknown',
      ],
      [
        'Proposed fix',
        'Put the session in the visible text and the name. Convey pressed separately as state',
      ],
      [
        'Retest (expectation, not run, actual observation)',
        'Expectation: only S17 true, S18 false, on failure the error and focus stay on S17. Automated check: not run. Actual observation: not run',
      ],
      [
        'Residual risk, condition for review',
        'Screen reader and voice input checks are not run. Check again with those combinations once the support baseline is set',
      ],
    ],
    filledAfter:
      'The filled-in example has many not run and unknown entries. That is the use of this report. The recipient can see as is what was confirmed and what remains. As in the temporary alternative cell, an unknown newly exposed while filling in is also written as is.',
    counterTitle: 'A counterexample short on grounds',
    counterNote:
      'Below is the same audit cut to a three-sentence report. First find what is missing.',
    counterLabel: 'Counterexample: three-sentence report',
    solutionTitle: 'Solution',
    solutionCaption: 'What is missing from the three sentences, and the next action',
    solutionHead: ['Sentence', 'What is missing', 'Next action'],
    solution: [
      [
        'Fixed the problem',
        'Which finding, which build, what was changed and how',
        'Write the finding ID, the code before and after, and the fixed build',
      ],
      [
        'Tests passed',
        'Which checks ran in which environment, and what was not run',
        'Write check name, environment, and result, and list not run separately. Check again with the input method that was blocked at first',
      ],
      [
        'Conforms to WCAG 2.2 AA',
        'Sample and scope. 14 samples and an out-of-scope payment step cannot speak for the whole product',
        'Rewrite as “a result confirmed on 14 samples”, and write the exclusions and limits',
      ],
    ],
    solutionAfter:
      'The three sentences cannot be declared wrong. There is just no way to check them. A report that can be retested writes conditions and grounds before conclusions.',
    record:
      'Verification record: hand the filled-in report to someone who did not take part in this audit, and check whether that person can follow the steps to reproduce and finds every not-run item. If an item is missed, fix the sentence in that cell.',
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro}</p>
      <DocH3>{c.materialTitle}</DocH3>
      <DocTable caption={c.materialCaption} head={c.materialHead} rows={c.material} />
      <DocH3>{c.blankTitle}</DocH3>
      <p>{c.blankNote}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <DocH3>{c.filledTitle}</DocH3>
      <p>{c.filledNote}</p>
      <DocTable caption={c.summaryCaption} head={c.head} rows={c.summary} />
      <DocTable caption={c.findingCaption} head={c.head} rows={c.finding} />
      <p>{c.filledAfter}</p>
      <DocH3>{c.counterTitle}</DocH3>
      <p>{c.counterNote}</p>
      <CodeBlock label={c.counterLabel} code={counter[locale]} tone="bad" />
      <DocH3>{c.solutionTitle}</DocH3>
      <DocTable caption={c.solutionCaption} head={c.solutionHead} rows={c.solution} />
      <p>{c.solutionAfter}</p>
      <p>{c.record}</p>
    </section>
  );
};
