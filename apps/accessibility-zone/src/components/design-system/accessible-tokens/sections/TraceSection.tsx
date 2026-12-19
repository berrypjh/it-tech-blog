import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const focusCode = `/* 이 존의 global.css */
:focus-visible {
  outline: 2px solid var(--ds-border-primary-color);
  outline-offset: 2px;
  border-radius: 2px;
}

html[data-font-size='sm'] { font-size: 14px; }
html[data-font-size='lg'] { font-size: 18px; }

html[data-motion='reduce'] * {
  animation-duration: 0.01ms !important;
  transition-duration: 0.01ms !important;
}`;

const content = {
  ko: {
    intro:
      '과업은 음소거 버튼이 두 테마와 모든 설정에서 읽히고 눌리게 하는 것입니다. 색 값을 버튼마다 적으면 테마가 바뀔 때 어긋납니다. 그래서 값이 아니라 목적에 이름을 붙인 토큰을 씁니다.',
    predict: '먼저 예상해 보세요. 포커스 색 토큰 하나가 두 테마에서 같은 값을 가질까요?',
    answer:
      '다릅니다. 설치된 패키지의 토큰 조회로 확인하면 --ds-border-primary-color는 frost(라이트)에서 #0E7490, midnight(다크)에서 #22D3EE입니다. 같은 이름이 테마마다 다른 값을 가리키므로, 대비도 테마마다 따로 확인해야 합니다.',
    codeLabel: '전역 규칙 (이 존의 실제 코드에서 발췌)',
    caption: '토큰 추적표: 음소거 버튼 기준',
    head: [
      '분류',
      '의미 목적',
      '실제 토큰 · 전역 규칙',
      '소비 컴포넌트',
      '상태 · 테마',
      '검사 방법',
    ],
    rows: [
      [
        '색',
        '본문 글자, 약한 글자, 오류 글자, 경계',
        '--ds-* 토큰 (text-text-default, text-text-light, text-text-error, border-stroke-* 클래스)',
        '버튼의 글자와 테두리, 상태 문구, 오류 설명',
        'frost · midnight 각각. 대기 중의 약한 글자',
        '실제 배경 위에서 대비 측정. 강제 색 모드에서 눈으로 확인',
      ],
      [
        '타이포그래피',
        '사용자가 고른 글자 크기와 글꼴',
        'html[data-font-size], html[data-font]와 rem 단위',
        '버튼 라벨, 설명',
        '작게 · 보통 · 크게, 여섯 글꼴',
        '설정을 바꾸고 줄바꿈 · 잘림 확인. 브라우저 확대 200%',
      ],
      [
        '포커스',
        '키보드 초점의 위치',
        '전역 :focus-visible 하나. 색은 --ds-border-primary-color',
        '모든 조작 요소',
        '두 테마. 인접한 배경이 다른 곳',
        'Tab으로 이동해 표시가 보이고 가려지지 않는지 눈으로 확인',
      ],
      [
        '모션',
        '움직임을 줄이고 싶은 사용자',
        'html[data-motion="reduce"] 전역 규칙',
        '전환과 애니메이션이 있는 요소',
        '기본 · 줄이기',
        '설정을 바꾸고 전환이 사라지는지 확인',
      ],
      [
        '목표 크기',
        '손가락이나 떨리는 포인터로 누르기',
        '토큰 없음. 예제 버튼은 min-height 2.75rem을 직접 적음',
        '음소거 버튼, 재시도 버튼',
        '글자 크기 설정에 따라 함께 변함',
        '렌더된 크기와 이웃 대상과의 간격 측정. 실제 터치',
      ],
    ],
    after:
      '목표 크기 행은 이 존에 토큰이 없다는 사실을 그대로 적었습니다. 없는 토큰을 있는 것처럼 쓰지 않습니다. 토큰이 필요하다고 판단하면 공용 패키지 쪽에 요청할 일로 남깁니다.',
  },
  en: {
    intro:
      'The task is for the mute button to be readable and pressable in both themes and under every setting. Writing color values per button drifts when the theme changes. So use tokens named for purpose, not value.',
    predict: 'Predict first. Does one focus color token have the same value in both themes?',
    answer:
      'It differs. Looking it up with the installed package’s token query, --ds-border-primary-color is #0E7490 in frost (light) and #22D3EE in midnight (dark). The same name points at a different value per theme, so contrast must be confirmed per theme too.',
    codeLabel: 'Global rules (excerpt from this zone’s real code)',
    caption: 'Token trace table: for the mute button',
    head: [
      'Category',
      'Semantic purpose',
      'Real token or global rule',
      'Consuming component',
      'State, theme',
      'Check',
    ],
    rows: [
      [
        'Color',
        'Body text, subdued text, error text, borders',
        '--ds-* tokens (the text-text-default, text-text-light, text-text-error, border-stroke-* classes)',
        'Button text and border, state text, error description',
        'frost and midnight each. Subdued text while waiting',
        'Measure contrast on the real background. Look in forced-colors mode',
      ],
      [
        'Typography',
        'The font size and typeface the user chose',
        'html[data-font-size], html[data-font], and rem units',
        'Button label, description',
        'Small, medium, large; six typefaces',
        'Change the settings and check wrapping and clipping. Browser zoom 200%',
      ],
      [
        'Focus',
        'Where keyboard focus is',
        'One global :focus-visible. The color is --ds-border-primary-color',
        'Every operable element',
        'Both themes. Places with a different adjacent background',
        'Move by Tab and look whether the indicator is visible and not covered',
      ],
      [
        'Motion',
        'Users who want less movement',
        'The global html[data-motion="reduce"] rule',
        'Elements with transitions and animations',
        'Default, reduce',
        'Change the setting and confirm transitions disappear',
      ],
      [
        'Target size',
        'Pressing with a finger or an unsteady pointer',
        'No token. The example buttons write min-height 2.75rem directly',
        'Mute button, retry button',
        'Changes with the font size setting',
        'Measure the rendered size and the spacing to neighboring targets. Real touch',
      ],
    ],
    after:
      'The target size row states as it is that this zone has no token. Do not write as if a missing token existed. If a token is judged necessary, leave it as a request to the shared package.',
  },
};

export const TraceSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.trace.id}>
      <DocH2 {...toc.trace} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <CodeBlock label={c.codeLabel} code={focusCode} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
