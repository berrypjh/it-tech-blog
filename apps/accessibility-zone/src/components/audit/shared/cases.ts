/**
 * 가상 사례 EVT-17의 세 자료. A와 B는 20.5의 변경 제안이 적용됐다고 가정한 가상 버전의 고정 코드이고,
 * 화면에서 실행하지 않고 글자로만 보인다. C는 20.3의 기준 구현을 줄여 적은 것이다.
 */
export const caseCode = {
  a: `<!-- A: 아이콘만 있고 이름이 없다 (가상 버전, 고정 코드) -->
<ul>
  <li>
    <button type="button" aria-pressed="false">
      <svg aria-hidden="true" viewBox="0 0 24 24">…</svg>
    </button>
  </li>
  <li>
    <button type="button" aria-pressed="false">
      <svg aria-hidden="true" viewBox="0 0 24 24">…</svg>
    </button>
  </li>
</ul>`,
  b: `<!-- B: 두 버튼의 이름이 같다. 회차는 행의 글에만 있다 (가상 버전, 고정 코드) -->
<ul>
  <li>
    <span>S17</span>
    <button type="button" aria-pressed="false" aria-label="알림 음소거">
      <svg aria-hidden="true" viewBox="0 0 24 24">…</svg>
    </button>
  </li>
  <li>
    <span>S18</span>
    <button type="button" aria-pressed="false" aria-label="알림 음소거">
      <svg aria-hidden="true" viewBox="0 0 24 24">…</svg>
    </button>
  </li>
</ul>`,
  c: `<!-- C: 보이는 회차와 이름이 같다 (20.3의 기준 구현) -->
<ul>
  <li>
    <button type="button" aria-pressed="false">S17 알림 음소거</button>
  </li>
  <li>
    <button type="button" aria-pressed="false">S18 알림 음소거</button>
  </li>
</ul>`,
};
