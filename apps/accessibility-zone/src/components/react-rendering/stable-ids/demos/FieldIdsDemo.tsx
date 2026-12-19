'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { neighborAfterRemoval } from '@/components/keyboard/shared/optionList';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { buttonClass, fieldClass, isSeatCount } from '../../shared/sessions';

/** 편집기 하나. key는 인스턴스의 식별자이고 session은 데이터의 식별자다. 같은 회차의 편집기가 둘일 수 있다. */
type Editor = { key: string; session: 'S17' | 'S18'; copy: number };
type Reading = { duplicates: number; orphans: number; invalid: string };

const initialEditors: Editor[] = [
  { key: 'S17', session: 'S17', copy: 1 },
  { key: 'S18', session: 'S18', copy: 1 },
];

const content = {
  ko: {
    practice: '실습',
    instructions:
      'S17 좌석에 값을 적고 “순서 바꾸기”를 눌러 라벨과 값이 같은 편집기를 따라가는지 보세요. S18을 비워 오류를 만들고, “S17 편집기 하나 더”와 “지우기”를 눌러 관찰 값의 중복과 끊어진 참조가 0인지 확인합니다. 가상의 회차입니다.',
    group: '회차 좌석 편집기 (교육 예시)',
    field: (editor: Editor) =>
      editor.copy === 1
        ? `${editor.session} 좌석`
        : `${editor.session} 좌석 (편집기 ${editor.copy})`,
    hint: '1 이상의 숫자로 적습니다.',
    error: (name: string) => `${name}: 1 이상의 숫자로 적어 주세요.`,
    remove: (name: string) => `${name} 편집기 지우기`,
    swap: '순서 바꾸기',
    add: 'S17 편집기 하나 더',
    reset: '처음 상태로',
    empty: '편집기가 없습니다. “S17 편집기 하나 더”로 다시 만들 수 있습니다.',
    observed: '페이지가 읽은 DOM과 상태',
    count: '편집기 수',
    duplicates: '예제 안에서 겹치는 id',
    orphans: '없는 요소를 가리키는 for · aria-describedby',
    invalid: '오류가 표시된 입력',
    none: '없음',
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Type a value into S17 seats and press “Swap order” to see the label and value follow the same editor. Empty S18 to make an error, then press “One more S17 editor” and “Remove”, and check that duplicates and broken references stay at 0 in the observed values. The sessions are fictional.',
    group: 'Session seat editors (teaching example)',
    field: (editor: Editor) =>
      editor.copy === 1
        ? `${editor.session} seats`
        : `${editor.session} seats (editor ${editor.copy})`,
    hint: 'Write a number of 1 or more.',
    error: (name: string) => `${name}: write a number of 1 or more.`,
    remove: (name: string) => `Remove the ${name} editor`,
    swap: 'Swap order',
    add: 'One more S17 editor',
    reset: 'Back to start',
    empty: 'There are no editors. You can make one again with “One more S17 editor”.',
    observed: 'DOM and state the page read',
    count: 'Number of editors',
    duplicates: 'Duplicate ids inside the example',
    orphans: 'for and aria-describedby pointing to missing elements',
    invalid: 'Fields showing an error',
    none: 'None',
    focus: 'document.activeElement',
  },
};

type Copy = (typeof content)['ko'];

/** 편집기 한 칸. useId를 컴포넌트 맨 위에서 한 번 부르고 라벨 · 안내 · 오류의 id를 거기서 만든다. */
const SeatEditor = ({
  editor,
  c,
  onRemove,
  onChange,
}: {
  editor: Editor;
  c: Copy;
  onRemove: () => void;
  onChange: () => void;
}) => {
  const id = useId();
  const [draft, setDraft] = useState('12');
  const name = c.field(editor);
  const invalid = !isSeatCount(draft);

  useEffect(onChange, [invalid, onChange]);

  return (
    <li
      data-editor={editor.key}
      className="flex flex-col gap-xs rounded-sm border border-stroke-light p-md"
    >
      <label htmlFor={`${id}-seats`}>{name}</label>
      <input
        id={`${id}-seats`}
        className={fieldClass}
        inputMode="numeric"
        autoComplete="off"
        aria-invalid={invalid ? 'true' : undefined}
        aria-describedby={invalid ? `${id}-hint ${id}-error` : `${id}-hint`}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
      />
      <p id={`${id}-hint`} className="text-text-light">
        {c.hint}
      </p>
      {invalid && (
        <p id={`${id}-error`} className="font-semiBold text-text-error">
          {c.error(name)}
        </p>
      )}
      <div>
        <button type="button" className={cx(controlClass, buttonClass)} onClick={onRemove}>
          {c.remove(name)}
        </button>
      </div>
    </li>
  );
};

