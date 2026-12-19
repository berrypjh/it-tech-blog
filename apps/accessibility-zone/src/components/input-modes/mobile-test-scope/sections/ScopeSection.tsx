import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '순서 바꾸기 과업을 네 환경에 그대로 대입합니다. 화면에 보이는 모습이 비슷해도 그 뒤의 렌더러, 실제 입력, 운영체제와 보조기술이 다릅니다. 한 환경에서 확인한 결과는 그 줄의 “확인되는 것”까지만 말해 줍니다.',
    caption: '같은 과업을 네 환경에 대입한 비교 (교육 예시)',
    head: ['환경', '렌더러', '실제 입력', '운영체제 · 보조기술', '확인되는 것', '확인되지 않는 것'],
    rows: [
      [
        '좁힌 데스크톱 창',
        '데스크톱 브라우저의 엔진',
        '마우스, 키보드',
        '데스크톱 운영체제와 그 화면 낭독기',
        '좁은 폭의 배치, 리플로, DOM 순서, 키보드 경로',
        '터치, 가상 키보드, 모바일 화면 낭독기의 제스처',
      ],
      [
        '모바일 브라우저 (실제 기기)',
        '그 기기에 설치된 브라우저의 엔진',
        '터치, 가상 키보드, 연결했다면 외부 키보드',
        '모바일 운영체제와 그 화면 낭독기 · 음성 제어 · 스위치',
        '그 기기 · 브라우저 · 설정 조합에서의 조작',
        '다른 기기 · 브라우저 · 운영체제 판, 앱 내 웹뷰',
      ],
      [
        '앱 내 웹뷰',
        '앱이 내장한 웹 엔진',
        '터치. 앱이 먼저 처리하는 제스처가 있을 수 있음',
        '모바일 운영체제의 보조기술과 앱의 바깥 화면',
        '그 앱 안에서 열린 웹 콘텐츠',
        '독립 브라우저에서의 동작, 앱의 네이티브 화면',
      ],
      [
        '네이티브 화면',
        '플랫폼의 UI 도구. 웹 엔진이 아님',
        '터치와 플랫폼이 지원하는 입력',
        '플랫폼 접근성 API에 직접 연결된 보조기술',
        '그 화면 자체',
        '웹 콘텐츠 전부. 이 강의의 DOM 관찰 방법은 쓸 수 없음',
      ],
    ],
    after:
      '표의 마지막 두 열이 기록의 핵심입니다. “모바일 지원”이라는 한마디 대신 어느 줄을 어떤 입력으로 확인했는지 적으면, 읽는 사람이 남은 일을 알 수 있습니다.',
  },
  en: {
    intro:
      'Place the reordering task in four environments as is. Even when the screens look alike, the renderer, the real input, and the operating system and assistive technology behind them differ. A result checked in one environment speaks only as far as that row’s “what it confirms”.',
    caption: 'One task placed in four environments (teaching example)',
    head: [
      'Environment',
      'Renderer',
      'Real input',
      'OS · assistive technology',
      'What it confirms',
      'What it does not confirm',
    ],
    rows: [
      [
        'Narrowed desktop window',
        'The desktop browser’s engine',
        'Mouse, keyboard',
        'The desktop OS and its screen reader',
        'Narrow layout, reflow, DOM order, the keyboard path',
        'Touch, the virtual keyboard, mobile screen reader gestures',
      ],
      [
        'Mobile browser (real device)',
        'The engine of the browser installed on that device',
        'Touch, the virtual keyboard, an external keyboard if connected',
        'The mobile OS and its screen reader, voice control, and switch access',
        'Operation in that device, browser, and settings combination',
        'Other devices, browsers, and OS versions; in-app web views',
      ],
      [
        'In-app web view',
        'The web engine the app embeds',
        'Touch; the app may handle some gestures first',
        'The mobile OS assistive technology and the app’s surrounding screens',
        'Web content opened inside that app',
        'Behavior in a standalone browser; the app’s native screens',
      ],
      [
        'Native screen',
        'The platform UI toolkit; not a web engine',
        'Touch and the input the platform supports',
        'Assistive technology connected directly to the platform accessibility API',
        'That screen itself',
        'All web content; this course’s DOM observation methods do not apply',
      ],
    ],
    after:
      'The last two columns are the heart of a record. Instead of the single phrase “mobile support”, write which row you checked with which input, and readers will know what remains.',
  },
};

export const ScopeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.scope.id}>
      <DocH2 {...toc.scope} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
