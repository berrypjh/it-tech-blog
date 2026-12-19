/** 17.1 예제의 자율 사용자 정의 요소 이름. 다른 페이지 · 라이브러리와 겹치지 않게 존 접두어를 붙인다. */
export const NOTICE_TAG = 'a11y-lab-s17-notice';

/** 안쪽 체크박스가 바뀌면 host에서 내보내는 이벤트. detail은 체크 여부다. */
export const NOTICE_CHANGE = 'a11y-lab-s17-notice-change';

const STYLE = `
:host { display: block; }
.row { display: flex; align-items: center; gap: 0.5rem; min-height: 2.75rem; }
input { flex: none; width: 1.25rem; height: 1.25rem; margin: 0; }
p { margin: 0.25rem 0 0; }
`;

/**
 * 요소를 한 번만 등록한다. 브라우저에서만 부른다.
 * 이름 · 설명 · 입력을 shadow 트리 안에서 완결하고, host에는 role이나 tabindex를 두지 않는다.
 * 포커스 스타일은 쓰지 않아 브라우저 기본 링이 그대로 남는다.
 */
export const defineNoticeElement = () => {
  if (customElements.get(NOTICE_TAG)) return;

  class NoticeElement extends HTMLElement {
    static observedAttributes = ['data-label', 'data-hint'];

    private input = document.createElement('input');
    private label = document.createElement('label');
    private hint = document.createElement('p');

    connectedCallback() {
      // 다시 연결될 때(React StrictMode 등) 이미 있는 root를 또 붙이지 않는다.
      if (this.shadowRoot) return;
      const style = document.createElement('style');
      style.textContent = STYLE;
      this.input.type = 'checkbox';
      this.input.id = 'notice';
      this.input.setAttribute('aria-describedby', 'hint');
      this.label.htmlFor = 'notice';
      this.hint.id = 'hint';
      const row = document.createElement('div');
      row.className = 'row';
      row.append(this.input, this.label);
      const slotted = document.createElement('p');
      slotted.append(document.createElement('slot'));
      this.input.addEventListener('change', () =>
        this.dispatchEvent(
          new CustomEvent(NOTICE_CHANGE, { bubbles: true, detail: this.input.checked }),
        ),
      );
      this.attachShadow({ mode: 'open' }).append(style, row, this.hint, slotted);
      this.write();
    }

    attributeChangedCallback() {
      this.write();
    }

    private write() {
      this.label.textContent = this.dataset.label ?? '';
      this.hint.textContent = this.dataset.hint ?? '';
    }
  }

  customElements.define(NOTICE_TAG, NoticeElement);
};
