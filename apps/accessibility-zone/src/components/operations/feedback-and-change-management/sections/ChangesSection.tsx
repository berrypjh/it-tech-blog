import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '고친 뒤에도 주변은 계속 바뀝니다. 표준이 개정되고, 브라우저와 운영체제와 보조기술의 새 버전이 나오고, 외부 위젯과 공용 컴포넌트가 바뀝니다. 변경마다 같은 여섯 가지를 적습니다.',
    predict:
      '먼저 예상해 보세요. 화면 낭독기의 새 버전이 나왔다면 F-01이 재발했다고 기록해야 할까요?',
    caption: '변경 기록 (가상의 채운 예. 판본과 날짜는 실제 변경에서 채움)',
    head: [
      '변경',
      '출처 · 판본과 적용일',
      '영향받는 조합 · 과업',
      '검사 갱신',
      '재검토 책임',
      '안내문 갱신 · 재개 조건',
    ],
    rows: [
      [
        '표준 개정',
        '(문서 이름, 판본, 발행일과 우리가 적용하기로 한 날)',
        '목표 기준에 걸린 모든 판정 행',
        '판정 기록의 판본 칸. 새 항목의 검사',
        '접근성 담당',
        '안내문의 “적용한 표준” 줄. 판정이 바뀌는 행이 있으면 그 발견을 다시 엶',
      ],
      [
        '브라우저 · 운영체제 · 보조기술의 새 버전',
        '(제품 이름, 버전, 출시일과 지원 조합에 넣은 날)',
        '지원 조합 가운데 그 제품이 든 행. 음소거 과업',
        '지원 조합표. 수동 확인 목록',
        '검증 담당',
        '안내문의 “확인한 환경”. 재발이 관찰되면 그 발견을 다시 엶',
      ],
      [
        '외부 위젯 업데이트',
        '(공급자의 통지, 버전, 우리 빌드에 반영한 날)',
        '신청 과정. 프레임 드나듦과 오류 복구',
        '연동 인수 확인 목록',
        '연동 담당',
        '안내문의 “알려진 한계”. 인수 조건을 못 채우면 대체 경로를 안내',
      ],
      [
        '공용 컴포넌트 변경',
        '(변경 요청 번호, 부품 버전, 배포일)',
        '그 부품을 쓰는 모든 소비 화면',
        '부품 계약의 검사와 소비 화면의 회귀 검사',
        '부품 담당',
        '이름 · 상태 계약이 바뀌면 관련 발견을 다시 엶',
      ],
    ],
    answer:
      '아닙니다. 새 버전이 나왔다는 것은 다시 확인하라는 신호입니다. 재발은 그 버전에서 같은 문제를 실제로 본 뒤에 적습니다. 둘을 섞으면 일어나지 않은 문제가 기록에 남거나, 반대로 “새 버전이니 괜찮겠지”가 확인을 대신하게 됩니다.',
    signalCaption: '재검토 신호와 관찰된 재발',
    signalHead: ['구분', '무엇이 있었는가', '기록에 적는 것', '제보의 상태'],
    signal: [
      [
        '재검토 신호',
        '조건이 바뀜. 문제를 본 것은 아님',
        '바뀐 것, 다시 확인할 조합과 과업, 담당, 기한',
        '그대로. 재검증 항목만 미실행으로 돌아감',
      ],
      [
        '관찰된 재발',
        '바뀐 조건에서 같은 문제를 실제로 봄',
        '본 빌드 · 조합 · 날짜 · 단계와 출처',
        '다시 엶',
      ],
    ],
    oldTitle: '조건이 바뀌면 예전 판정을 다시 쓰지 않습니다',
    old: '지난 버전에서의 “확인함”은 지난 버전에 대한 기록입니다. 새 버전의 칸에 옮겨 적지 않습니다. 새 버전의 칸은 다시 확인하기 전까지 미실행입니다. 예전 기록은 지우지 않고 그대로 둡니다. 무엇이 언제 확인됐는지가 이력입니다.',
  },
  en: {
    intro:
      'After a fix the surroundings keep changing. Standards are revised, new versions of browsers, operating systems, and assistive technology come out, and external widgets and shared components change. Write the same six things for every change.',
    predict:
      'Predict first. If a new version of a screen reader came out, should you record that F-01 has recurred?',
    caption:
      'Change record (fictional filled-in example; fill in versions and dates from the real change)',
    head: [
      'Change',
      'Source, version, and date applied',
      'Affected combinations, tasks',
      'Check updates',
      'Review owner',
      'Statement update, reopening condition',
    ],
    rows: [
      [
        'Standard revision',
        '(Document name, version, publication date, and the day we decided to apply it)',
        'Every verdict row tied to the target criteria',
        'The version cell of verdict records. Checks for new items',
        'Accessibility lead',
        'The “standard applied” line of the statement. If a row’s verdict changes, reopen that finding',
      ],
      [
        'New version of a browser, operating system, or assistive technology',
        '(Product name, version, release date, and the day it entered the supported combinations)',
        'Rows of the supported combinations that include that product. The mute task',
        'The supported combinations table. The manual check list',
        'Verifier',
        'The “environments tested” of the statement. If a recurrence is observed, reopen that finding',
      ],
      [
        'External widget update',
        '(The supplier’s notice, version, and the day it reached our build)',
        'The registration process. Moving in and out of the frame, and error recovery',
        'The integration acceptance check list',
        'Integration owner',
        'The “known limitations” of the statement. If acceptance conditions are not met, point to the alternative path',
      ],
      [
        'Shared component change',
        '(Change request number, part version, release date)',
        'Every consumer screen that uses the part',
        'Checks of the part contract and regression checks of consumer screens',
        'Part owner',
        'If the name or state contract changes, reopen related findings',
      ],
    ],
    answer:
      'No. A new version coming out is a signal to check again. A recurrence is written after the same problem is actually seen in that version. Mix the two and a problem that did not happen stays in the record, or conversely “it is a new version, so it is probably fine” stands in for checking.',
    signalCaption: 'Review signal and observed recurrence',
    signalHead: ['Kind', 'What happened', 'What is written in the record', 'State of the report'],
    signal: [
      [
        'Review signal',
        'A condition changed. The problem was not seen',
        'What changed, the combinations and tasks to check again, the owner, the deadline',
        'Unchanged. Only the retest items return to not run',
      ],
      [
        'Observed recurrence',
        'The same problem was actually seen under the changed condition',
        'The build, combination, date, and steps seen, with the source',
        'Reopened',
      ],
    ],
    oldTitle: 'When a condition changes, do not reuse the old verdict',
    old: 'A “confirmed” from the last version is a record about the last version. Do not copy it into the cell for the new version. The cell for the new version is not run until it is checked again. Do not delete old records; leave them as they are. What was confirmed and when is the history.',
  },
};

export const ChangesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.changes.id}>
      <DocH2 {...toc.changes} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <DocTable caption={c.signalCaption} head={c.signalHead} rows={c.signal} />
      <Callout variant="pitfall" title={c.oldTitle}>
        {c.old}
      </Callout>
    </section>
  );
};
