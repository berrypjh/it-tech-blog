import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `const SeatEditor = ({ session }) => {
  const id = useId();
  const [draft, setDraft] = useState('12');
  const invalid = !/^[1-9]\\d*$/.test(draft.trim());

  return (
    <li>
      <label htmlFor={\`\${id}-seats\`}>{session} 좌석</label>
      <input
        id={\`\${id}-seats\`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        aria-invalid={invalid ? 'true' : undefined}
        // 오류 글이 문서에 있을 때만 그 id를 참조한다
        aria-describedby={invalid ? \`\${id}-hint \${id}-error\` : \`\${id}-hint\`}
      />
      <p id={\`\${id}-hint\`}>1 이상의 숫자로 적습니다.</p>
      {invalid && <p id={\`\${id}-error\`}>{session} 좌석: 1 이상의 숫자로 적어 주세요.</p>}
    </li>
  );
};`,
  en: `const SeatEditor = ({ session }) => {
  const id = useId();
  const [draft, setDraft] = useState('12');
  const invalid = !/^[1-9]\\d*$/.test(draft.trim());

  return (
    <li>
      <label htmlFor={\`\${id}-seats\`}>{session} seats</label>
      <input
        id={\`\${id}-seats\`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        aria-invalid={invalid ? 'true' : undefined}
        // Reference the error id only while the error text is in the document
        aria-describedby={invalid ? \`\${id}-hint \${id}-error\` : \`\${id}-hint\`}
      />
      <p id={\`\${id}-hint\`}>Write a number of 1 or more.</p>
      {invalid && <p id={\`\${id}-error\`}>{session} seats: write a number of 1 or more.</p>}
    </li>
  );
};`,
};

const content = {
  ko: {
    intro:
      'state는 컴포넌트가 기억하는 값입니다. 편집기마다 적는 중인 값(초안)을 state로 두면, 오류인지 아닌지는 그 값에서 바로 계산할 수 있습니다. 오류 글은 오류일 때만 그리고, 참조도 그때만 붙입니다. 오류 문구와 복구 방법을 쓰는 법은 ',
    introEnd: '에서 다뤘습니다.',
    codeLabel: '오류일 때만 생기는 글과 참조',
    caption: '상태마다 문서에 있어야 하는 것',
    head: ['상태', 'aria-invalid', 'aria-describedby', '오류 글'],
    rows: [
      ['정상', '없음', '안내의 id', '문서에 없음'],
      ['오류', '"true"', '안내의 id와 오류의 id', '입력 가까이에 있음'],
      ['고친 뒤', '없음', '안내의 id. 기본 안내는 남는다', '문서에서 사라짐'],
      ['편집기를 지운 뒤', '함께 사라짐', '함께 사라짐', '다른 편집기에 남지 않음'],
    ],
    after:
      '오류 상태가 편집기 안의 state이므로, 순서를 바꾸거나 다른 편집기를 지워도 오류는 제 편집기를 따라갑니다. 오류를 부모의 배열 순번으로 기억하면 순서가 바뀔 때 다른 칸이 오류로 표시됩니다.',
  },
  en: {
    intro:
      'State is a value a component remembers. Keep the value being typed (the draft) as state in each editor, and whether it is an error can be computed straight from it. Render the error text only while it is an error, and attach its reference only then. How to word an error and its recovery was covered in ',
    introEnd: '.',
    codeLabel: 'Text and reference that exist only while in error',
    caption: 'What must be in the document in each state',
    head: ['State', 'aria-invalid', 'aria-describedby', 'Error text'],
    rows: [
      ['Valid', 'Absent', 'The hint id', 'Not in the document'],
      ['Error', '"true"', 'The hint id and the error id', 'Near the field'],
      ['After fixing', 'Absent', 'The hint id; the basic hint stays', 'Gone from the document'],
      ['After removing the editor', 'Gone with it', 'Gone with it', 'Not left on another editor'],
    ],
    after:
      'Because the error is state inside the editor, it follows its own editor when the order changes or another editor is removed. Remembering errors by array index in the parent marks a different field as in error when the order changes.',
  },
};

export const ErrorSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.error.id}>
      <DocH2 {...toc.error} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="multi-step-forms" />
        {c.introEnd}
      </p>
      <CodeBlock label={c.codeLabel} code={code[locale]} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
