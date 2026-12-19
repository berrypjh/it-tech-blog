import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { EvidenceBundleDemo } from '../demos/EvidenceBundleDemo';
import { getToc } from '../toc';

const template = {
  ko: `[수정 전후 근거 묶음]
공통 과업:
빌드 · 환경 · 대상 · 시점(전후에 같게 맞춘 것):
규칙 결과 — 수정 전(통과 / 실패 / 해당 없음 / 판단 불가 / 미검사):
규칙 결과 — 수정 후:
동작 관찰 — 수정 전(누른 키와 읽은 값):
동작 관찰 — 수정 후:
수동 · 보조기술 점검(실행함 / 미실행):
수동 · 보조기술 결과:
(미실행이면) 사유와 다음 시도:
미확인 · 오탐 근거 · 예외나 유예:
재검사 소유자와 조건:`,
  en: `[Evidence bundle before and after the fix]
Common task:
Build, environment, target, time (made the same before and after):
Rule outcome — before the fix (passed / failed / inapplicable / cannot tell / untested):
Rule outcome — after the fix:
Behavior observed — before the fix (key pressed and value read):
Behavior observed — after the fix:
Manual and assistive technology check (run / not run):
Manual and assistive technology result:
(If not run) reason and next attempt:
Unconfirmed items, false-positive evidence, exception or waiver:
Retest owner and condition:`,
};

const content = {
  ko: {
    intro:
      '음소거 버튼은 두 번 고쳐졌습니다. 이 과업은 고칠 때마다 무엇이 달라졌고 무엇을 실제로 확인했는지를 한 묶음으로 적는 것입니다.',
    caption: '두 번의 수정 (교육용 기대표, 실행 결과가 아님)',
    head: ['수정', '보완한 것', '이름 규칙', 'Enter 뒤 aria-pressed'],
    rows: [
      ['A → B', '이름', '실패 → 통과', 'A는 이름으로 찾지 못함 → B는 false 그대로'],
      ['B → C', '키로 상태 변경', '통과 → 통과', 'false 그대로 → true'],
    ],
    after:
      'B에서 C로 가는 수정은 이름 규칙의 결과가 바뀌지 않습니다. 규칙만 보면 아무것도 고치지 않은 것처럼 보입니다. 그래서 묶음에는 규칙의 전후와 동작의 전후를 따로 적습니다.',
    sameTitle: '같은 조건으로 견줍니다',
    same: [
      '전과 후는 같은 시작 상태, 같은 행동, 같은 기대, 같은 환경으로 견줍니다. A와 B는 이 사이트에서 실행되지 않고 검사 프로젝트의 최소 문서에서만 열립니다. C는 ',
      '와 ',
      '의 실제 버튼입니다. 최소 문서에서 얻은 결과와 실제 페이지에서 얻은 결과는 조건이 다르므로, 같은 조건에서 얻은 것처럼 한 줄로 합치지 않습니다. 본문의 코드는 원리를 보이는 교육용 코드이고, 실제 구현은 실습의 버튼입니다.',
    ],
    source: [
      '직접 본 것, 제보, 미실행을 섞지 않는 원칙은 ',
      '에서 다뤘습니다. 브라우저의 자동 결과만으로 “사용자가 성공했다”고 적지 않습니다.',
    ],
    templateLabel: '수정 전후 근거 묶음 빈 양식',
    templateAfter:
      '아래 실습은 같은 칸을 화면에서 채워 일반 텍스트로 정리합니다. 무엇을 적었는지가 맞는지는 판정하지 않고, 비어 있는 칸만 알려 줍니다. 실습을 쓰지 않아도 위 빈 양식을 복사해 쓸 수 있습니다.',
  },
  en: {
    intro:
      'The mute button was fixed twice. This task is to write, as one bundle, what changed with each fix and what was actually confirmed.',
    caption: 'Two fixes (a teaching expectation table, not run results)',
    head: ['Fix', 'What it added', 'Name rule', 'aria-pressed after Enter'],
    rows: [
      ['A → B', 'A name', 'failed → passed', 'A cannot be found by name → B is still false'],
      ['B → C', 'State change by key', 'passed → passed', 'still false → true'],
    ],
    after:
      'The fix from B to C does not change the outcome of the name rule. Looking at the rule alone, it seems nothing was fixed. So the bundle writes the rule before and after separately from the behavior before and after.',
    sameTitle: 'Compare under the same conditions',
    same: [
      'Before and after are compared with the same starting state, the same action, the same expectation, and the same environment. A and B are not run on this site; they open only in minimal documents in the test project. C is the real button in ',
      ' and ',
      '. Results from a minimal document and results from a real page have different conditions, so do not merge them into one line as if they came from the same conditions. The code in the body is teaching code that shows the principle, and the real implementation is the button in the exercise.',
    ],
    source: [
      'The principle of not mixing what was seen directly, reports, and not-run entries was covered in ',
      '. Do not write “the user succeeded” from automated browser results alone.',
    ],
    templateLabel: 'Blank evidence bundle before and after a fix',
    templateAfter:
      'The exercise below fills the same fields on screen and tidies them into plain text. It does not judge whether what you wrote is right; it only tells you which fields are empty. You can copy and use the blank form above without the exercise.',
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <p>
        {c.same[0]}
        <PageLink locale={locale} id="axe-playwright-checks" hash="state-practice" />
        {c.same[1]}
        <PageLink locale={locale} id="behavior-tests" hash="path-practice" />
        {c.same[2]}
      </p>
      <p>
        {c.source[0]}
        <PageLink locale={locale} id="evidence-comparison" hash="final-task" />
        {c.source[1]}
      </p>
      <CodeBlock label={c.templateLabel} code={template[locale]} />
      <p>{c.templateAfter}</p>
      <EvidenceBundleDemo />
    </section>
  );
};
