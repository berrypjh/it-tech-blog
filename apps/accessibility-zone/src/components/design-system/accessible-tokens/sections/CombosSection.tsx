import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';
import { controlClass } from '@/components/widgets/shared/styles';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '토큰은 조합되어야 화면이 됩니다. 아래 예시는 이 페이지에 적용된 실제 설정을 그대로 따릅니다. 오른쪽 위 설정에서 테마, 글자 크기, 글꼴, 모션을 바꾸면 예시도 함께 바뀝니다. 값을 재서 보여 주는 도구는 아닙니다.',
    sampleTitle: '설정을 따르는 예시 (가상의 회차)',
    sampleText: '현재 상태: 음소거 해제',
    sampleWeak: '약한 글자: 저장 중입니다.',
    sampleError: '오류 글자: 저장하지 못했습니다.',
    button: 'S17 알림 음소거 (예시 버튼)',
    sampleNote:
      '예시 버튼은 초점과 크기를 보기 위한 것이며 눌러도 아무것도 바뀌지 않습니다. 조작할 수 있는 토글은 20.3에 있습니다.',
    caption: '실제 조합에서 확인할 것',
    head: ['조합', '확인할 것', '방법', '이 페이지의 결과'],
    rows: [
      [
        '포커스 표시 × 두 테마',
        '표시가 인접한 배경과 구별되는가',
        'Tab으로 예시 버튼에 가서 두 테마에서 봄',
        '(직접 적기)',
      ],
      [
        '포커스 × 상단 고정 영역',
        '초점 받은 요소가 완전히 가려지지 않는가',
        'Shift+Tab으로 거슬러 올라가며 봄',
        '(직접 적기)',
      ],
      [
        '약한 글자 × 배경',
        '대기 문구가 읽히는가. 투명도를 썼다면 겹친 결과 색으로 잼',
        '렌더된 색을 뽑아 대비 계산',
        '(직접 적기)',
      ],
      [
        '글자 크게 × 긴 영문 라벨',
        '줄바꿈되고 잘리지 않는가',
        '언어를 영어로, 글자를 크게 바꿈',
        '(직접 적기)',
      ],
      [
        '320 CSS 픽셀 × 버튼과 설명',
        '가로 스크롤 없이 읽히는가',
        '창을 줄이거나 400% 확대',
        '(직접 적기)',
      ],
      [
        '터치 × 이웃한 버튼',
        '크기와 간격이 충분한가',
        '렌더된 크기를 재고 실제 기기에서 누름',
        '(직접 적기)',
      ],
      ['모션 줄이기 × 전환', '전환이 사라지는가', '설정을 줄이기로 바꾸고 조작', '(직접 적기)'],
    ],
    after: [
      '마지막 칸은 비어 있습니다. 이 페이지는 측정값을 싣지 않습니다. 대비를 재는 방법은 ',
      '에서, 확대와 수동 점검의 기록 방법은 ',
      '에서 다뤘습니다. 확인하지 않은 조합은 통과가 아니라 미실행으로 적습니다.',
    ],
  },
  en: {
    intro:
      'Tokens become a screen only in combination. The sample below follows the real settings applied to this page. Change theme, font size, typeface, or motion in the settings at the top right and the sample changes with them. It is not a tool that measures and shows values.',
    sampleTitle: 'A sample that follows the settings (fictional session)',
    sampleText: 'Current state: not muted',
    sampleWeak: 'Subdued text: Saving.',
    sampleError: 'Error text: Could not save.',
    button: 'Mute S17 notifications (sample button)',
    sampleNote:
      'The sample button is for looking at focus and size; pressing it changes nothing. The operable toggle is in 20.3.',
    caption: 'What to confirm in real combinations',
    head: ['Combination', 'What to confirm', 'How', 'Result on this page'],
    rows: [
      [
        'Focus indicator × both themes',
        'Is the indicator distinguishable from the adjacent background',
        'Tab to the sample button and look in both themes',
        '(write it yourself)',
      ],
      [
        'Focus × the fixed top area',
        'Is the focused element not entirely hidden',
        'Go back up with Shift+Tab and look',
        '(write it yourself)',
      ],
      [
        'Subdued text × background',
        'Is the waiting text readable. If opacity is used, measure the composited color',
        'Pick the rendered colors and compute contrast',
        '(write it yourself)',
      ],
      [
        'Large text × long English label',
        'Does it wrap without clipping',
        'Switch to English and to large text',
        '(write it yourself)',
      ],
      [
        '320 CSS pixels × button and description',
        'Readable without horizontal scrolling',
        'Narrow the window or zoom to 400%',
        '(write it yourself)',
      ],
      [
        'Touch × neighboring buttons',
        'Are size and spacing sufficient',
        'Measure the rendered size and press on a real device',
        '(write it yourself)',
      ],
      [
        'Reduce motion × transitions',
        'Do transitions disappear',
        'Switch the setting to reduce and operate',
        '(write it yourself)',
      ],
    ],
    after: [
      'The last column is empty. This page carries no measured values. How to measure contrast was covered in ',
      ', and how to record zoom and manual checks in ',
      '. Write a combination you did not confirm as not run, not as passed.',
    ],
  },
};

export const CombosSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.combos.id}>
      <DocH2 {...toc.combos} />
      <p>{c.intro}</p>
      <div
        role="group"
        aria-labelledby="token-sample-title"
        className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md text-xsm"
      >
        <p id="token-sample-title" className="font-semiBold text-text-default">
          {c.sampleTitle}
        </p>
        <p className="text-text-default">{c.sampleText}</p>
        <p className="text-text-light">{c.sampleWeak}</p>
        <p className="text-text-error">{c.sampleError}</p>
        <div>
          <button type="button" className={`${controlClass} min-h-[2.75rem]`}>
            {c.button}
          </button>
        </div>
        <p className="text-xxsm text-text-light">{c.sampleNote}</p>
      </div>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        {c.after[0]}
        <PageLink locale={locale} id="contrast-conditions" />
        {c.after[1]}
        <PageLink locale={locale} id="manual-checks" />
        {c.after[2]}
      </p>
    </section>
  );
};
