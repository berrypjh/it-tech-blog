import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const bad = {
  ko: `/* 가로일 때 내용을 가리고 "세로로 돌려 주세요"만 보여 준다 */
@media (orientation: landscape) {
  .app { display: none; }
  .rotate-notice { display: block; }
}`,
  en: `/* In landscape, hides the content and shows only "Please rotate to portrait" */
@media (orientation: landscape) {
  .app { display: none; }
  .rotate-notice { display: block; }
}`,
};

const good = {
  ko: `/* 방향에 따라 배치만 바꾼다. 내용과 기능은 두 방향에서 같다 */
.order-list { display: grid; gap: 0.5rem; }

@media (orientation: landscape) {
  .order-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}`,
  en: `/* Changes only the layout by orientation; content and functions are the same in both */
.order-list { display: grid; gap: 0.5rem; }

@media (orientation: landscape) {
  .order-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}`,
};

const motion = {
  ko: `// 같은 기능의 버튼이 항상 있다
undoButton.addEventListener('click', undo);

// 흔들기는 덧붙인 길이고, 사용자가 설정에서 끌 수 있다
if (settings.shakeToUndo) {
  window.addEventListener('devicemotion', onShake);
}`,
  en: `// A button for the same function is always there
undoButton.addEventListener('click', undo);

// Shaking is an added path, and the user can turn it off in settings
if (settings.shakeToUndo) {
  window.addEventListener('devicemotion', onShake);
}`,
};

const content = {
  ko: {
    task: '과업은 휴대전화로 행사 참석 신청을 보내는 일입니다. 먼저 예측해 보세요. 세로 화면에 맞춰 만든 폼이 가로에서 “세로로 돌려 주세요”만 보여 준다면 누가 막힐까요?',
    answer:
      '기기를 거치대에 가로로 고정해 쓰는 사람이 막힙니다. 기기를 돌릴 수 없기 때문입니다. 흔들어서 실행하는 기능은 반대 방향의 문제를 만듭니다. 흔들 수 없는 사람은 쓰지 못하고, 떨림이 있는 사람에게는 저절로 실행됩니다.',
    caption: '방향과 동작에 관한 두 기준',
    head: ['기준', '요구', '예외'],
    rows: [
      [
        '1.3.4 Orientation (AA)',
        '보기와 조작을 세로나 가로 한 방향으로 제한하지 않음',
        '특정 방향이 필수인 경우. 원문은 은행 수표와 피아노 앱을 예로 듦',
      ],
      [
        '2.5.4 Motion Actuation (A)',
        '기기나 사용자의 움직임으로 조작하는 기능을 일반 UI 컨트롤로도 조작할 수 있고, 움직임에 반응하는 것을 끌 수 있음',
        '접근성 지원 인터페이스를 통한 움직임이거나, 움직임이 그 기능에 필수인 경우',
      ],
    ],
    badLabel: '피할 코드: 한 방향에서 내용을 가림',
    goodLabel: '방향에 따라 배치만 바꾸기',
    motionLabel: '동작 입력에 버튼 대안과 끄기 두기 (예시 코드)',
    calloutTitle: '이 페이지는 센서를 켜거나 화면을 강제로 돌리지 않습니다',
    callout:
      '동작 센서는 권한이 필요하고 기기마다 다르게 동작합니다. 위 코드는 구조를 보이는 예시이고, 실제 흔들기와 회전은 아래의 수동 절차로 기기에서 확인합니다.',
  },
  en: {
    task: 'The task is sending an event attendance request from a phone. Predict first. If a form built for portrait shows only “Please rotate to portrait” in landscape, who is blocked?',
    answer:
      'Someone who uses the device fixed in landscape on a mount, because they cannot rotate it. A function run by shaking creates the opposite problem: people who cannot shake cannot use it, and for people with tremors it runs by itself.',
    caption: 'Two criteria on orientation and motion',
    head: ['Criterion', 'Requirement', 'Exception'],
    rows: [
      [
        '1.3.4 Orientation (AA)',
        'View and operation are not restricted to a single orientation, portrait or landscape',
        'When a specific orientation is essential; the text gives a bank check and a piano application as examples',
      ],
      [
        '2.5.4 Motion Actuation (A)',
        'Functionality operated by device or user motion can also be operated by user interface components, and responding to motion can be disabled',
        'Motion through an accessibility supported interface, or motion essential to the function',
      ],
    ],
    badLabel: 'Code to avoid: hiding content in one orientation',
    goodLabel: 'Changing only the layout by orientation',
    motionLabel: 'A button alternative and an off switch for motion input (example code)',
    calloutTitle: 'This page does not turn on sensors or force rotation',
    callout:
      'Motion sensors need permission and behave differently per device. The code above is an example showing the structure; check real shaking and rotation on a device with the manual procedure below.',
  },
};

export const OrientationSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.orientation.id}>
      <DocH2 {...toc.orientation} />
      <p>{c.task}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <CodeBlock label={c.motionLabel} code={motion[locale]} tone="good" />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
