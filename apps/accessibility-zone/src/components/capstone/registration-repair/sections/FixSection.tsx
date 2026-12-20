import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const shared = 'apps/accessibility-zone/src/components/capstone/shared';

const setup = {
  ko: `# 저장소 루트에서 실행합니다. 설치는 README.md의 절차대로 최초 한 번만 합니다.
pnpm install

# 1. 시작 코드를 내 파일로 복사합니다. -n은 이미 있는 파일을 덮어쓰지 않습니다.
cp -n ${shared}/BookingCandidate.tsx \\
      ${shared}/BookingMine.tsx

# 2. 개발 서버를 켭니다.
pnpm dev:a11y
# 열 주소: http://localhost:4001/accessibility/registration-repair

# 3. 다른 터미널에서 23장 검사를 돌립니다.
pnpm nx e2e @it-tech-blog/accessibility-zone-e2e -- src/chapter-23.spec.ts --project=chromium`,
  en: `# Run from the repository root. Install once, following README.md.
pnpm install

# 1. Copy the starter code into your own file. -n does not overwrite an existing file.
cp -n ${shared}/BookingCandidate.tsx \\
      ${shared}/BookingMine.tsx

# 2. Start the dev server.
pnpm dev:a11y
# Address to open: http://localhost:4001/accessibility/registration-repair

# 3. In another terminal, run the chapter 23 checks.
pnpm nx e2e @it-tech-blog/accessibility-zone-e2e -- src/chapter-23.spec.ts --project=chromium`,
};

const entry = {
  ko: `// ${shared}/booking-entry.ts

// 고치는 동안: 이 한 줄만 바꿉니다.
export { BookingCandidate as Booking } from './BookingMine';

// 끝나면: 원래 줄로 되돌립니다.
export { BookingReference as Booking } from './BookingReference';`,
  en: `// ${shared}/booking-entry.ts

// While fixing: change this one line only.
export { BookingCandidate as Booking } from './BookingMine';

// When done: put the original line back.
export { BookingReference as Booking } from './BookingReference';`,
};

const restore = {
  ko: `# 되돌린 뒤 이 명령의 출력이 비어 있으면 진입점이 원래대로입니다.
git diff -- ${shared}/booking-entry.ts`,
  en: `# After restoring, an empty output from this command means the entry is back to the original.
git diff -- ${shared}/booking-entry.ts`,
};

