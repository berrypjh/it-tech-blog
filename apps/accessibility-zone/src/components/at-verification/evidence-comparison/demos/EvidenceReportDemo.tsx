'use client';

import { useEffect, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { controlClass } from '@/components/widgets/shared/styles';

import {
  comparable,
  type ConditionField,
  emptyReport,
  type FieldKey,
  missingFields,
  type Report,
  shownFields,
  type Side,
} from '../model';

import { content, type DemoContent } from './content';
import { Entry } from './Entry';

const SIDES: { side: Side; letter: string }[] = [
  { side: 'a', letter: 'A' },
  { side: 'b', letter: 'B' },
];
const idOf = (key: FieldKey) => `evidence-${key.replace('.', '-')}`;
const buttonClass = `${controlClass} min-h-[2.75rem]`;

/** 조건 칸의 보이는 이름. 조건의 글자를 앞에 붙여 두 조건의 칸을 구별한다. */
const fieldLabel = (c: DemoContent, letter: string, field: ConditionField) =>
  `${c.condition(letter)} — ${c.fields[field]}`;

const labelOf = (c: DemoContent, report: Report, key: FieldKey) => {
  if (key === 'difference') return c.difference;
  if (key === 'task' || key === 'start' || key === 'expected') return c[key];
  const [side, field] = key.split('.') as [Side, ConditionField];
  return fieldLabel(c, side.toUpperCase(), field);
};

/** 지금 보이는 칸만으로 일반 텍스트를 만든다. 미실행 조건의 숨은 관찰은 넣지 않는다. */
const summarize = (c: DemoContent, report: Report) => {
  const text = (value: string) => value.trim() || c.empty;
  const side = ({ side, letter }: (typeof SIDES)[number]) => {
    const condition = report[side];
    const lines = shownFields(condition.source).map((field) => {
      const name = c.fields[field];
      if (field === 'source')
        return `${name}: ${condition.source ? c.sources[condition.source] : c.unchosen}`;
      if (field === 'outcome')
        return `${name}: ${condition.outcome ? c.outcomes[condition.outcome] : c.unchosen}`;
      return `${name}: ${text(condition[field])}`;
    });
    return [`[${c.condition(letter)}]`, ...lines].join('\n');
  };
  const difference =
    comparable(report) && report.difference ? c.differences[report.difference] : c.notCompared;

  return [
    [
      c.summaryHead,
      `${c.task}: ${text(report.task)}`,
      `${c.start}: ${text(report.start)}`,
      `${c.expected}: ${text(report.expected)}`,
    ].join('\n'),
    ...SIDES.map(side),
    `${c.differenceHead}\n${c.difference}: ${difference}`,
  ].join('\n\n');
};

/**
 * 두 조건의 기록을 따로 적고 일반 텍스트로 정리한다. 판정이나 점수는 내지 않는다.
 * 정리는 버튼을 누를 때만 하고, 그 뒤에 고치면 이전 글이라고 표시한다.
 */
export const EvidenceReportDemo = () => {
  const c = useLang(content);
  const [report, setReport] = useState(emptyReport);
  const [errors, setErrors] = useState<FieldKey[]>([]);
  const [attempt, setAttempt] = useState(0);
  const [summary, setSummary] = useState<string | null>(null);
  const [stale, setStale] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [notice, setNotice] = useState('');
  const errorTitle = useRef<HTMLHeadingElement>(null);
  const resetButton = useRef<HTMLButtonElement>(null);
  const cancelButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (attempt) errorTitle.current?.focus();
  }, [attempt]);

  useEffect(() => {
    if (confirming) cancelButton.current?.focus();
  }, [confirming]);

  const edit = (next: Report) => {
    setReport(next);
    setNotice('');
    if (summary !== null) setStale(true);
  };
  /** 출처를 바꾸면 칸 구성이 달라지므로, 그 조건과 차이 칸의 이전 오류 표시는 걷는다. */
  const editSide = (side: Side, field: ConditionField, value: string) => {
    if (field === 'source')
      setErrors(errors.filter((key) => !key.startsWith(`${side}.`) && key !== 'difference'));
    edit({ ...report, [side]: { ...report[side], [field]: value } });
  };

  const tidy = (event: React.FormEvent) => {
    event.preventDefault();
    const missing = missingFields(report);
    setErrors(missing);
    if (missing.length) {
      setNotice('');
      setAttempt(attempt + 1);
      return;
    }
    setSummary(summarize(c, report));
    setStale(false);
    setNotice(c.done);
  };

  const erase = () => {
    setReport(emptyReport);
    setErrors([]);
    setSummary(null);
    setStale(false);
    setConfirming(false);
    setNotice(c.erased);
    document.getElementById(idOf('task'))?.focus();
  };

  const cancel = () => {
    setConfirming(false);
    resetButton.current?.focus();
  };

  const errorOf = (key: FieldKey, choice = false) =>
    errors.includes(key) ? (choice ? c.needChoice : c.needText) : undefined;
  const isChoice = (key: FieldKey) =>
    key === 'task' || key === 'difference' || key.endsWith('.source') || key.endsWith('.outcome');

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <form noValidate onSubmit={tidy} className="flex flex-col gap-md text-xsm">
        {errors.length > 0 && (
          <div className="rounded-sm border border-stroke-error p-md">
            <h3 ref={errorTitle} tabIndex={-1} className="font-semiBold text-text-default">
              {c.errorTitle(errors.length)}
            </h3>
            <ul className="mt-sm list-disc pl-lg">
              {errors.map((key) => (
                <li key={key}>
                  <a
                    href={`#${idOf(key)}`}
                    onClick={(event) => {
                      event.preventDefault();
                      document.getElementById(idOf(key))?.focus();
                    }}
                  >
                    {labelOf(c, report, key)}: {isChoice(key) ? c.needChoice : c.needText}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <fieldset className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md">
          <legend className="px-xs font-semiBold text-text-default">{c.common}</legend>
          <Entry
            id={idOf('task')}
            label={c.task}
            hint={c.taskHint}
            error={errorOf('task', true)}
            value={report.task}
            onChange={(task) => edit({ ...report, task })}
            options={c.tasks.map((task) => [task, task])}
            placeholder={c.choose}
          />
          <Entry
            id={idOf('start')}
            label={c.start}
            hint={c.startHint}
            error={errorOf('start')}
            value={report.start}
            onChange={(start) => edit({ ...report, start })}
          />
          <Entry
            id={idOf('expected')}
            label={c.expected}
            error={errorOf('expected')}
            value={report.expected}
            onChange={(expected) => edit({ ...report, expected })}
          />
        </fieldset>

        <div className="grid gap-md lg:grid-cols-2">
          {SIDES.map(({ side, letter }) => {
            const condition = report[side];
            const shown = shownFields(condition.source);
            return (
              <fieldset
                key={side}
                className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md"
              >
                <legend className="px-xs font-semiBold text-text-default">
                  {c.condition(letter)}
                </legend>
                <Entry
                  id={idOf(`${side}.source`)}
                  label={fieldLabel(c, letter, 'source')}
                  hint={condition.source === 'notRun' ? c.notRunHint : undefined}
                  error={errorOf(`${side}.source`, true)}
                  value={condition.source}
                  onChange={(value) => editSide(side, 'source', value)}
                  options={Object.entries(c.sources)}
                  placeholder={c.choose}
                />
                {(['environment', 'steps', 'observed'] as const)
                  .filter((field) => shown.includes(field))
                  .map((field) => (
                    <Entry
                      key={field}
                      id={idOf(`${side}.${field}`)}
                      label={fieldLabel(c, letter, field)}
                      hint={c.hints[field]}
                      error={errorOf(`${side}.${field}`)}
                      value={condition[field]}
                      onChange={(value) => editSide(side, field, value)}
                    />
                  ))}
                {shown.includes('outcome') && (
                  <Entry
                    id={idOf(`${side}.outcome`)}
                    label={fieldLabel(c, letter, 'outcome')}
                    error={errorOf(`${side}.outcome`, true)}
                    value={condition.outcome}
                    onChange={(value) => editSide(side, 'outcome', value)}
                    options={Object.entries(c.outcomes)}
                    placeholder={c.choose}
                  />
                )}
                {(['help', 'impact', 'next', 'reason'] as const)
                  .filter((field) => shown.includes(field))
                  .map((field) => (
                    <Entry
                      key={field}
                      id={idOf(`${side}.${field}`)}
                      label={fieldLabel(c, letter, field)}
                      hint={c.hints[field]}
                      error={errorOf(`${side}.${field}`)}
                      value={condition[field]}
                      onChange={(value) => editSide(side, field, value)}
                    />
                  ))}
              </fieldset>
            );
          })}
        </div>

        {comparable(report) && (
          <Entry
            id={idOf('difference')}
            label={c.difference}
            hint={c.differenceHint}
            error={errorOf('difference', true)}
            value={report.difference}
            onChange={(value) => edit({ ...report, difference: value as Report['difference'] })}
            options={Object.entries(c.differences)}
            placeholder={c.choose}
          />
        )}

        <div className="flex flex-wrap gap-sm">
          <button type="submit" className={buttonClass}>
            {c.submit}
          </button>
          <button
            ref={resetButton}
            type="button"
            className={buttonClass}
            onClick={() => setConfirming(true)}
          >
            {c.reset}
          </button>
        </div>
        {confirming && (
          <div
            role="group"
            aria-labelledby="evidence-confirm"
            className="flex flex-col gap-sm rounded-sm border border-stroke-light p-md"
          >
            <p id="evidence-confirm">{c.confirm}</p>
            <div className="flex flex-wrap gap-sm">
              <button ref={cancelButton} type="button" className={buttonClass} onClick={cancel}>
                {c.cancel}
              </button>
              <button type="button" className={buttonClass} onClick={erase}>
                {c.erase}
              </button>
            </div>
          </div>
        )}
        <p role="status">{notice}</p>
      </form>

      {summary !== null && (
        <section aria-labelledby="evidence-summary" className="flex flex-col gap-sm text-xsm">
          <h3 id="evidence-summary" className="font-semiBold text-text-default">
            {stale ? c.staleTitle : c.summaryTitle}
          </h3>
          <p>{stale ? c.stale : c.copyHint}</p>
          <pre className="whitespace-pre-wrap break-words rounded-sm border border-stroke-light p-md font-mono text-xsm">
            {summary}
          </pre>
        </section>
      )}

      <details className="rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <p className="mt-sm">{c.solutionNote}</p>
        <pre className="mt-sm whitespace-pre-wrap break-words font-mono text-xsm">{c.solution}</pre>
      </details>
    </PracticeFrame>
  );
};
