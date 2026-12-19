import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = `// packages/ui/src/shell/SettingsPopover.tsx 에서 발췌
<Popover open={open} onOpenChange={setOpen}>
  <div className="relative">
    <PopoverTrigger>
      <button aria-label={t.label} className="w-9 h-9 …">
        <SettingsIcon />
      </button>
    </PopoverTrigger>

    <PopoverPanel aria-label={t.panel} className="absolute right-0 top-11 z-50 …">
      <p>{t.theme}</p>
      <SegmentControl aria-label={t.theme} value={resolvedTheme}
        onChange={setTheme} options={themeOptions} />
      …
      <select aria-label={t.font} …>…</select>
      <button onClick={resetAll} disabled={isDefault}>{t.reset}</button>
    </PopoverPanel>
  </div>
</Popover>`;

const content = {
  ko: {
    intro:
      '감사 대상은 이 블로그의 설정 팝오버입니다. @berrypjh/react-ui 1.2.0의 Popover, PopoverTrigger, PopoverPanel, SegmentControl 네 가지를 쓰고, 글꼴 선택과 초기화는 네이티브 select와 button입니다.',
    codeLabel: '소비 코드 (실제 파일에서 발췌)',
    kinds:
      '근거는 종류가 다릅니다. 소비 코드에서 읽은 것, 설치된 패키지의 API 조회가 알려 준 것, 이 저장소의 기존 검사가 실제로 단언하는 것, 그리고 아무도 확인하지 않은 것입니다. 아래 표는 그 넷을 섞지 않습니다.',
    caption: '설정 팝오버 평가표 (2026-12-20, @berrypjh/react-ui 1.2.0 기준)',
    head: ['과업 · 조건', '소비 코드에서 읽은 것', 'API 조회 · 기존 검사가 알려 준 것', '미확인'],
    rows: [
      [
        '열기 버튼의 이름',
        '아이콘만 있는 button에 aria-label로 “설정” · “Settings”를 넘김',
        '기존 검사가 그 이름의 버튼으로 찾아 누름',
        '—',
      ],
      [
        '열림 · 닫힘 상태의 전달',
        '소비 코드는 aria-expanded를 직접 적지 않음',
        'Popover에 semantics prop(dialog · disclosure)이 있음. 소비 코드는 넘기지 않음',
        '기본값이 무엇이고 버튼에 어떤 속성이 붙는지',
      ],
      [
        '패널 도달',
        '패널이 버튼 바로 다음 DOM 위치에 있고 aria-label이 있음',
        'PopoverPanel에 asDialog prop이 있음. 소비 코드는 넘기지 않음',
        '열릴 때 초점이 어디로 가는지, 패널의 역할',
      ],
      [
        'Escape · 바깥 누름으로 닫기와 복귀',
        '소비 코드에 키 처리 없음. open 상태만 넘김',
        '기존 검사에 Escape나 초점 복귀 단언 없음',
        '닫히는지, 닫힌 뒤 초점이 버튼으로 오는지',
      ],
      [
        'Portal과 테마',
        '패널을 relative 부모 안에서 absolute로 배치',
        'API 조회에 Portal 관련 prop 없음',
        '렌더 위치가 실제로 부모 안인지. 두 테마에서의 모양',
      ],
      [
        '테마 · 언어 · 모션 고르기의 의미',
        'SegmentControl에 aria-label과 options를 넘김',
        '기존 스토리가 선택지를 button으로 찾고 aria-pressed를 단언',
        '그룹의 역할과 이름. 화살표 키 동작 여부',
      ],
      [
        '글자 크기 선택지의 이름',
        '보이는 글자는 “A”, ariaLabel로 “작게 · 보통 · 크게”를 넘김',
        '—',
        '계산된 이름. 보이는 글자가 이름에 포함되는지',
      ],
      [
        '번역',
        '모든 이름을 소비자가 ko · en으로 넘김. 언어 선택지 “한국어” · “English”는 고정',
        '기존 검사가 영어 전환 뒤 “Settings” 버튼을 확인',
        '선택지 글자의 언어 표시',
      ],
      [
        '목표 크기 · 모바일',
        '열기 버튼은 w-9 h-9. 선택지 크기는 컴포넌트가 정함',
        '—',
        '렌더된 크기와 간격, 실제 터치',
      ],
      [
        '강제 색 · 고대비',
        '초기화 버튼과 select는 전역 포커스 표시를 끄고 ring 클래스를 씀',
        '—',
        '강제 색에서 선택된 선택지와 포커스가 구별되는지',
      ],
      ['실제 보조기술', '—', '—', '어떤 조합도 실행한 기록 없음'],
      ['업그레이드', '설치 버전 1.2.0', '—', '다음 버전에서 위 항목이 바뀌는지'],
    ],
    after: [
      '미확인 칸이 많다는 것은 결함이 많다는 뜻이 아닙니다. 아직 모른다는 뜻입니다. 초점 복귀는 ',
      ', Portal과 계층은 ',
      ', 실제 보조기술 조합은 ',
      '의 방법으로 확인합니다.',
    ],
    calloutTitle: '표에서 읽을 수 있는 소비자의 몫',
    callout:
      '글자 크기 선택지는 보이는 글자가 “A”이고 이름은 따로 넘깁니다. 이 조합에서 보이는 글자가 이름에 포함되는지는 라이브러리가 아니라 소비 코드가 정합니다. 초기화 버튼과 select가 전역 포커스 표시 대신 다른 표시를 쓰는 것도 소비 코드의 선택입니다. 이 페이지는 그 코드를 고치지 않고, 확인할 항목으로 적어 둡니다.',
  },
  en: {
    intro:
      'The audit target is the settings popover of this blog. It uses four things from @berrypjh/react-ui 1.2.0, Popover, PopoverTrigger, PopoverPanel, and SegmentControl, and the typeface choice and reset are a native select and button.',
    codeLabel: 'Consumer code (excerpt from the real file)',
    kinds:
      'Evidence comes in different kinds: what was read in the consumer code, what the installed package’s API query told us, what this repository’s existing checks really assert, and what nobody confirmed. The table below does not mix the four.',
    caption: 'Settings popover evaluation (20 December 2026, @berrypjh/react-ui 1.2.0)',
    head: [
      'Task, condition',
      'Read in the consumer code',
      'From the API query and existing checks',
      'Unknown',
    ],
    rows: [
      [
        'Name of the open button',
        'An icon-only button is given “설정” or “Settings” through aria-label',
        'An existing check finds and presses a button by that name',
        '—',
      ],
      [
        'Conveying open and closed',
        'The consumer code does not write aria-expanded itself',
        'Popover has a semantics prop (dialog, disclosure). The consumer code does not pass it',
        'What the default is and which attribute lands on the button',
      ],
      [
        'Reaching the panel',
        'The panel is at the DOM position right after the button and has aria-label',
        'PopoverPanel has an asDialog prop. The consumer code does not pass it',
        'Where focus goes on open; the role of the panel',
      ],
      [
        'Closing by Escape or outside press, and return',
        'No key handling in the consumer code. It only passes the open state',
        'No Escape or focus-return assertion in existing checks',
        'Whether it closes, and whether focus comes back to the button',
      ],
      [
        'Portal and theme',
        'The panel is placed absolute inside a relative parent',
        'No portal-related prop in the API query',
        'Whether it really renders inside the parent. Appearance in both themes',
      ],
      [
        'Meaning of choosing theme, language, motion',
        'aria-label and options are passed to SegmentControl',
        'An existing story finds options as buttons and asserts aria-pressed',
        'Role and name of the group. Whether arrow keys do anything',
      ],
      [
        'Names of the font size options',
        'The visible text is “A”, and “Small, Medium, Large” are passed through ariaLabel',
        '—',
        'The computed name. Whether the visible text is contained in it',
      ],
      [
        'Translation',
        'The consumer passes every name in ko and en. The language options “한국어” and “English” are fixed',
        'An existing check confirms the “Settings” button after switching to English',
        'Language marking of the option text',
      ],
      [
        'Target size, mobile',
        'The open button is w-9 h-9. Option size is set by the component',
        '—',
        'Rendered size and spacing; real touch',
      ],
      [
        'Forced colors, high contrast',
        'The reset button and select turn off the global focus indicator and use ring classes',
        '—',
        'Whether the selected option and focus are distinguishable in forced colors',
      ],
      ['Real assistive technology', '—', '—', 'No record of any combination being run'],
      [
        'Upgrade',
        'Installed version 1.2.0',
        '—',
        'Whether the items above change in the next version',
      ],
    ],
    after: [
      'Many cells in the unknown column do not mean many defects. They mean not known yet. Confirm focus return by the method of ',
      ', portals and layering by ',
      ', and real assistive technology combinations by ',
      '.',
    ],
    calloutTitle: 'The consumer’s share that can be read from the table',
    callout:
      'The font size options show “A” and pass the name separately. Whether the visible text is contained in the name in this combination is decided by the consumer code, not the library. The reset button and select using a different indicator instead of the global focus indicator is also a choice of the consumer code. This page does not change that code; it writes them down as items to confirm.',
  },
};

export const AuditSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.audit.id}>
      <DocH2 {...toc.audit} />
      <p>{c.intro}</p>
      <CodeBlock label={c.codeLabel} code={code} />
      <p>{c.kinds}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        {c.after[0]}
        <PageLink locale={locale} id="modal-dialog" />
        {c.after[1]}
        <PageLink locale={locale} id="portal-overlays" />
        {c.after[2]}
        <PageLink locale={locale} id="support-matrix" />
        {c.after[3]}
      </p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