/** 예제 안의 id와 참조를 실제 DOM에서 센다. */
const read = (root: HTMLElement): Reading => {
  const ids = [...root.querySelectorAll('[id]')].map((element) => element.id);
  const references = [...root.querySelectorAll('[for], [aria-describedby]')].flatMap((element) =>
    `${element.getAttribute('for') ?? ''} ${element.getAttribute('aria-describedby') ?? ''}`
      .split(' ')
      .filter(Boolean),
  );
  const invalid = [...root.querySelectorAll<HTMLInputElement>('input[aria-invalid="true"]')].map(
    (input) => input.labels?.[0]?.textContent ?? '',
  );
  return {
    duplicates: ids.length - new Set(ids).size,
    orphans: references.filter((id) => !root.ownerDocument.getElementById(id)).length,
    invalid: invalid.join(', '),
  };
};

/** 16.2 실습. 같은 편집기를 여러 번 그리고 순서 · 수를 바꿔도 라벨 · 안내 · 오류의 연결이 유지되는지 본다. */
export const FieldIdsDemo = () => {
  const c = useLang(content);
  const [editors, setEditors] = useState(initialEditors);
  const [copies, setCopies] = useState(1);
  const [generation, setGeneration] = useState(0);
  const [reading, setReading] = useState<Reading | null>(null);
  const [active, refresh] = useActiveElement();
  const root = useRef<HTMLDivElement>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const moveTo = useRef<string | null>(null);

  const update = useCallback(() => {
    if (root.current) setReading(read(root.current));
  }, []);

  useEffect(() => {
    const target = moveTo.current;
    moveTo.current = null;
    if (target) {
      const next =
        target === 'add'
          ? addButton.current
          : root.current?.querySelector<HTMLElement>(`[data-editor="${target}"] input`);
      next?.focus();
    }
    update();
    refresh();
  }, [editors, refresh, update]);

  const remove = (key: string) => {
    const keys = editors.map((editor) => editor.key);
    moveTo.current = neighborAfterRemoval(keys, key) ?? 'add';
    setEditors(editors.filter((editor) => editor.key !== key));
  };

  const add = () => {
    const copy = copies + 1;
    setCopies(copy);
    setEditors([...editors, { key: `S17-${copy}`, session: 'S17', copy }]);
  };

  const reset = () => {
    setCopies(1);
    setGeneration((n) => n + 1);
    setEditors(initialEditors);
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div ref={root} className="flex flex-col gap-md text-xsm">
        <ul key={generation} aria-label={c.group} className="flex flex-col gap-sm">
          {editors.map((editor) => (
            <SeatEditor
              key={editor.key}
              editor={editor}
              c={c}
              onChange={update}
              onRemove={() => remove(editor.key)}
            />
          ))}
        </ul>
        {editors.length === 0 && <p>{c.empty}</p>}
        <div className="flex flex-wrap gap-sm">
          <button
            type="button"
            className={cx(controlClass, buttonClass)}
            onClick={() => setEditors([...editors].reverse())}
          >
            {c.swap}
          </button>
          <button
            ref={addButton}
            type="button"
            className={cx(controlClass, buttonClass)}
            onClick={add}
          >
            {c.add}
          </button>
          <button type="button" className={cx(controlClass, buttonClass)} onClick={reset}>
            {c.reset}
          </button>
        </div>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.count, editors.length],
          [c.duplicates, reading?.duplicates ?? ''],
          [c.orphans, reading?.orphans ?? ''],
          [c.invalid, reading ? reading.invalid || c.none : ''],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
