/**
 * 같은 동작의 세 버전을 본문에 싣는 고정 코드. A와 B는 결함이 있어 화면에서 실행하지 않고 글자로만 보인다.
 * 실행은 E2E의 격리된 고정 문서에서만 한다.
 */
export const fixtureCode = {
  a: `<!-- A: 이름이 없다 -->
<button type="button" aria-pressed="false">
  <svg aria-hidden="true" viewBox="0 0 24 24">…</svg>
</button>`,
  b: `<!-- B: 이름은 있지만 눌러도 바뀌지 않는다 -->
<button type="button" aria-pressed="false">
  S17 알림 음소거
</button>
<!-- click 처리기가 없다 -->`,
  c: `// C: 네이티브 button의 click 한 경로
const [muted, setMuted] = useState(false);

<button
  type="button"
  aria-pressed={muted}
  onClick={() => setMuted(!muted)}
>
  S17 알림 음소거
</button>
<p id="s17-mute-state">현재 상태: {muted ? '음소거 적용' : '음소거 해제'}</p>`,
};
