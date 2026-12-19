import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 감사에서 찾은 관찰을, 다른 사람이 근거를 따라가 같은 결론에 이를 수 있는 판정 기록으로 적는 것입니다. 먼저 한 행에 무엇을 적을지 정합니다.',
    rowCaption: '판정 기록 한 행의 열',
    rowHead: ['열', '적는 것'],
    row: [
      ['문서 · 판본', '어느 문서의 어느 판본인지. 예: WCAG 2.2 (W3C 권고, 2024-12-12)'],
      ['항목 · 수준', '항목 번호와 이름. 수준이 있는 문서는 수준도 적음'],
      ['대상 · 상태', '어느 뷰의 어느 요소인지, 어떤 상태였는지 (기본, 초점, 저장 실패 등)'],
      ['적용 조건', '이 항목이 이 대상에 적용되는 이유, 또는 적용되지 않는 이유'],
      ['예외와 증거', '예외에 해당하는지와 그 근거'],
      ['측정 · 출처', '값을 무엇으로 얻었는지. 코드 판독, 도구 측정, 직접 조작, 제보'],
      ['판정', '충족, 미충족, 해당 없음, 미확인 중 하나'],
      ['미확인과 다음 확인', '아직 모르는 것과, 누가 무엇으로 확인하면 되는지'],
    ],
    verdictCaption: '이 프로젝트의 판정어 (예시 정책)',
    verdictHead: ['판정어', '뜻', '필요한 것'],
    verdicts: [
      ['충족', '항목이 적용되고, 요구를 만족한다는 증거가 있음', '적용 조건과 만족을 보인 증거'],
      [
        '미충족',
        '항목이 적용되고, 요구를 만족하지 못한다는 증거가 있음',
        '적용 조건과 실패를 보인 증거',
      ],
      ['해당 없음', '항목이 이 대상에 적용되지 않음', '적용되지 않는 이유'],
      ['미확인', '판정에 필요한 증거가 아직 없음', '빠진 증거와 다음 확인'],
    ],
    verdictNote:
      '네 낱말은 이 교육 예시가 정한 프로젝트 용어입니다. WCAG나 KWCAG가 정한 낱말이 아닙니다. 보고서를 받는 사람이 같은 뜻으로 읽도록 정의를 보고서 앞에 적습니다.',
    predict: '먼저 예상해 보세요. “화면 낭독기 확인: 미실행”이라고 적힌 행의 판정은 미확인일까요?',
    stateCaption: '판정이 아닌 세 가지 표시',
    stateHead: ['표시', '무엇의 상태인가', '판정을 바꾸는가'],
    states: [
      [
        '미실행',
        '확인 행위. 그 검사를 아직 하지 않았음',
        '그 검사가 판정에 꼭 필요할 때에만 미확인으로 이어짐',
      ],
      [
        '예외 근거 있음',
        '항목의 조건. 문서가 둔 예외에 해당한다는 증거가 있음',
        '예외에 해당하면 그 요구는 적용되지 않음. 근거를 행에 적음',
      ],
      [
        '제품팀이 일시 유예함',
        '조치 일정. 고치는 시점을 미룸',
        '바꾸지 않음. 미충족은 미충족으로 남음',
      ],
    ],
    answer:
      '꼭 그렇지는 않습니다. 다른 증거만으로 판정이 서면 판정은 그대로이고, 화면 낭독기 확인은 “미실행”으로 따로 남습니다. 반대로 판정에 꼭 필요한 확인이 미실행이면 판정은 미확인입니다.',
    kindsTitle: '근거로 쓰는 문서의 종류',
    kinds:
      '판정의 근거는 표준의 규범 원문입니다. Understanding 같은 해설 문서는 원문을 읽는 데 도움을 주지만 요구사항을 더하지 않습니다. 자동 검사 규칙은 그 규칙이 정한 범위만 봅니다. 법률과 고시는 어떤 표준을 따라야 하는지를 정하는 별개의 문서이고, 이 페이지는 다루지 않습니다. 행의 “문서 · 판본” 칸에는 이 가운데 무엇을 근거로 했는지를 적습니다.',
  },
  en: {
    intro:
      'The task is to write the observations found in the audit as verdict records that another person can follow by evidence to the same conclusion. First decide what goes in one row.',
    rowCaption: 'Columns of one verdict record row',
    rowHead: ['Column', 'What to write'],
    row: [
      [
        'Document, version',
        'Which version of which document. Example: WCAG 2.2 (W3C Recommendation, 12 December 2024)',
      ],
      ['Item, level', 'Item number and name. For documents with levels, the level too'],
      [
        'Target, state',
        'Which element of which view, and in what state (default, focused, save failed, and so on)',
      ],
      ['Applicability', 'Why this item applies to this target, or why it does not'],
      ['Exception and evidence', 'Whether an exception applies, and the grounds'],
      [
        'Measurement, source',
        'How the value was obtained: reading code, tool measurement, direct operation, report',
      ],
      ['Verdict', 'One of met, not met, not applicable, unknown'],
      ['Unknowns and next check', 'What is not yet known, and who can confirm it with what'],
    ],
    verdictCaption: 'Verdict words of this project (example policy)',
    verdictHead: ['Verdict', 'Meaning', 'What it needs'],
    verdicts: [
      [
        'Met',
        'The item applies and there is evidence the requirement is satisfied',
        'Applicability and evidence of satisfaction',
      ],
      [
        'Not met',
        'The item applies and there is evidence the requirement is not satisfied',
        'Applicability and evidence of failure',
      ],
      ['Not applicable', 'The item does not apply to this target', 'The reason it does not apply'],
      [
        'Unknown',
        'The evidence needed for a verdict is not there yet',
        'The missing evidence and the next check',
      ],
    ],
    verdictNote:
      'The four words are project terms set by this teaching example. They are not words defined by WCAG or KWCAG. Write the definitions at the front of the report so the recipient reads them the same way.',
    predict:
      'Predict first. Is the verdict unknown for a row that says “screen reader check: not run”?',
    stateCaption: 'Three markers that are not verdicts',
    stateHead: ['Marker', 'The state of what', 'Does it change the verdict?'],
    states: [
      [
        'Not run',
        'A checking activity. That check has not been done yet',
        'Leads to unknown only when that check is necessary for the verdict',
      ],
      [
        'Grounds for an exception',
        'A condition of the item. There is evidence an exception in the document applies',
        'If the exception applies, that requirement does not apply. Write the grounds in the row',
      ],
      [
        'Temporarily deferred by the product team',
        'The action schedule. The time of the fix is postponed',
        'No. Not met stays not met',
      ],
    ],
    answer:
      'Not necessarily. If other evidence alone supports a verdict, the verdict stands and the screen reader check stays separately as “not run”. Conversely, if a check necessary for the verdict is not run, the verdict is unknown.',
    kindsTitle: 'Kinds of documents used as grounds',
    kinds:
      'The ground for a verdict is the normative text of the standard. Explanatory documents such as Understanding help in reading the text but add no requirements. An automated rule looks only at the scope that rule defines. Laws and notices are separate documents that decide which standard must be followed, and this page does not cover them. In the “document, version” cell write which of these was the ground.',
  },
};

export const TermsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.terms.id}>
      <DocH2 {...toc.terms} />
      <p>{c.intro}</p>
      <DocTable caption={c.rowCaption} head={c.rowHead} rows={c.row} />
      <DocTable caption={c.verdictCaption} head={c.verdictHead} rows={c.verdicts} />
      <p>{c.verdictNote}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.stateCaption} head={c.stateHead} rows={c.states} />
      <p>{c.answer}</p>
      <Callout variant="note" title={c.kindsTitle}>
        {c.kinds}
      </Callout>
    </section>
  );
};
