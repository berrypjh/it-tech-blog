import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const playCode = `export const TogglesTheme: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: '설정' }));

    const dark = await canvas.findByRole('button', { name: '다크' });
    await userEvent.click(dark);
    await expect(dark).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByRole('button', { name: '라이트' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    // 이어서 '라이트'를 눌러 aria-pressed가 true가 되는지 본다
  },
};`;

const mobileCode = `export const Default: Story = {};

/** 좁은 폭에서는 표가 가로로 스크롤된다. */
export const Mobile: Story = { globals: { viewport: { value: 'mobile' } } };`;

const content = {
  ko: {
    intro:
      '과업은 공용 컴포넌트를 고친 사람이, 그 컴포넌트를 쓰는 화면까지 가기 전에 무엇을 확인했는지 말할 수 있게 하는 것입니다. 이 저장소의 공용 UI 패키지에 있는 스토리 두 묶음을 읽습니다.',
    caption: '읽을 스토리 (이 저장소의 packages/ui)',
    head: ['스토리', '고정하는 것', 'play'],
    rows: [
      ['Shell/SettingsPopover — Default', '설정 버튼이 닫힌 처음 상태', '없음'],
      [
        'Shell/SettingsPopover — TogglesTheme',
        '설정을 열고 다크, 라이트를 차례로 누른 뒤의 상태',
        '있음',
      ],
      ['Shell/SettingsPopover — SwitchesLanguage', '설정을 열고 English를 누른 뒤의 상태', '있음'],
      ['Doc/DocTable — Default', '세 행짜리 표', '없음'],
      ['Doc/DocTable — Mobile', '같은 표를 좁은 폭(mobile)에서', '없음'],
    ],
    predict:
      '먼저 예상해 보세요. TogglesTheme의 play는 테마가 실제로 바뀌어 새로고침 뒤에도 유지되는지를 확인할까요?',
    playLabel: 'SettingsPopover.stories.tsx의 TogglesTheme (끝부분 줄임)',
    answer:
      '확인하지 않습니다. 이 play는 버튼을 역할과 이름으로 찾아 누르고, 다크와 라이트 버튼의 aria-pressed가 서로 바뀌는지를 봅니다. 19.3에서 쓴 검사와 같은 방식입니다. 새로고침과 쿠키는 스토리 안에 없습니다.',
    mobileLabel: 'DocTable.stories.tsx의 Default와 Mobile',
    after:
      'Mobile은 같은 args를 좁은 폭에서 여는 변형입니다. 이렇게 변형을 스토리로 이름 붙여 두면, 무엇을 열어 검사했는지가 기록에 남습니다. 이름 붙이지 않은 조합은 검사되지 않았다고 봐야 합니다.',
  },
  en: {
    intro:
      'The task is for someone who changed a shared component to be able to say what they confirmed before reaching the screens that use it. We read two sets of stories in the shared UI package of this repository.',
    caption: 'Stories to read (packages/ui in this repository)',
    head: ['Story', 'What it pins', 'play'],
    rows: [
      [
        'Shell/SettingsPopover — Default',
        'The initial state with the settings button closed',
        'None',
      ],
      [
        'Shell/SettingsPopover — TogglesTheme',
        'The state after opening settings and pressing dark, then light',
        'Yes',
      ],
      [
        'Shell/SettingsPopover — SwitchesLanguage',
        'The state after opening settings and pressing English',
        'Yes',
      ],
      ['Doc/DocTable — Default', 'A table with three rows', 'None'],
      ['Doc/DocTable — Mobile', 'The same table at a narrow width (mobile)', 'None'],
    ],
    predict:
      'Predict first. Does the play of TogglesTheme confirm that the theme really changes and stays after a reload?',
    playLabel: 'TogglesTheme in SettingsPopover.stories.tsx (end shortened)',
    answer:
      'It does not. This play finds buttons by role and name, presses them, and looks at whether aria-pressed swaps between the dark and light buttons. It is the same approach as the check written in 19.3. Reload and cookies are not inside a story.',
    mobileLabel: 'Default and Mobile in DocTable.stories.tsx',
    after:
      'Mobile is a variant that opens the same args at a narrow width. Naming a variant as a story leaves a record of what was opened and checked. A combination with no name should be treated as not checked.',
  },
};

export const VariantSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.variant.id}>
      <DocH2 {...toc.variant} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.predict}</p>
      <CodeBlock label={c.playLabel} code={playCode} />
      <p>{c.answer}</p>
      <CodeBlock label={c.mobileLabel} code={mobileCode} />
      <p>{c.after}</p>
    </section>
  );
};
