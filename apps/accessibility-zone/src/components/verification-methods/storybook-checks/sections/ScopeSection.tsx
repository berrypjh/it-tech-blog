import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const storyCode = `// 교육용 코드. 이 저장소에 있는 스토리가 아니며 실행한 적이 없다
const meta: Meta<typeof MuteToggle> = {
  title: 'Example/MuteToggle',
  component: MuteToggle,
  args: { label: 'S17 알림 음소거' },
};
export default meta;

export const NotMuted: Story = {};

export const Muted: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', { name: 'S17 알림 음소거' });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  },
};

export const LongLabelNarrow: Story = {
  args: { label: 'S17 회차의 모든 알림 소리를 이 기기에서 음소거' },
  globals: { viewport: { value: 'mobile' } },
};`;

const content = {
  ko: {
    intro:
      '“Storybook 접근성 검사 통과”라는 한 줄은 무엇이 수집되어 어떤 규칙으로 검사됐는지를 말해 주지 않습니다. 이 저장소의 설정을 읽으면 다음과 같습니다.',
    caption: '이 저장소의 Storybook 검사 범위 (설정 파일에서 읽은 값)',
    head: ['항목', '값', '뜻'],
    rows: [
      [
        '수집하는 스토리',
        'packages/ui와 react-deep-dive-zone의 스토리 파일',
        '접근성 존의 화면과 예제는 스토리로 수집되지 않습니다',
      ],
      [
        '검사에서 빼는 스토리',
        'parameters.a11y.disable이 true인 스토리',
        '빠진 스토리는 통과가 아니라 검사하지 않은 것입니다',
      ],
      [
        '검사 범위',
        '#storybook-root 안',
        '스토리 밖의 문서 구조(제목, 언어, 랜드마크)는 대상이 아닙니다',
      ],
      [
        '규칙 범위',
        'wcag2a · wcag2aa · wcag21a · wcag21aa 태그',
        '이 태그가 붙지 않은 규칙은 실행되지 않습니다',
      ],
      ['검사 시점', '스토리 방문이 끝난 뒤 한 번', 'play가 거쳐 간 중간 상태는 검사되지 않습니다'],
    ],
    after:
      'TogglesTheme은 설정을 열고, 다크를 누르고, 라이트를 누릅니다. 검사가 보는 것은 마지막 화면 하나입니다. 다크를 누른 직후의 화면이 필요하면 그 상태에서 끝나는 스토리를 따로 둡니다. 19.2에서 상태마다 다시 검사한 것과 같은 이유입니다.',
    storyIntro:
      '19.2의 음소거 토글을 스토리로 쓴다면 아래와 같은 변형이 필요합니다. 상태마다 하나, 그리고 긴 라벨과 좁은 폭의 조합 하나입니다.',
    storyLabel: '음소거 토글의 스토리 (교육용 코드, 실행한 적 없음)',
    storyAfter:
      '이 스토리를 다 갖춰도 토글이 놓이는 실제 화면에서의 Tab 순서와 같은 화면의 다른 회차 버튼과의 이름 구별은 소비 화면에서 확인해야 합니다. 실제 실행은 로컬에서 Storybook을 빌드한 뒤 접근성 검사 명령을 돌리는 순서이고, 그 결과는 앱 E2E의 결과와 따로 적습니다.',
  },
  en: {
    intro:
      'The single line “Storybook accessibility check passed” does not say what was collected or which rules checked it. Reading the configuration of this repository gives the following.',
    caption: 'Storybook check range in this repository (values read from the configuration files)',
    head: ['Item', 'Value', 'Meaning'],
    rows: [
      [
        'Stories collected',
        'Story files in packages/ui and react-deep-dive-zone',
        'Screens and examples of the accessibility zone are not collected as stories',
      ],
      [
        'Stories left out of the check',
        'Stories with parameters.a11y.disable set to true',
        'A story left out is not checked, not passed',
      ],
      [
        'Check scope',
        'Inside #storybook-root',
        'Document structure outside the story (title, language, landmarks) is not a target',
      ],
      [
        'Rule range',
        'The tags wcag2a, wcag2aa, wcag21a, wcag21aa',
        'Rules without these tags do not run',
      ],
      [
        'When it checks',
        'Once, after the visit to a story ends',
        'Intermediate states that play passed through are not checked',
      ],
    ],
    after:
      'TogglesTheme opens settings, presses dark, and presses light. The check sees only the last screen. If you need the screen right after pressing dark, add a separate story that ends in that state. It is the same reason 19.2 checked again for each state.',
    storyIntro:
      'If the mute toggle from 19.2 were written as stories, it would need variants like the ones below: one per state, and one combining a long label with a narrow width.',
    storyLabel: 'Stories for the mute toggle (teaching code, never run)',
    storyAfter:
      'Even with all of these stories, Tab order on the real screen where the toggle sits, and telling its name apart from another session’s button on the same screen, have to be confirmed on the consumer screen. A real run means building Storybook locally and then running the accessibility check command, and its result is written separately from the app E2E result.',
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
      <p>{c.storyIntro}</p>
      <CodeBlock label={c.storyLabel} code={storyCode} />
      <p>{c.storyAfter}</p>
    </section>
  );
};
