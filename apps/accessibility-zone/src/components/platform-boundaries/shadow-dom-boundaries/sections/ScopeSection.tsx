import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const good = {
  ko: `<!-- 바깥 문서 -->
<a11y-lab-s17-notice data-label="S17 알림 받기" data-hint="행사 전날 …">
  <span>바깥 문서에서 온 안내 글자</span>   <!-- 슬롯으로 보이는 글자 -->
</a11y-lab-s17-notice>

<!-- 요소가 만든 shadow 트리: 이름 · 설명 · 입력이 이 안에서 끝난다 -->
#shadow-root (open)
  <input type="checkbox" id="notice" aria-describedby="hint">
  <label for="notice">S17 알림 받기</label>
  <p id="hint">행사 전날 …</p>
  <p><slot></slot></p>`,
  en: `<!-- outer document -->
<a11y-lab-s17-notice data-label="Get S17 reminders" data-hint="Sent once …">
  <span>Note text from the outer document</span>   <!-- text shown through the slot -->
</a11y-lab-s17-notice>

<!-- the shadow tree the element builds: name, description, and input end here -->
#shadow-root (open)
  <input type="checkbox" id="notice" aria-describedby="hint">
  <label for="notice">Get S17 reminders</label>
  <p id="hint">Sent once …</p>
  <p><slot></slot></p>`,
};

const bad = {
  ko: `<!-- 바깥 문서 -->
<label for="notice">S17 알림 받기</label>
<p id="s17-outer-hint">행사 전날 …</p>
<a11y-lab-s17-notice></a11y-lab-s17-notice>

#shadow-root (open)
  <!-- 바깥의 for와 안의 id, 안의 aria-describedby와 바깥의 id는 서로 다른 트리에 있다 -->
  <input type="checkbox" id="notice" aria-describedby="s17-outer-hint">`,
  en: `<!-- outer document -->
<label for="notice">Get S17 reminders</label>
<p id="s17-outer-hint">Sent once …</p>
<a11y-lab-s17-notice></a11y-lab-s17-notice>

#shadow-root (open)
  <!-- the outer for and the inner id, the inner aria-describedby and the outer id sit in different trees -->
  <input type="checkbox" id="notice" aria-describedby="s17-outer-hint">`,
};

const content = {
  ko: {
    intro: (
      <>
        과업은 가상의 행사 S17의 일정 알림을 켜는 것입니다.{' '}
        <PageLink locale="ko" id="portal-overlays" />의 Portal에서는 창이 다른 자리로 옮겨져도 같은
        문서였기 때문에 aria-labelledby가 닿았습니다. Shadow DOM에서는 host 요소에 shadow root라는
        별도의 노드 트리가 붙고, 그 트리는 host를 통해서만 문서와 이어집니다.
      </>
    ),
    predict:
      '먼저 예상해 보세요. 바깥 문서의 label이 for로 shadow 트리 안 입력의 id를 가리키면, 그 글자가 입력의 이름이 될까요?',
    goodLabel: '트리 안에서 완결한 구성 (이 글의 실습)',
    answer:
      '되지 않습니다. for나 aria-describedby처럼 id 문자열을 적는 속성은 같은 트리 안의 요소만 가리킵니다. 그래서 이 글의 요소는 label과 설명을 입력과 같은 shadow 트리 안에 둡니다. 예제의 id는 notice와 hint처럼 짧아도 됩니다. 바깥 문서의 id와 서로 다른 트리에 있기 때문입니다.',
    badLabel: '경계를 넘으려 한 구성 (정적 예시, 실행하지 않음)',
    badNote:
      '이 구성에서 입력에는 연결된 label도 설명도 없습니다. 눈에는 글자가 입력 옆에 보이므로 화면만 봐서는 알기 어렵습니다.',
    hostTitle: 'host에 역할이나 탭 정지를 겹쳐 두지 않습니다',
    host: '안쪽에 네이티브 체크박스가 있으면 그 입력이 역할 · 상태 · 탭 정지를 가집니다. host에 role="checkbox"나 tabindex="0"을 더하면 같은 컨트롤이 두 번 나타나고 Tab도 두 번 멈춥니다. HTML 표준도 이름만 버튼인 사용자 정의 요소는 버튼이 되지 않는다고 설명하며, tabindex · 역할 · 키 처리를 모두 직접 더해야 한다는 점을 단점으로 적습니다.',
    openTitle: 'open은 지원 보장이 아닙니다',
    open: 'mode가 open이면 element.shadowRoot로 안쪽 트리를 읽을 수 있고, closed면 null이 돌아옵니다. 스크립트와 도구로 들여다볼 수 있다는 뜻이지, 보조기술이 안쪽을 잘 전달한다는 보장이 아닙니다. 그것은 실제 조합에서 따로 확인합니다.',
  },
  en: {
    intro: (
      <>
        The task is to turn on schedule reminders for the fictional event S17. With the portal in{' '}
        <PageLink locale="en" id="portal-overlays" />, the window moved elsewhere but stayed in the
        same document, so aria-labelledby still reached it. With Shadow DOM, a separate node tree
        called a shadow root is attached to a host element, and that tree connects to the document
        only through its host.
      </>
    ),
    predict:
      'Predict first. If a label in the outer document points with for at the id of an input inside the shadow tree, does that text become the input’s name?',
    goodLabel: 'A structure complete inside the tree (this page’s exercise)',
    answer:
      'It does not. Attributes that take an id string, such as for and aria-describedby, point only at elements in the same tree. So the element on this page keeps the label and the description in the same shadow tree as the input. The ids can be as short as notice and hint, because they sit in a different tree from the outer document’s ids.',
    badLabel: 'A structure that tries to cross the boundary (static example, not run)',
    badNote:
      'In this structure the input has neither a connected label nor a description. The text still appears next to the input, so looking at the screen does not reveal it.',
    hostTitle: 'Do not stack a role or a tab stop on the host',
    host: 'When a native checkbox sits inside, that input carries the role, the state, and the tab stop. Adding role="checkbox" or tabindex="0" to the host makes the same control appear twice and stops Tab twice. The HTML Standard also explains that a custom element that is a button in name only does not become a button, and lists as a drawback that tabindex, role, and key handling all have to be added by hand.',
    openTitle: 'open is not a guarantee of support',
    open: 'With mode open, element.shadowRoot gives you the inner tree; with closed it returns null. That means scripts and tools can look inside, not that assistive technology conveys the inside well. Check that separately in real combinations.',
  },
};

export const ScopeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.scope.id}>
      <DocH2 {...toc.scope} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <CodeBlock code={good[locale]} label={c.goodLabel} tone="good" />
      <p>{c.answer}</p>
      <CodeBlock code={bad[locale]} label={c.badLabel} tone="bad" />
      <p>{c.badNote}</p>
      <Callout variant="pitfall" title={c.hostTitle}>
        {c.host}
      </Callout>
      <Callout variant="note" title={c.openTitle}>
        {c.open}
      </Callout>
    </section>
  );
};
