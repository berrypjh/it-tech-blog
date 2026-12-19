import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const bad = {
  ko: `<!-- 보이는 글자 "아래로"가 이름에 없다 -->
<button aria-label="다음 순서로 내리기">아래로</button>

<!-- 세 줄 모두 같은 이름이라 어느 줄인지 정해지지 않는다 -->
<button>아래로</button>`,
  en: `<!-- The visible text "Down" is not in the name -->
<button aria-label="Lower to the next position">Down</button>

<!-- All three rows share one name, so which row is meant is not settled -->
<button>Down</button>`,
};

const good = {
  ko: `<!-- 보이는 글자가 곧 이름이고, 항목 글자로 줄마다 다르다 -->
<li>B 기조 강연
  <button type="button">B 위로</button>
  <button type="button">B 아래로</button>
</li>`,
  en: `<!-- The visible text is the name, and the item letter makes each row differ -->
<li>B Keynote
  <button type="button">Move B up</button>
  <button type="button">Move B down</button>
</li>`,
};

const content = {
  ko: {
    task: '과업은 여전히 행사 순서에서 B를 옮기는 일입니다. 이번에는 손을 쓰지 않고 말로 버튼을 누릅니다. 먼저 예측해 보세요. 화면에 “아래로”라고 적힌 버튼의 이름이 “다음 순서로 내리기”라면, 화면을 보고 “아래로 누르기”라고 말했을 때 눌릴까요?',
    answer:
      '눌린다고 기대할 수 없습니다. 음성 입력 사용자는 화면에 보이는 글자를 말하는데, 그 글자가 프로그램이 아는 이름에 없기 때문입니다. 2.5.3 Label in Name(A)은 글자로 된 라벨이 있는 컴포넌트의 이름에 보이는 글자가 들어 있으라고 요구합니다. 이름 계산은 ',
    answerEnd: '에서 다뤘습니다.',
    caption: '보이는 글자와 이름의 세 경우 (교육 예시)',
    head: ['보이는 글자', '접근 가능한 이름', '말로 부를 때'],
    rows: [
      ['아래로', '다음 순서로 내리기', '보이는 글자가 이름에 없음. 2.5.3을 충족하지 못함'],
      [
        '아래로 (세 줄 모두)',
        '아래로',
        '기준은 충족하지만 어느 줄을 뜻하는지 한 번에 정해지지 않음',
      ],
      ['B 아래로', 'B 아래로', '보이는 글자가 이름이고 줄마다 달라 한 번에 부를 수 있음'],
    ],
    badLabel: '피할 코드: 이름에 보이는 글자가 없거나 줄마다 같음',
    goodLabel: '보이는 글자를 이름으로, 항목 글자로 구별',
    locale:
      '한국어와 영어 화면에서 같은 규칙을 지킵니다. 이 장의 목록은 한국어에서 “B 아래로”, 영어에서 “Move B down”을 보이는 글자이자 이름으로 씁니다. 번역하면서 보이는 글자만 바꾸고 aria-label을 남겨 두면 두 언어가 어긋납니다.',
    calloutTitle: '이 페이지는 음성 인식 · 스위치 스캔 · 낭독을 흉내 내지 않습니다',
    callout:
      '페이지가 확인하는 것은 DOM의 이름과 순서까지입니다. 음성 제어가 그 이름을 실제로 알아듣는지, 스위치가 어떤 순서로 가리키는지는 기기에서 따로 확인합니다.',
  },
  en: {
    task: 'The task is still moving B in the event order. This time you press buttons by voice instead of by hand. Predict first. If a button showing “Down” has the name “Lower to the next position”, will saying “click Down” while looking at the screen press it?',
    answer:
      'You cannot expect it to. Speech input users say the text they see, and that text is not in the name the program knows. 2.5.3 Label in Name (A) requires that for components with labels including text, the name contains the text presented visually. Name computation was covered in ',
    answerEnd: '.',
    caption: 'Three cases of visible text and name (teaching example)',
    head: ['Visible text', 'Accessible name', 'When called by voice'],
    rows: [
      ['Down', 'Lower to the next position', 'The visible text is not in the name; fails 2.5.3'],
      [
        'Down (on all three rows)',
        'Down',
        'Meets the criterion, but which row is meant is not settled in one go',
      ],
      [
        'Move B down',
        'Move B down',
        'The visible text is the name and differs per row, so it can be called in one go',
      ],
    ],
    badLabel: 'Code to avoid: the name lacks the visible text, or every row is the same',
    goodLabel: 'Visible text as the name, told apart by the item letter',
    locale:
      'Keep the same rule on the Korean and English screens. The list in this chapter uses “B 아래로” in Korean and “Move B down” in English as both the visible text and the name. Changing only the visible text in translation while leaving an aria-label behind makes the two languages drift apart.',
    calloutTitle:
      'This page does not imitate speech recognition, switch scanning, or speech output',
    callout:
      'What the page checks goes as far as names and order in the DOM. Whether voice control actually recognizes those names, and in what order a switch points at things, is checked separately on a device.',
  },
};

export const NamesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.names.id}>
      <DocH2 {...toc.names} />
      <p>{c.task}</p>
      <p>
        {c.answer}
        <PageLink locale={locale} id="label-in-name" />
        {c.answerEnd}
      </p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.badLabel} code={bad[locale]} tone="bad" />
      <CodeBlock label={c.goodLabel} code={good[locale]} tone="good" />
      <p>{c.locale}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
