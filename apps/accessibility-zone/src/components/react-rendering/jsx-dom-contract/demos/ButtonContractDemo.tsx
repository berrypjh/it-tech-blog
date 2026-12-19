'use client';

import { type ComponentProps, type FormEvent, useEffect, useId, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { buttonClass, fieldClass, isSeatCount } from '../../shared/sessions';

/**
 * 재사용 버튼. type을 받지 않으면 button으로 두고, 나머지 속성과 ref는 실제 button에 그대로 넘긴다.
 * 고정하는 type과 className은 전개한 속성 뒤에 적어 덮이지 않게 한다.
 */
const ActionButton = ({ type = 'button', className, ...rest }: ComponentProps<'button'>) => (
  <button {...rest} type={type} className={cx(controlClass, buttonClass, className)} />
);

type Reading = {
  saveType: string;
  stepType: string;
  owner: boolean;
  disabled: boolean;
  note: string;
};

const content = {
  ko: {
    practice: '실습',
    instructions:
      '“좌석 1 늘리기”와 “S17 저장”을 클릭 · Enter · Space로 각각 눌러 한 번에 한 동작만 일어나는지 보세요. 그다음 좌석을 비우고 저장해 보고, “마감 처리”를 켠 뒤 입력 칸에서 Enter를 눌러 봅니다. 가상의 회차이고 아무것도 보내지 않습니다.',
    form: 'S17 좌석 수정 (교육 예시)',
    seats: 'S17 좌석',
    hint: '1 이상의 숫자로 적습니다.',
    error: '좌석은 1 이상의 숫자로 적어 주세요. 저장하지 않았습니다.',
    step: '좌석 1 늘리기',
    close: '마감 처리',
    save: 'S17 저장',
    note: '저장해도 실제로 보내지 않습니다.',
    done: (seats: number) => `좌석 ${seats}(으)로 저장했습니다. 실제로 보내지는 않았습니다.`,
    observed: '페이지가 읽은 DOM과 상태',
    saveType: '“S17 저장” 버튼의 type',
    stepType: '“좌석 1 늘리기” 버튼의 type',
    owner: '“S17 저장” 버튼의 폼 소유자',
    thisForm: '이 폼',
    noForm: '없음',
    disabled: '“S17 저장” 버튼의 disabled',
    described: '“S17 저장”의 aria-describedby가 가리키는 글',
    missing: '가리키는 요소가 없음',
    steps: '좌석 늘리기 실행 횟수',
    saves: '저장(확정) 횟수',
    saved: '저장된 좌석',
    focus: 'document.activeElement',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Press “Add 1 seat” and “Save S17” by click, Enter, and Space, and see that each press does exactly one thing. Then empty the seats and save, and turn on “Mark as closed” and press Enter in the field. The session is fictional and nothing is sent.',
    form: 'Edit S17 seats (teaching example)',
    seats: 'S17 seats',
    hint: 'Write a number of 1 or more.',
    error: 'Write the seats as a number of 1 or more. Nothing was saved.',
    step: 'Add 1 seat',
    close: 'Mark as closed',
    save: 'Save S17',
    note: 'Saving does not actually send anything.',
    done: (seats: number) => `Saved as ${seats} seats. Nothing was actually sent.`,
    observed: 'DOM and state the page read',
    saveType: 'type of the “Save S17” button',
    stepType: 'type of the “Add 1 seat” button',
    owner: 'Form owner of the “Save S17” button',
    thisForm: 'This form',
    noForm: 'None',
    disabled: 'disabled of the “Save S17” button',
    described: 'Text that aria-describedby of “Save S17” points to',
    missing: 'The referenced element is missing',
    steps: 'Times “Add 1 seat” ran',
    saves: 'Times saved (confirmed)',
    saved: 'Saved seats',
    focus: 'document.activeElement',
  },
};

/** 16.1 실습. 재사용 버튼이 만든 실제 button의 type · 폼 소유자 · disabled · 참조를 DOM에서 읽어 보여 준다. */
export const ButtonContractDemo = () => {
  const c = useLang(content);
  const id = useId();
  const [draft, setDraft] = useState('12');
  const [saved, setSaved] = useState(12);
  const [closed, setClosed] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [steps, setSteps] = useState(0);
  const [saves, setSaves] = useState(0);
  const [done, setDone] = useState('');
  const [reading, setReading] = useState<Reading | null>(null);
  const [active] = useActiveElement();
  const form = useRef<HTMLFormElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const saveButton = useRef<HTMLButtonElement>(null);
  const stepButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const save = saveButton.current;
    const step = stepButton.current;
    if (!save || !step) return;
    const target = document.getElementById(save.getAttribute('aria-describedby') ?? '');
    setReading({
      saveType: save.type,
      stepType: step.type,
      owner: save.form === form.current,
      disabled: save.disabled,
      note: target?.textContent ?? '',
    });
  }, [closed]);

  const addSeat = () => {
    const current = isSeatCount(draft) ? Number(draft) : saved;
    setDraft(String(current + 1));
    setSteps((n) => n + 1);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const ok = isSeatCount(draft);
    setInvalid(!ok);
    if (!ok) {
      setDone('');
      field.current?.focus();
      return;
    }
    setSaved(Number(draft));
    setSaves((n) => n + 1);
    setDone(c.done(Number(draft)));
  };

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <form
        ref={form}
        noValidate
        aria-label={c.form}
        className="flex w-full max-w-[24rem] flex-col gap-md text-xsm"
        onSubmit={submit}
      >
        <div className="flex flex-col gap-xs">
          <label htmlFor={`${id}-seats`}>{c.seats}</label>
          <input
            ref={field}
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
              {c.error}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-sm">
          <ActionButton ref={stepButton} onClick={addSeat}>
            {c.step}
          </ActionButton>
          <ActionButton aria-pressed={closed} onClick={() => setClosed((value) => !value)}>
            {c.close}
          </ActionButton>
          <ActionButton
            ref={saveButton}
            type="submit"
            disabled={closed}
            aria-describedby={`${id}-note`}
          >
            {c.save}
          </ActionButton>
        </div>
        <p id={`${id}-note`} className="text-text-light">
          {c.note}
        </p>
        <p role="status" className="min-h-[1.5rem] font-semiBold text-text-default">
          {done}
        </p>
      </form>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.saveType, reading?.saveType ?? ''],
          [c.stepType, reading?.stepType ?? ''],
          [c.owner, reading ? (reading.owner ? c.thisForm : c.noForm) : ''],
          [c.disabled, reading ? String(reading.disabled) : ''],
          [c.described, reading ? reading.note || c.missing : ''],
          [c.steps, steps],
          [c.saves, saves],
          [c.saved, saved],
          [c.focus, <code key="f">{active}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
