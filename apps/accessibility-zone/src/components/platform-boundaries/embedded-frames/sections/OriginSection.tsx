import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '프레임을 진단할 때 두 질문을 섞지 않습니다. 하나는 “누가 안쪽 내용을 쓰고 고칠 수 있는가”(저작 통제)이고, 다른 하나는 “부모의 스크립트가 안쪽을 읽을 수 있는가”(출처)입니다. 둘은 따로 움직입니다.',
    caption: '저작 통제와 출처는 다른 축',
    head: ['경우', '안쪽을 누가 쓰나', '부모 스크립트가 안쪽 DOM을 읽나', '예'],
    rows: [
      ['같은 출처의 문서', '우리', '읽을 수 있음', '같은 사이트의 다른 페이지를 넣은 프레임'],
      [
        'sandbox로 불투명 출처가 된 문서',
        '우리',
        '읽을 수 없음',
        '이 글의 실습. srcdoc으로 쓴 문서에 sandbox=""를 붙임',
      ],
      [
        '다른 출처의 문서',
        '공급자',
        '읽을 수 없음',
        '지도 · 결제 · 동영상 위젯. 이 글은 실제로 싣지 않음',
      ],
    ],
    sandbox:
      'HTML 표준에서 sandbox 속성이 있으면 안쪽 내용은 고유한 불투명 출처에서 온 것으로 취급되고, 폼과 스크립트가 꺼집니다. 그래서 실습의 프레임에서는 스크립트 없이 동작하는 네이티브 details만 썼고, 부모는 contentDocument로 null을 받습니다. sandbox가 없는 srcdoc 문서라면 사정이 다를 수 있으므로, 어느 쪽인지 가정하지 말고 관찰 값으로 확인합니다.',
    evidenceCaption: '관찰마다 붙이는 근거',
    evidenceHead: ['알고 싶은 것', '근거가 되는 것', '근거가 되지 못하는 것'],
    evidence: [
      [
        '초점이 프레임 안에 있는가',
        '부모 문서의 activeElement가 iframe 요소임',
        '안쪽의 어느 요소인지는 알려 주지 않음',
      ],
      [
        '안쪽의 어느 요소에 초점이 있는가',
        '직접 Tab을 눌러 본 화면, 브라우저 도구에서 프레임을 골라 본 값',
        '부모 스크립트가 읽은 값(읽을 수 없는 경우)',
      ],
      [
        '프레임을 쓸 수 있는가',
        '과업을 끝까지 해 본 결과',
        'load 이벤트. 문서를 읽어 들였다는 신호일 뿐',
      ],
      [
        '다른 출처에서도 같은가',
        '실제 그 위젯에서 다시 해 본 기록',
        '이 글의 프레임. 우리가 쓴 문서라서 교차 출처 검증이 아님',
      ],
    ],
    calloutTitle: '검사 도구의 권한은 페이지 스크립트의 권한이 아닙니다',
    callout:
      '자동화 도구나 브라우저 개발자 도구는 프레임 안을 찾아 조작할 수 있습니다. 그렇다고 페이지의 스크립트가 같은 일을 할 수 있다는 뜻은 아닙니다. “도구로는 보였다”와 “우리 코드가 고칠 수 있다”를 따로 적습니다.',
  },
  en: {
    intro:
      'When diagnosing a frame, do not mix two questions. One is “who writes and can fix the inner content” (authoring control); the other is “can the parent’s script read the inside” (origin). They move independently.',
    caption: 'Authoring control and origin are different axes',
    head: ['Case', 'Who writes the inside', 'Can the parent script read the inner DOM', 'Example'],
    rows: [
      ['A same-origin document', 'We do', 'Yes', 'A frame holding another page of the same site'],
      [
        'A document made opaque-origin by sandbox',
        'We do',
        'No',
        'This page’s exercise: a document written in srcdoc with sandbox=""',
      ],
      [
        'A document from another origin',
        'The supplier',
        'No',
        'Map, payment, and video widgets. This page does not actually embed one',
      ],
    ],
    sandbox:
      'In the HTML Standard, when the sandbox attribute is set, the content is treated as being from a unique opaque origin, and forms and scripts are disabled. So the exercise’s frame uses only native details, which works without script, and the parent gets null from contentDocument. A srcdoc document without sandbox may behave differently, so do not assume which case you have; confirm it with the observed values.',
    evidenceCaption: 'The basis to attach to each observation',
    evidenceHead: ['What you want to know', 'What counts as a basis', 'What does not'],
    evidence: [
      [
        'Is focus inside the frame',
        'The parent’s activeElement is the iframe element',
        'It does not tell which inner element',
      ],
      [
        'Which inner element has focus',
        'The screen as you press Tab yourself; values seen after selecting the frame in browser tools',
        'A value read by the parent script, when it cannot read',
      ],
      [
        'Can the frame be used',
        'The result of doing the task to the end',
        'The load event. It only signals that a document was loaded',
      ],
      [
        'Is it the same across origins',
        'A record of doing it again in the real widget',
        'This page’s frame. We wrote its document, so it is not a cross-origin check',
      ],
    ],
    calloutTitle: 'A test tool’s permission is not the page script’s permission',
    callout:
      'Automation tools and browser developer tools can find and operate inside a frame. That does not mean the page’s script can do the same. Record “it was visible with a tool” apart from “our code can fix it”.',
  },
};

export const OriginSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.origin.id}>
      <DocH2 {...toc.origin} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.sandbox}</p>
      <DocTable caption={c.evidenceCaption} head={c.evidenceHead} rows={c.evidence} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
