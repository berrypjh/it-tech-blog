import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `| 번호 | 구분 | 근거 문서 · 판본 · 항목 | 적용되는 이유 / 예외 | 판정 | 증거 ID |
| --- | --- | --- | --- | --- | --- |
| 1 | WCAG 2.2 | | | 충족 / 미충족 / 해당 없음 / 미확인 | |
| 2 | KWCAG 2.2 | | | 충족 / 미충족 / 해당 없음 / 미확인 | |
| 3 | 사용성 개선 (기준 아님) | — | | 제안 | |
| 4 | 조직 기준 | (우리 팀 문서 이름) | | | |

영향 (누가 어느 단계에서 막히나):
지금 쓸 수 있는 우회:
우선순위와 이유:
수정 내용과 재검증 결과:
남은 문제:
담당자와 기한:
이 보고가 말하지 않는 것:`,
  en: `| No. | Kind | Source document · version · item | Why it applies / exception | Verdict | Evidence ID |
| --- | --- | --- | --- | --- | --- |
| 1 | WCAG 2.2 | | | met / not met / not applicable / not checked | |
| 2 | KWCAG 2.2 | | | met / not met / not applicable / not checked | |
| 3 | Usability improvement (not a criterion) | — | | suggestion | |
| 4 | Organization standard | (name of our team document) | | | |

Impact (who is blocked at which step):
Workaround available now:
Priority and reason:
The fix and the re-verification result:
Remaining problems:
Owner and due date:
What this report does not say:`,
};

const content = {
  ko: {
    intro:
      '기록이 모였으면 판정으로 잇습니다. 판정은 기준 문서의 판본과 항목, 그 항목이 이 화면에 적용되는 이유를 함께 적어야 다른 사람이 다시 확인할 수 있습니다.',
    kindsCaption: '한 줄에 한 종류만 적는다',
    kindsHead: ['구분', '무엇인가', '적을 때 주의할 것'],
    kinds: [
      [
        'WCAG 2.2',
        'W3C 권고의 성공 기준',
        '항목 번호와 수준, 적용 조건과 예외를 원문에서 확인한 뒤에만 판정',
      ],
      [
        'KWCAG 2.2',
        '국내 지침의 검사 항목',
        'WCAG 항목과 일대일로 대응한다고 가정하지 않음. 원문을 확인하지 못했으면 “미확인”',
      ],
      ['사용성 개선', '기준에는 없지만 과업을 쉽게 하는 제안', '기준 위반처럼 적지 않음'],
      ['조직 기준', '팀이 따로 정한 약속', '어느 문서의 약속인지 적음'],
    ],
    after:
      '확인하지 못한 조항은 추측해 채우지 않습니다. 이 페이지도 BK-23에 어느 항목이 적용되는지 대신 정해 주지 않습니다. 인증 · 중복 입력 · 오류 예방처럼 적용 조건이 있는 항목은 조건을 먼저 확인합니다.',
    blankLabel: '판정과 후속 조치 (복사해서 쓰기)',
    formLink: '보고서의 전체 형식은 ',
    formTail: '에 있습니다. 여기서는 그 형식을 줄여 씁니다.',
    limitsCaption: '기록이 뒷받침하는 문장과 뒷받침하지 않는 문장',
    limitsHead: ['가진 기록', '쓸 수 있는 문장', '쓸 수 없는 문장'],
    limits: [
      [
        '한 과업, 한 환경의 통과',
        '“이 과업은 이 환경에서 끝까지 수행됐다”',
        '“서비스가 접근 가능하다”',
      ],
      [
        '규칙 검사 0건',
        '“이 범위와 상태에서 도구가 낸 검출이 없다”',
        '“기준을 충족한다”, “법을 준수한다”',
      ],
      ['수정 뒤 다시 확인하지 않음', '“수정함. 재검증 전”', '“해결됨”'],
      ['기기가 없어 실행하지 못함', '“미실행. 이유: 기기 없음”', '“문제없음”'],
    ],
    calloutTitle: '미확인은 통과가 아닙니다',
    callout:
      '“미확인”과 “재검증 필요”를 판정 칸에 그대로 남깁니다. 빈칸을 통과로 읽히게 두지 않습니다.',
  },
  en: {
    intro:
      'Once records are gathered, carry them into verdicts. A verdict can be checked again by someone else only when it is written with the version and item of the source document, and the reason that item applies to this screen.',
    kindsCaption: 'One kind per row',
    kindsHead: ['Kind', 'What it is', 'What to watch when writing'],
    kinds: [
      [
        'WCAG 2.2',
        'A success criterion of the W3C Recommendation',
        'Give a verdict only after checking the item number, level, conditions, and exceptions in the source text',
      ],
      [
        'KWCAG 2.2',
        'A test item of the Korean guideline',
        'Do not assume a one-to-one match with a WCAG item. If you could not check the source text, write “not checked”',
      ],
      [
        'Usability improvement',
        'A suggestion not in the criteria that makes the task easier',
        'Do not write it like a criterion failure',
      ],
      [
        'Organization standard',
        'An agreement the team set separately',
        'Write which document the agreement is in',
      ],
    ],
    after:
      'Do not fill in clauses you could not check by guessing. This page does not decide for you which items apply to BK-23 either. For items with conditions, such as authentication, redundant entry, and error prevention, check the conditions first.',
    blankLabel: 'Verdicts and follow-up (copy and use)',
    formLink: 'The full report format is in ',
    formTail: '. Here that format is shortened.',
    limitsCaption: 'Sentences the records support, and sentences they do not',
    limitsHead: ['Record you have', 'Sentence you can write', 'Sentence you cannot write'],
    limits: [
      [
        'A pass of one task in one environment',
        '“This task was carried through in this environment”',
        '“The service is accessible”',
      ],
      [
        'A rule check with zero',
        '“The tool reported nothing in this scope and state”',
        '“It meets the criteria”, “It complies with the law”',
      ],
      ['Not checked again after the fix', '“Fixed; before re-verification”', '“Resolved”'],
      ['Not run because there is no device', '“Not run. Reason: no device”', '“No problem”'],
    ],
    calloutTitle: 'Not checked is not a pass',
    callout:
      'Leave “not checked” and “needs re-verification” in the verdict cell as they are. Do not let an empty cell be read as a pass.',
  },
};

export const ReportSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.report.id}>
      <DocH2 {...toc.report} />
      <p>{c.intro}</p>
      <DocTable caption={c.kindsCaption} head={c.kindsHead} rows={c.kinds} />
      <p>{c.after}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <p>
        {c.formLink}
        <PageLink locale={locale} id="retest-and-platform-reports" hash="final-task" />
        {c.formTail}
      </p>
      <DocTable caption={c.limitsCaption} head={c.limitsHead} rows={c.limits} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
