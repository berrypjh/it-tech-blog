import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const repro = {
  ko: `[최소 재현] 설정 팝오버를 Escape로 닫은 뒤의 초점
환경: (브라우저 · 버전 · 운영체제를 적는다)
패키지: @berrypjh/react-ui 1.2.0, 소비 코드 packages/ui/src/shell/SettingsPopover.tsx
순서:
  1. Tab으로 “설정” 버튼에 가서 Enter
  2. Tab으로 패널 안의 첫 선택지로 이동
  3. Escape
기대: 패널이 닫히고 초점이 “설정” 버튼에 있다
실제: (직접 실행해 적는다. 실행 전에는 미확인)
영향: 키보드 사용자가 닫은 뒤 하던 자리를 잃는지`,
  en: `[Minimal reproduction] Focus after closing the settings popover with Escape
Environment: (write browser, version, operating system)
Package: @berrypjh/react-ui 1.2.0, consumer code packages/ui/src/shell/SettingsPopover.tsx
Steps:
  1. Tab to the “Settings” button and press Enter
  2. Tab to the first option inside the panel
  3. Escape
Expected: the panel closes and focus is on the “Settings” button
Actual: (run it and write. Unknown before running)
Impact: whether keyboard users lose their place after closing`,
};

const content = {
  ko: {
    intro:
      '평가표의 미확인 칸은 그대로 두면 잊힙니다. 칸마다 누가 확인하고, 결과에 따라 무엇을 할지를 정해 둡니다. 판정은 패키지 전체가 아니라 조합마다 내립니다.',
    caption: '조합별 판정과 조건 (예시 정책)',
    head: ['조합', '지금의 판정', '도입을 유지할 조건', '보류 · 교체로 바꿀 조건', '임시 대안'],
    rows: [
      [
        '열기 버튼의 이름 × 한 · 영',
        '도입 유지. 기존 검사가 이름으로 찾음',
        '두 언어에서 이름이 계속 확인됨',
        '번역이 빠져 이름이 비는 경우',
        '—',
      ],
      [
        '닫기와 초점 복귀 × 키보드',
        '보류. 실측 전',
        'Escape로 닫히고 초점이 버튼으로 옴',
        '초점이 문서 처음으로 가거나 닫히지 않음',
        '소비 코드에서 닫힐 때 버튼으로 초점을 돌리는 처리. 담당자에게 재현 전달',
      ],
      [
        '선택지의 의미 × 화면 낭독기',
        '보류. 실제 보조기술 미실행',
        '선택된 항목과 그룹의 이름이 구별되어 전달됨',
        '어느 것이 선택됐는지 전달되지 않음',
        '네이티브 라디오 그룹으로 같은 선택을 제공',
      ],
      [
        '글자 크기 선택지 × 음성 입력',
        '보류. 계산된 이름 미확인',
        '보이는 글자로 대상을 지목할 수 있음',
        '보이는 글자와 이름이 달라 지목할 수 없음',
        '보이는 글자를 “작게 · 보통 · 크게”로 바꾸는 소비 코드 변경',
      ],
      [
        '포커스 표시 × 강제 색',
        '보류. 실측 전',
        '초점과 선택 상태가 구별됨',
        '표시가 사라짐',
        '전역 포커스 표시를 끄지 않는 소비 코드 변경',
      ],
    ],
    after:
      '임시 대안은 모두 소비 코드에서 할 수 있는 일로 적었습니다. 외부 패키지의 내부를 고치거나 우회하지 않습니다. 패키지 쪽에서 바뀌어야 하는 일은 담당자에게 최소 재현으로 전달합니다.',
    reproLabel: '담당자에게 전달할 최소 재현 (양식 예시)',
    reproAfter:
      '최소 재현에는 환경, 버전, 순서, 기대, 실제가 들어갑니다. 실제 칸은 실행한 사람이 채웁니다. 이 페이지는 그 칸을 채우지 않았습니다.',
  },
  en: {
    intro:
      'Left alone, the unknown cells of the evaluation are forgotten. For each cell, decide who confirms it and what to do depending on the result. Judge per combination, not for the whole package.',
    caption: 'Judgment and conditions per combination (example policy)',
    head: [
      'Combination',
      'Judgment now',
      'Condition to keep adopting',
      'Condition to hold or replace',
      'Interim alternative',
    ],
    rows: [
      [
        'Name of the open button × Korean, English',
        'Keep. An existing check finds it by name',
        'The name keeps being confirmed in both languages',
        'A translation goes missing and the name is empty',
        '—',
      ],
      [
        'Closing and focus return × keyboard',
        'Hold. Not measured yet',
        'Escape closes it and focus comes to the button',
        'Focus goes to the start of the document, or it does not close',
        'Handling in the consumer code that returns focus to the button on close. Hand the reproduction to the owner',
      ],
      [
        'Meaning of options × screen reader',
        'Hold. Real assistive technology not run',
        'The selected item and the group name are conveyed distinctly',
        'Which one is selected is not conveyed',
        'Offer the same choice with a native radio group',
      ],
      [
        'Font size options × voice input',
        'Hold. Computed name unknown',
        'The target can be addressed by its visible text',
        'Visible text and name differ so it cannot be addressed',
        'A consumer code change making the visible text “Small, Medium, Large”',
      ],
      [
        'Focus indication × forced colors',
        'Hold. Not measured yet',
        'Focus and selected state are distinguishable',
        'The indicator disappears',
        'A consumer code change that does not turn off the global focus indicator',
      ],
    ],
    after:
      'Every interim alternative is written as something the consumer code can do. Do not modify or bypass the internals of the external package. What must change on the package side goes to the owner as a minimal reproduction.',
    reproLabel: 'Minimal reproduction to hand to the owner (example form)',
    reproAfter:
      'A minimal reproduction contains environment, version, steps, expected, and actual. The actual line is filled in by whoever ran it. This page did not fill it in.',
  },
};

export const DecideSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.decide.id}>
      <DocH2 {...toc.decide} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <CodeBlock label={c.reproLabel} code={repro[locale]} />
      <p>{c.reproAfter}</p>
    </section>
  );
};