const content = {
  ko: {
    intro:
      '이 페이지의 과업은 읽기가 아니라 고치기입니다. 공개된 이 페이지는 참조 구현을 보여 주고, 결함이 든 시작 코드는 저장소의 파일로만 있습니다. 자기 작업 사본에서 시작 코드를 자기 파일로 옮겨 고친 뒤, 이 페이지와 같은 검사로 확인합니다.',
    planLink: '어디가 왜 그런지는 이 섹션에 없습니다. 먼저 ',
    planTail: '에서 세운 계획으로 관찰하세요.',
    taskTitle: '과업과 관찰할 결과',
    taskCaption: '고친 화면에서 관찰되어야 하는 것 (BK-23, 가상)',
    taskHead: ['시작 경로', '할 일', '관찰되어야 하는 결과'],
    tasks: [
      [
        '경로 1: 회차 고르기',
        '화면에 있는 조작 요소를 하나씩 확인',
        '모든 버튼과 선택지에 이름이 있음',
      ],
      [
        '경로 2: 회차 고르기',
        '시간대 ‘오전’(요청 A) → 곧바로 ‘오후’(요청 B) → B 성공 전달 → A 성공 전달',
        '시간대는 ‘오후’, 목록은 R18 하나. 요청 A는 “반영 안 함”',
      ],
      [
        '경로 3: 신청 방식부터',
        '‘현장’ 선택 → 검토 → 제출 → 제출 응답 전달 (첫 제출은 거절됨)',
        '수정 화면으로 돌아왔을 때 ‘현장’이 선택된 채로 있음',
      ],
      [
        '경로 4: 이어서',
        '검토 → 제출 → 제출 응답 전달',
        '확정: R18 1건, R17 0건. 보낸 제출 요청은 2건',
      ],
      [
        '경로 5: 신청 확인',
        '신청 취소 → 취소하지 않고 닫기. 다시 신청 취소 → 신청 취소 확정',
        '닫으면 1건이 남고 초점이 ‘신청 취소’ 버튼으로 돌아옴. 확정하면 0건이고 초점이 ‘신청 내역’ 제목으로 감',
      ],
    ],
    taskAfter:
      '경로는 서로 독립입니다. 한 경로가 막혀도 “처음부터 다시”로 돌아가 다른 경로를 확인할 수 있습니다. 시작 코드에도 키보드 함정이나 점멸은 없습니다.',
    procedureTitle: '내 파일에서 고치는 절차',
    steps: [
      '시작 코드 BookingCandidate.tsx를 BookingMine.tsx로 복사합니다. 원본은 고치지 않습니다.',
      'booking-entry.ts의 한 줄을 내 파일로 바꿉니다.',
      '같은 주소의 이 페이지를 열어 위 경로를 직접 해 보고, 23장 검사를 돌립니다. 몇 개가 실패하는 것이 시작 상태입니다.',
      'BookingMine.tsx만 고칩니다. 검사 파일의 기대값은 바꾸지 않습니다.',
      'booking-entry.ts의 한 줄을 원래대로 되돌립니다.',
    ],
    setupLabel: '준비와 실행 (작업 사본에서)',
    entryLabel: '진입점의 한 줄',
    restoreLabel: '되돌렸는지 확인',
    mineNote:
      'BookingMine.tsx는 자기 파일입니다. 끝난 뒤 지우거나 보관하는 것은 직접 정합니다. 설치와 실행은 직접 고칠 때만 필요하고, 참조 화면을 조작해 보는 데는 필요하지 않습니다.',
    failTitle: '검사가 실패하면 먼저 볼 것',
    fail: '시작 코드로 바꾼 뒤 실패해야 하는 것은 제목이 “23.2”로 시작하는 검사 가운데 일부입니다. 페이지를 찾지 못했거나 서버에 연결하지 못해 실패한 것은 결함을 찾은 것이 아닙니다. 개발 서버가 켜져 있는지와 주소를 먼저 확인합니다.',
    calloutTitle: '풀이를 읽는 것은 수정이 아닙니다',
    callout:
      '패치 해설을 먼저 열면 고칠 곳이 그대로 보입니다. 직접 고친 뒤에 열어, 자기 수정과 무엇이 다른지 견주는 데 씁니다.',
  },
  en: {
    intro:
      'The task of this page is fixing, not reading. This public page shows the reference implementation, and the starter code with defects exists only as a file in the repository. In your own working copy, move the starter code into your own file, fix it, and check it with the same checks as this page.',
    planLink: 'Where and why is not in this section. First observe with the plan you made in ',
    planTail: '.',
    taskTitle: 'The task and the results to observe',
    taskCaption: 'What must be observed on the fixed screen (BK-23, fictional)',
    taskHead: ['Starting path', 'What to do', 'The result that must be observed'],
    tasks: [
      [
        'Path 1: choosing a session',
        'Check each control on the screen one by one',
        'Every button and option has a name',
      ],
      [
        'Path 2: choosing a session',
        'Time of day “Morning” (request A) → “Afternoon” right away (request B) → deliver success for B → deliver success for A',
        'Time of day is “Afternoon” and the list is R18 alone. Request A reads “not applied”',
      ],
      [
        'Path 3: from registration method',
        'Choose “On site” → review → submit → deliver the submit response (the first submission is rejected)',
        '“On site” is still chosen when you are back on the editing screen',
      ],
      [
        'Path 4: continuing',
        'Review → submit → deliver the submit response',
        'Confirmed: R18 1, R17 0. Submit requests sent: 2',
      ],
      [
        'Path 5: registration confirmation',
        'Cancel registration → close without cancelling. Cancel registration again → confirm cancelling',
        'Closing keeps 1 and returns focus to the “Cancel registration” button. Confirming leaves 0 and moves focus to the “Registrations” heading',
      ],
    ],
    taskAfter:
      'The paths are independent. If one path is stuck, “Start over” takes you back so you can check another. Even the starter code has no keyboard trap or flashing.',
    procedureTitle: 'The procedure for fixing in your own file',
    steps: [
      'Copy the starter code BookingCandidate.tsx to BookingMine.tsx. Do not edit the original.',
      'Change the one line in booking-entry.ts to your file.',
      'Open this page at the same address, go through the paths above yourself, and run the chapter 23 checks. Some failing is the starting state.',
      'Edit BookingMine.tsx only. Do not change the expectations in the check file.',
      'Put the one line in booking-entry.ts back to the original.',
    ],
    setupLabel: 'Setup and running (in your working copy)',
    entryLabel: 'The one line of the entry',
    restoreLabel: 'Checking it was restored',
    mineNote:
      'BookingMine.tsx is your own file. Whether to delete or keep it afterwards is up to you. Installing and running are needed only when you fix it yourself, not for trying the reference screen.',
    failTitle: 'What to look at first when a check fails',
    fail: 'After switching to the starter code, what should fail is some of the checks whose title starts with “23.2”. A failure because the page was not found or the server could not be reached is not a defect found. First check that the dev server is running, and the address.',
    calloutTitle: 'Reading a solution is not a fix',
    callout:
      'Opening the patch notes first shows exactly where to fix. Open them after fixing it yourself, to compare what differs from your own fix.',
  },
};

export const FixSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.fix.id}>
      <DocH2 {...toc.fix} />
      <p>{c.intro}</p>
      <p>
        {c.planLink}
        <PageLink locale={locale} id="registration-brief" hash="scope-and-plan" />
        {c.planTail}
      </p>
      <DocH3>{c.taskTitle}</DocH3>
      <DocTable caption={c.taskCaption} head={c.taskHead} rows={c.tasks} />
      <p>{c.taskAfter}</p>
      <DocH3>{c.procedureTitle}</DocH3>
      <ol>
        {c.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <CodeBlock label={c.setupLabel} code={setup[locale]} />
      <CodeBlock label={c.entryLabel} code={entry[locale]} />
      <CodeBlock label={c.restoreLabel} code={restore[locale]} />
      <p>{c.mineNote}</p>
      <DocH3>{c.failTitle}</DocH3>
      <p>{c.fail}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
