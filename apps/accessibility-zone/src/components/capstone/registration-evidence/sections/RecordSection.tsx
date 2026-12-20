import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `증거 ID:
과업: BK-23 (R18 한 건을 ‘현장’ 방식으로 신청하고 확인)
확인한 대상: 내 수정본 / 참조 화면 / 교육용 자료 (하나만)
코드 상태: 커밋 SHA 또는 작업 사본의 차이
수정 전과 후에 바꾼 한 가지:
데이터: R17 · R18 · P03 · 응답 순서
환경: OS / 브라우저 / 보조기술 · 각 판본 · 설정
입력 방법:
과정 (누른 것 순서대로):
결과 (본 것 · 들은 것):
실행한 사람과 날짜:
상태: 확인 / 미확인 / 재검증 필요`,
  en: `Evidence ID:
Task: BK-23 (register one R18 by the “On site” method and confirm)
Target checked: my fix / reference screen / teaching material (one only)
Code state: commit SHA, or the diff of the working copy
The one thing changed between before and after:
Data: R17 · R18 · P03 · response order
Environment: OS / browser / assistive technology · versions · settings
Input method:
Process (what was pressed, in order):
Result (what was seen · heard):
Who ran it, and the date:
Status: checked / not checked / needs re-verification`,
};

const example = {
  ko: `증거 ID: BK23-E-02 (작성 예. 가상의 값)
과업: BK-23
확인한 대상: 참조 화면
코드 상태: 저장소의 진입점 그대로 (booking-entry.ts 변경 없음)
수정 전과 후에 바꾼 한 가지: 해당 없음 (참조 화면은 수정 전이 없음)
데이터: 요청 A(오전) → 요청 B(오후) → B 성공 → A 성공
환경: (직접 쓴 기기의 OS · 브라우저 · 판본을 적는다)
입력 방법: 키보드
과정: 시간대 ‘오전’ → ‘오후’ → 요청 B 성공 전달 → 요청 A 성공 전달
결과: 시간대 ‘오후’, 목록에 R18 하나, 요청 A는 “반영 안 함”
실행한 사람과 날짜: (직접 적는다)
상태: 확인. 단, 내 수정본에 대한 기록이 아님`,
  en: `Evidence ID: BK23-E-02 (worked example; fictional values)
Task: BK-23
Target checked: reference screen
Code state: the repository entry as is (booking-entry.ts unchanged)
The one thing changed between before and after: not applicable (the reference screen has no before)
Data: request A (morning) → request B (afternoon) → B succeeds → A succeeds
Environment: (write the OS, browser, and versions of the device you used)
Input method: keyboard
Process: time of day “Morning” → “Afternoon” → deliver success for B → deliver success for A
Result: time of day “Afternoon”, R18 alone in the list, request A “not applied”
Who ran it, and the date: (write it yourself)
Status: checked. But it is not a record about my fix`,
};

const content = {
  ko: {
    intro:
      '고쳤다는 말은 증거가 아닙니다. 같은 과업을 같은 조건으로 다시 해 본 기록이 증거입니다. 이 페이지에서는 직접 고친 결과를 기록으로 남기고, 그 기록이 말하는 범위와 말하지 않는 범위를 함께 적습니다.',
    fixLink: '수정본이 아직 없으면 ',
    fixTail: '의 절차로 먼저 만듭니다. 이 페이지는 다른 페이지에서 적은 내용을 가져오지 않습니다.',
    sourceCaption: '확인한 대상 세 가지는 서로 대신할 수 없다',
    sourceHead: ['확인한 대상', '무엇을 말해 주나', '무엇을 말해 주지 않나'],
    sources: [
      [
        '내 수정본 (작업 사본의 내 파일)',
        '내가 고친 화면이 그 조건에서 낸 결과',
        '다른 커밋이나 다른 환경의 결과',
      ],
      [
        '참조 화면 (이 저장소의 기본 화면)',
        '기대값이 실제로 만들어질 수 있다는 것',
        '내 수정본이 같은 결과를 낸다는 것',
      ],
      [
        '교육용 자료 (본문의 표와 예시 코드)',
        '무엇을 볼지에 대한 설명',
        '작동 중인 화면을 검사한 결과',
      ],
    ],
    rule: '출처가 없는 기록은 “미확인”입니다. 기록한 뒤 코드, 데이터, 환경 가운데 하나라도 바뀌면 “재검증 필요”입니다. 수정 전과 후는 바꾼 한 가지만 다르게 두고 나머지를 같게 합니다.',
    blankLabel: '증거 기록 (복사해서 쓰기)',
    open: '작성 예 보기',
    exampleLabel: '작성 예: 참조 화면에서 응답 순서 확인 (가상)',
    calloutTitle: '참조 화면의 기록은 내 수정의 증거가 아닙니다',
    callout:
      '참조 화면에서 통과한 것을 내 수정본의 통과로 옮겨 적지 않습니다. 대상이 다르면 증거 ID도 따로 둡니다.',
  },
  en: {
    intro:
      'Saying it is fixed is not evidence. A record of doing the same task again under the same conditions is. On this page you record the result of your own fix, and write down what that record covers together with what it does not.',
    fixLink: 'If you do not have a fix yet, make one first with the procedure in ',
    fixTail: '. This page does not carry over anything you wrote on other pages.',
    sourceCaption: 'The three targets checked cannot stand in for each other',
    sourceHead: ['Target checked', 'What it tells you', 'What it does not tell you'],
    sources: [
      [
        'My fix (my file in the working copy)',
        'The result the screen I fixed gave under those conditions',
        'Results at another commit or in another environment',
      ],
      [
        'Reference screen (the default screen of this repository)',
        'That the expected values can really be produced',
        'That my fix gives the same result',
      ],
      [
        'Teaching material (tables and example code in the text)',
        'An explanation of what to look at',
        'The result of checking a running screen',
      ],
    ],
    rule: 'A record without a source is “not checked”. If the code, the data, or the environment changes after recording, it “needs re-verification”. Before and after differ in the one thing changed, and everything else is kept the same.',
    blankLabel: 'Evidence record (copy and use)',
    open: 'Show a worked example',
    exampleLabel: 'Worked example: checking response order on the reference screen (fictional)',
    calloutTitle: 'A record of the reference screen is not evidence for my fix',
    callout:
      'Do not copy a pass on the reference screen over as a pass of your fix. Different targets get separate evidence IDs.',
  },
};

export const RecordSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.record.id}>
      <DocH2 {...toc.record} />
      <p>{c.intro}</p>
      <p>
        {c.fixLink}
        <PageLink locale={locale} id="registration-repair" hash="my-fix-first" />
        {c.fixTail}
      </p>
      <DocTable caption={c.sourceCaption} head={c.sourceHead} rows={c.sources} />
      <p>{c.rule}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <details className="rounded-sm border border-stroke-light p-md">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.open}</summary>
        <CodeBlock label={c.exampleLabel} code={example[locale]} />
      </details>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
