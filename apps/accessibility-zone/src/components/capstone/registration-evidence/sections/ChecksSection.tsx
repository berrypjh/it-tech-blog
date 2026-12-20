import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `증거 ID:
도구와 판본: (예: axe-core / axe-playwright의 설치된 판본)
범위 (선택자):
검사 전 확인한 상태: (열린 실습 · 단계 · 보이는 대상의 역할과 개수)
실행한 규칙: 기본 규칙 전체 / 고른 규칙
제외한 것과 이유:
violations:
passes (개수):
incomplete:
inapplicable (개수):
이 결과가 말하지 않는 것:`,
  en: `Evidence ID:
Tool and version: (for example, the installed versions of axe-core / axe-playwright)
Scope (selector):
State checked before running: (opened exercise · step · roles and counts of visible targets)
Rules run: all default rules / chosen rules
Exclusions and reasons:
violations:
passes (count):
incomplete:
inapplicable (count):
What this result does not say:`,
};

const content = {
  ko: {
    intro:
      '같은 화면에 검사 두 개를 겁니다. 하나는 규칙을 보고, 하나는 과업의 결과를 봅니다. 둘은 서로 다른 것을 잡습니다.',
    compareCaption: '같은 화면에서 두 검사가 보는 것',
    compareHead: ['검사', '보는 것', '잡는 것', '잡지 못하는 것'],
    compare: [
      [
        '규칙 검사 (자동 접근성 규칙)',
        '렌더된 요소의 이름 · 역할 · 속성',
        '이름이 빈 버튼. 고친 뒤에는 이름이 있는지',
        '늦은 응답이 목록을 덮는 것, 초안이 사라지는 것',
      ],
      [
        '행동 검사 (과업을 따라 하는 검사)',
        '조작한 뒤의 목록 · 선택 · 상태 글 · 초점',
        '요청 B 뒤에 요청 A가 와도 R18 목록이 남는지, 거절 뒤 ‘현장’이 남는지',
        '검사가 누르지 않은 경로, 보조기술이 실제로 읽는 것',
      ],
    ],
    after:
      '규칙 검사가 0건이어도 과업은 실패할 수 있습니다. 규칙 검사의 결과를 “신청이 된다”는 판정으로 쓰지 않습니다.',
    orderCaption: '검사를 쓰는 순서',
    orderHead: ['순서', '하는 일', '이유'],
    order: [
      [
        '1',
        '검사할 실습을 먼저 열고, 그 단계가 렌더됐는지 확인',
        '닫힌 화면을 검사하면 0건이 나옴',
      ],
      [
        '2',
        '영역 안에서 대상의 역할과 개수를 먼저 확인',
        '이름으로만 찾으면 이름이 없는 요소는 찾지 못해, 검사가 원인을 말하지 못하고 멈춤',
      ],
      ['3', '그다음 이름을 따로 확인', '이름이 비었다는 것이 실패의 이유로 남음'],
      [
        '4',
        '처음 · 오류 · 확정 · 창이 열린 상태를 따로 검사',
        '한 상태의 결과는 다른 상태를 말하지 않음',
      ],
      [
        '5',
        '역할 · 이름 · 실제 키로 조작하고, 결과를 기다리는 단언을 씀',
        '강제 클릭 · 초점 주입 · 고정 대기는 사용자가 할 수 없는 조작으로 통과시킴',
      ],
    ],
    repo: '이 저장소의 23장 검사는 참조 화면을 연 뒤 위 순서로 검사합니다. 검사 파일은 apps/accessibility-zone-e2e/src/chapter-23.spec.ts이고, Tab 키는 같은 폴더의 keys.ts를 거칩니다. 응답을 전달하는 조절기 버튼은 화면에 있는 교육용 조작입니다. 실제 서비스의 응답 순서를 사용자가 정한다는 뜻이 아닙니다.',
    fixture:
      '결함 하나만 넣은 격리된 예제로 검사가 그 결함을 잡는지 볼 수 있습니다. 그 결과는 검사에 대한 증거이고, 실제 화면에 대한 증거가 아닙니다. 본문에 적힌 코드를 읽은 것도 작동 중인 수정본을 검사한 기록이 아닙니다.',
    more: '경로를 따라가는 검사를 쓰는 법은 ',
    moreMid: '에, 결과를 보관하는 법은 ',
    moreTail: '에 있습니다.',
    blankLabel: '규칙 검사 기록 (복사해서 쓰기)',
    calloutTitle: '0건은 “이 범위, 이 상태, 이 규칙에서 0건”입니다',
    callout:
      '범위와 상태, 실행한 규칙을 함께 적지 않은 0건은 읽는 사람이 서비스 전체의 결과로 오해합니다.',
  },
  en: {
    intro:
      'Put two checks on the same screen. One looks at rules, and one looks at the result of the task. They catch different things.',
    compareCaption: 'What the two checks look at on the same screen',
    compareHead: ['Check', 'What it looks at', 'What it catches', 'What it cannot catch'],
    compare: [
      [
        'Rule check (automated accessibility rules)',
        'Names, roles, and attributes of rendered elements',
        'A button with an empty name; after the fix, whether it has a name',
        'A late response overwriting the list, or a draft disappearing',
      ],
      [
        'Behavior check (a check that follows the task)',
        'The list, choice, status text, and focus after operating',
        'Whether the R18 list stays when request A comes after request B, and whether “On site” stays after a rejection',
        'Paths the check did not press, and what assistive technology really reads',
      ],
    ],
    after:
      'The task can fail even when the rule check reports zero. Do not write a rule check result as a verdict that “registering works”.',
    orderCaption: 'The order for writing a check',
    orderHead: ['Order', 'What to do', 'Why'],
    order: [
      [
        '1',
        'Open the exercise to check first, and confirm that the step is rendered',
        'Checking a closed screen gives zero',
      ],
      [
        '2',
        'Inside the region, confirm the roles and counts of the targets first',
        'Finding by name alone cannot find an element without a name, so the check stops without saying the cause',
      ],
      ['3', 'Then check the names separately', 'The empty name stays as the reason for failure'],
      [
        '4',
        'Check the initial, error, confirmed, and window-open states separately',
        'The result of one state says nothing about another',
      ],
      [
        '5',
        'Operate by role, name, and real keys, and use assertions that wait for the result',
        'Forced clicks, injected focus, and fixed waits pass with operations a user cannot do',
      ],
    ],
    repo: 'The chapter 23 checks in this repository open the reference screen and then check in the order above. The check file is apps/accessibility-zone-e2e/src/chapter-23.spec.ts, and the Tab key goes through keys.ts in the same folder. The controller buttons that deliver responses are a teaching control on the screen. They do not mean that a user decides the response order of a real service.',
    fixture:
      'With an isolated example holding just one defect, you can see whether a check catches that defect. That result is evidence about the check, not about the real screen. Reading the code written in the text is also not a record of checking a running fix.',
    more: 'How to write a check that follows a path is in ',
    moreMid: ', and how to keep results is in ',
    moreTail: '.',
    blankLabel: 'Rule check record (copy and use)',
    calloutTitle: 'Zero means “zero in this scope, this state, and these rules”',
    callout:
      'A zero written without its scope, state, and rules is misread as a result for the whole service.',
  },
};

export const ChecksSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.checks.id}>
      <DocH2 {...toc.checks} />
      <p>{c.intro}</p>
      <DocTable caption={c.compareCaption} head={c.compareHead} rows={c.compare} />
      <p>{c.after}</p>
      <DocTable caption={c.orderCaption} head={c.orderHead} rows={c.order} />
      <p>{c.repo}</p>
      <p>{c.fixture}</p>
      <p>
        {c.more}
        <PageLink locale={locale} id="behavior-tests" hash="path-practice" />
        {c.moreMid}
        <PageLink locale={locale} id="evidence-management" hash="final-task" />
        {c.moreTail}
      </p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
