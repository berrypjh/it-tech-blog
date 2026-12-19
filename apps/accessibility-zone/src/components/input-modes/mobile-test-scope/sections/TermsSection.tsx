import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    task: '이 장은 과업 하나를 끝까지 들고 갑니다. 가상의 행사 순서 [A, B, C]에서 B를 C 아래로 옮겨 [A, C, B]로 만드는 일입니다. 먼저 예측해 보세요. 데스크톱 브라우저의 창을 360px로 줄여 마우스로 이 과업을 마쳤다면, “모바일에서 된다”고 말할 수 있을까요?',
    answer:
      '말할 수 없습니다. “반응형”은 화면 폭 같은 조건에 따라 배치를 바꾸는 설계 특성이고, “모바일”은 콘텐츠가 놓이는 기기와 그 입력 방식입니다. 둘은 서로를 배제하지 않습니다. 반응형으로 만든 페이지는 넓은 데스크톱에서도 휴대전화에서도 열리고, 창을 좁히는 것은 그중 배치 조건 하나만 바꿉니다.',
    caption: '네 가지 말이 가리키는 것',
    head: ['말', '가리키는 것', '달라지는 것'],
    rows: [
      [
        '반응형 웹',
        '조건에 따라 배치를 바꾸는 설계 특성',
        '같은 기기 안에서 폭 · 방향에 따른 배치',
      ],
      [
        '모바일 웹',
        '모바일 기기의 브라우저에서 여는 웹 콘텐츠',
        '입력 방식, 가상 키보드, 운영체제의 보조기술',
      ],
      [
        '앱 내 웹뷰',
        '네이티브 앱이 내장한 웹 엔진으로 보여 주는 웹 콘텐츠',
        '앱이 더한 바깥 화면과 그 앱이 처리하는 제스처',
      ],
      [
        '네이티브 화면',
        '플랫폼의 UI 도구로 만든 화면',
        'DOM이 없고 플랫폼 접근성 API에 직접 연결됨',
      ],
    ],
    calloutTitle: '창을 줄여 네이티브 지원을 점수 매기지 않습니다',
    callout:
      '브라우저의 기기 모드는 화면 크기와 일부 입력 이벤트를 흉내 내지만 렌더러는 여전히 데스크톱 브라우저입니다. 그 결과로 모바일 브라우저, 웹뷰, 네이티브 화면의 지원 여부를 적지 않습니다.',
  },
  en: {
    task: 'This chapter carries one task to the end: in a fictional event order [A, B, C], move B below C to get [A, C, B]. Predict first. If you finished this task with a mouse in a desktop browser window narrowed to 360px, can you say “it works on mobile”?',
    answer:
      'You cannot. “Responsive” is a design trait that changes layout by conditions such as width, and “mobile” is the device the content sits on and its input methods. Neither excludes the other. A responsive page opens on a wide desktop and on a phone, and narrowing a window changes only one of those layout conditions.',
    caption: 'What the four terms point to',
    head: ['Term', 'What it points to', 'What changes'],
    rows: [
      [
        'Responsive web',
        'A design trait that changes layout by conditions',
        'Layout by width and orientation on the same device',
      ],
      [
        'Mobile web',
        'Web content opened in a browser on a mobile device',
        'Input methods, the virtual keyboard, the OS assistive technology',
      ],
      [
        'In-app web view',
        'Web content shown by a web engine embedded in a native app',
        'The surrounding screens the app adds and the gestures that app handles',
      ],
      [
        'Native screen',
        'A screen built with the platform UI toolkit',
        'No DOM; connected directly to the platform accessibility API',
      ],
    ],
    calloutTitle: 'Do not score native support by narrowing a window',
    callout:
      'A browser’s device mode imitates the screen size and some input events, but the renderer is still the desktop browser. Do not write down support for mobile browsers, web views, or native screens from that result.',
  },
};

export const TermsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.terms.id}>
      <DocH2 {...toc.terms} />
      <p>{c.task}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
