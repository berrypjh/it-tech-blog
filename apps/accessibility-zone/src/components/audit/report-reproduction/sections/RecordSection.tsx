import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `| 항목 | 내용 |
| --- | --- |
| 사용자 목표 | |
| 입력 방식 | |
| 환경 · 버전 | |
| 빌드 | |
| 시작 상태 | |
| 최소 재현 단계 | |
| 기대한 결과 | |
| 실제 관찰과 출처 | |
| 처음 실패한 단계 | |
| 영향과 복구 | |
| 확인 못 한 조건 | |`,
  en: `| Item | Content |
| --- | --- |
| User goal | |
| Input method | |
| Environment, versions | |
| Build | |
| Starting state | |
| Minimal reproduction steps | |
| Expected result | |
| Actual observation and source | |
| First failing step | |
| Impact and recovery | |
| Unconfirmed conditions | |`,
};

const content = {
  ko: {
    intro:
      '재현 기록은 열한 칸입니다. 앞의 다섯 칸은 조건이고, 가운데 세 칸은 한 일과 본 것이며, 뒤의 세 칸은 어디서 막혔고 무엇을 모르는지입니다. 먼저 빈 표를 복사해 EVT-17로 직접 채워 보세요.',
    blankLabel: '빈 재현 기록 (복사해서 쓰기)',
    filledNote:
      '아래는 채운 예입니다. 모든 값은 교육용으로 정한 가상의 값이고, 누가 실제로 실행한 결과가 아닙니다.',
    caption: 'EVT-17 재현 기록 (가상의 채운 예)',
    head: ['항목', '내용'],
    rows: [
      [
        '사용자 목표',
        'S17만 음소거 적용으로 저장. S18은 음소거 해제 유지. 실패하면 오류를 찾아 다시 시도',
      ],
      ['입력 방식', '화면 낭독기로 버튼만 차례로 훑어 이동 (제보자에게 다시 물어 확인했다고 가정)'],
      [
        '환경 · 버전',
        '(브라우저 · 운영체제 · 보조기술의 이름과 버전을 적는다. 이 예에서는 정하지 않음)',
      ],
      ['빌드', '가상 버전 “아이콘만 남긴 목록”. 지금의 20.3이 아님'],
      ['시작 상태', '목록에 S17과 S18 두 행. 둘 다 음소거 해제. 대기 중인 저장 없음'],
      [
        '최소 재현 단계',
        '1. 목록 영역으로 이동 2. 버튼만 훑어 첫 번째 음소거 버튼에 도달 3. 다음 버튼으로 이동 4. S17의 버튼이라고 판단한 것을 누름',
      ],
      [
        '기대한 결과',
        '2 · 3단계에서 각 버튼이 어느 회차의 것인지 알 수 있고, 4단계 뒤 S17만 저장 대기가 됨',
      ],
      [
        '실제 관찰과 출처',
        '제보: 어느 버튼인지 구별하기 어려웠다 (출처: 사용자 제보). 코드: 두 버튼의 이름이 비어 있거나 같다 (출처: 고정 코드 판독). 직접 관찰: 미실행',
      ],
      ['처음 실패한 단계', '2단계. 대상을 고르지 못함. 저장 요청은 아직 보내지 않았음'],
      [
        '영향과 복구',
        '과업을 시작하지 못하거나 다른 회차를 음소거할 수 있음. 잘못 눌렀다면 같은 버튼을 다시 눌러 되돌림',
      ],
      [
        '확인 못 한 조건',
        '환경과 버전, 행의 글을 따라 읽었을 때 구별되는지, 다른 입력 방식에서도 같은지',
      ],
    ],
    sources: [
      '관찰의 출처를 나누는 방법은 ',
      '에서, 조건별로 기록하는 양식은 ',
      '에서 다뤘습니다. 제보는 “들은 것”이고 직접 관찰과 같은 무게로 쓰지 않습니다.',
    ],
    firstFail:
      '“처음 실패한 단계” 칸이 중요합니다. EVT-17은 대상을 고르는 2단계에서 막혔습니다. 저장 뒤의 실패 처리는 그다음 문제이고, 20.3에서 다룬 별개의 계약입니다. 두 문제를 한 건으로 묶으면 하나를 고치고 닫아 버리게 됩니다.',
  },
  en: {
    intro:
      'A reproduction record has eleven cells. The first five are conditions, the middle three are what was done and seen, and the last three are where it got stuck and what is not known. First copy the blank table and fill it in for EVT-17 yourself.',
    blankLabel: 'Blank reproduction record (copy and use)',
    filledNote:
      'Below is a filled-in example. Every value is a fictional value set for teaching, not the result of anyone actually running it.',
    caption: 'EVT-17 reproduction record (fictional filled-in example)',
    head: ['Item', 'Content'],
    rows: [
      [
        'User goal',
        'Save only S17 as muted. Keep S18 not muted. On failure, find the error and retry',
      ],
      [
        'Input method',
        'Moves by skimming buttons only, in order, with a screen reader (assume this was confirmed by asking the reporter)',
      ],
      [
        'Environment, versions',
        '(Write the names and versions of browser, operating system, and assistive technology. Not set in this example)',
      ],
      ['Build', 'The fictional version “list with icons only”. Not the current 20.3'],
      ['Starting state', 'Two rows in the list, S17 and S18. Both not muted. No save waiting'],
      [
        'Minimal reproduction steps',
        '1. Move to the list region 2. Skim buttons to reach the first mute button 3. Move to the next button 4. Press the one judged to be the S17 button',
      ],
      [
        'Expected result',
        'At steps 2 and 3 you can tell which session each button belongs to, and after step 4 only S17 is waiting to save',
      ],
      [
        'Actual observation and source',
        'Report: it was hard to tell which button was which (source: user report). Code: the two buttons have empty or identical names (source: reading fixed code). Direct observation: not run',
      ],
      [
        'First failing step',
        'Step 2. The target could not be picked. No save request had been sent yet',
      ],
      [
        'Impact and recovery',
        'The task cannot start, or another session may be muted. If the wrong one was pressed, press the same button again to undo',
      ],
      [
        'Unconfirmed conditions',
        'Environment and versions; whether reading along the row text tells them apart; whether other input methods behave the same',
      ],
    ],
    sources: [
      'How to separate the sources of observations was covered in ',
      ', and a form that records per condition in ',
      '. A report is “something heard” and is not given the same weight as direct observation.',
    ],
    firstFail:
      'The “first failing step” cell matters. EVT-17 got stuck at step 2, picking the target. Failure handling after saving is the next problem and a separate contract covered in 20.3. Bundle the two into one issue and you fix one and close it.',
  },
};

export const RecordSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.record.id}>
      <DocH2 {...toc.record} />
      <p>{c.intro}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <p>{c.filledNote}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        {c.sources[0]}
        <PageLink locale={locale} id="observation-sources" />
        {c.sources[1]}
        <PageLink locale={locale} id="evidence-comparison" hash="final-task" />
        {c.sources[2]}
      </p>
      <p>{c.firstFail}</p>
    </section>
  );
};
