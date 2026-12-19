import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 감사에서 나온 발견 세 건의 조치 순서를 정하고, 그 순서를 다른 사람이 따져 볼 수 있게 근거를 적는 것입니다. 세 건 모두 가상의 행사 서비스에서 나온 가상의 발견이고, 수치는 교육용으로 정했습니다.',
    listCaption: '세 발견 (가상)',
    listHead: ['발견', '무슨 일인가'],
    list: [
      ['F-01', 'EVT-17. 회차 목록의 음소거 버튼에 이름이 없어 S17의 버튼을 고르지 못함'],
      [
        'F-02',
        '세션이 만료되면 뜨는 재인증 창에서 키보드로 “계속” 버튼에 이를 수 없음. 드물게 뜨지만 그 창을 지나지 않으면 신청을 끝낼 수 없음',
      ],
      [
        'F-03',
        '모든 뷰에서 본문으로 건너뛰는 방법이 없어 매번 머리말과 메뉴를 지나야 함. 여러 화면에서 반복되지만 과업은 끝낼 수 있음',
      ],
    ],
    predict: '먼저 예상해 보세요. 가장 여러 화면에서 보이는 F-03을 가장 먼저 고쳐야 할까요?',
    caption: '세 발견을 같은 열로 견주기 (가상의 값)',
    head: ['열', 'F-01 음소거 버튼 이름', 'F-02 재인증 차단', 'F-03 반복되는 지연'],
    rows: [
      ['영향받는 과업', '한 회차만 음소거', '행사 신청 완료', '모든 과업의 시작'],
      [
        '영향받는 입력 방식',
        '버튼을 이름으로 찾거나 지목하는 방식',
        '키보드와 키보드에 기대는 방식 전부',
        '키보드로 순서대로 이동하는 방식',
      ],
      ['영향이 이어지는 기간', '고칠 때까지 매번', '재인증 창이 뜰 때마다', '뷰를 열 때마다'],
      [
        '차단 · 오조작 · 복구 비용',
        '고르지 못하거나 다른 회차를 음소거함. 같은 버튼으로 되돌릴 수 있음',
        '과업이 완전히 막힘. 입력하던 신청 내용을 잃음',
        '막히지 않음. 뷰마다 이동이 길어짐',
      ],
      [
        '관찰 수 / 시도 수',
        '제보 1건. 시도 수 모름',
        '평가자의 키보드 시도 2번 중 2번',
        '표본 14개 뷰 중 14개',
      ],
      [
        '빈도의 한계',
        '실제 발생 빈도 모름',
        '재현은 매번 됨. 실제 사용자에게 창이 얼마나 자주 뜨는지 모름',
        '표본 안의 수. 표본 밖 16개 뷰는 보지 않음',
      ],
      [
        '확산 범위',
        '공용 음소거 버튼 부품. 소비 화면 2곳 (V02, V03)',
        '재인증 창 1곳. 로그인이 필요한 모든 과정에 걸침',
        '공통 머리말. 모든 뷰',
      ],
      [
        '대안과 동등성',
        '회차 상세 V03에서 음소거 가능. 단계가 늘고, 그 방법을 사용자가 알아야 함. 동등하지 않음',
        '없음',
        '제목 단위로 이동하는 방법이 있을 수 있음. 입력 방식에 따라 다름. 일부만 동등',
      ],
      ['시간 제약', '없음', '있음. 창이 뜬 뒤 제한 시간 안에 응답해야 함', '없음'],
    ],
    answer:
      '아닙니다. F-03은 가장 넓게 퍼져 있지만 과업을 막지 않습니다. F-02는 한 곳에서, 드물게 생기지만 대안이 없고 입력한 내용까지 잃습니다.',
    zeroTitle: '빈도를 모른다는 것은 0이 아닙니다',
    zero: 'F-02의 실제 발생 빈도는 “모름”입니다. 이 칸을 0이나 “거의 없음”으로 바꿔 적지 않습니다. 평가자가 본 것은 2번 중 2번 재현됐다는 사실이고, 사용자에게 얼마나 자주 일어나는지는 다른 자료(세션 만료 설정, 과업에 걸리는 시간)로 확인할 일입니다. 제보가 1건이라는 것도 겪은 사람이 한 명이라는 뜻이 아닙니다.',
  },
  en: {
    intro:
      'The task is to set the order of action for three findings from the audit and write the grounds so another person can examine that order. All three are fictional findings from the fictional event service, with numbers set for teaching.',
    listCaption: 'Three findings (fictional)',
    listHead: ['Finding', 'What happens'],
    list: [
      [
        'F-01',
        'EVT-17. The mute buttons in the session list have no name, so the S17 button cannot be picked',
      ],
      [
        'F-02',
        'In the re-authentication window shown when the session expires, the “Continue” button cannot be reached by keyboard. It appears rarely, but registration cannot finish without passing it',
      ],
      [
        'F-03',
        'No view has a way to skip to the main content, so the header and menu must be passed every time. It repeats on many screens but tasks can be finished',
      ],
    ],
    predict: 'Predict first. Should F-03, seen on the most screens, be fixed first?',
    caption: 'Comparing three findings in the same columns (fictional values)',
    head: [
      'Column',
      'F-01 mute button name',
      'F-02 re-authentication block',
      'F-03 repeated delay',
    ],
    rows: [
      [
        'Affected task',
        'Mute one session only',
        'Complete event registration',
        'The start of every task',
      ],
      [
        'Affected input methods',
        'Methods that find or address a button by name',
        'Keyboard and everything that relies on it',
        'Methods that move in order by keyboard',
      ],
      [
        'How long the impact lasts',
        'Every time until fixed',
        'Every time the window appears',
        'Every time a view opens',
      ],
      [
        'Blocking, mis-operation, recovery cost',
        'Cannot pick, or mutes another session. Can be undone with the same button',
        'The task is completely blocked. Registration input in progress is lost',
        'Not blocked. Movement is longer on every view',
      ],
      [
        'Observations / attempts',
        '1 report. Attempts unknown',
        '2 of 2 keyboard attempts by the evaluator',
        '14 of 14 views in the sample',
      ],
      [
        'Limits of the frequency',
        'Real-world frequency unknown',
        'Reproduces every time. How often the window appears for real users is unknown',
        'A count within the sample. The 16 views outside it were not looked at',
      ],
      [
        'Spread',
        'The shared mute button part. 2 consumer screens (V02, V03)',
        'One re-authentication window. Spans every process that needs sign-in',
        'The common header. Every view',
      ],
      [
        'Alternative and equivalence',
        'Muting is possible on session detail V03. More steps, and the user must know of it. Not equivalent',
        'None',
        'Moving by headings may be available. Depends on the input method. Partly equivalent',
      ],
      [
        'Time constraint',
        'None',
        'Yes. A response is required within a time limit after the window appears',
        'None',
      ],
    ],
    answer:
      'No. F-03 spreads the widest but does not block a task. F-02 arises in one place, rarely, but has no alternative and even loses what was entered.',
    zeroTitle: 'Not knowing the frequency is not zero',
    zero: 'The real-world frequency of F-02 is “unknown”. Do not rewrite that cell as 0 or “almost never”. What the evaluator saw is that it reproduced 2 times out of 2; how often it happens to users is something to confirm with other material (session expiry settings, time the task takes). One report also does not mean one person experienced it.',
  },
};

export const FindingsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.findings.id}>
      <DocH2 {...toc.findings} />
      <p>{c.intro}</p>
      <DocTable caption={c.listCaption} head={c.listHead} rows={c.list} />
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <Callout variant="pitfall" title={c.zeroTitle}>
        {c.zero}
      </Callout>
    </section>
  );
};
