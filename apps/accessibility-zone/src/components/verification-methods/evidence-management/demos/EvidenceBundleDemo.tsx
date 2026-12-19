'use client';

import { useEffect, useRef, useState } from 'react';

import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { Entry } from '@/components/at-verification/evidence-comparison/demos/Entry';
import { controlClass } from '@/components/widgets/shared/styles';

import { type Bundle, emptyBundle, type Field, missingFields, shownFields } from '../model';

import { content, type DemoContent } from './content';

const CHOICES: Field[] = ['ruleBefore', 'ruleAfter', 'manual'];
const GROUPS: { key: keyof DemoContent['groups']; fields: Field[] }[] = [
  { key: 'common', fields: ['task', 'context'] },
  { key: 'rule', fields: ['ruleBefore', 'ruleAfter'] },
  { key: 'action', fields: ['actionBefore', 'actionAfter'] },
  { key: 'manual', fields: ['manual', 'manualResult', 'manualReason'] },
  { key: 'open', fields: ['open', 'owner'] },
];
const idOf = (field: Field) => `bundle-${field}`;
const buttonClass = `${controlClass} min-h-[2.75rem]`;

const optionsOf = (c: DemoContent, field: Field) =>
  field === 'manual' ? Object.entries(c.manuals) : Object.entries(c.outcomes);

/** 지금 보이는 칸만으로 일반 텍스트를 만든다. 미실행으로 바꾼 뒤 숨은 결과는 넣지 않는다. */
const summarize = (c: DemoContent, bundle: Bundle) => {
  const lines = shownFields(bundle).map((field) => {
    const value = bundle[field].trim();
    if (!CHOICES.includes(field)) return `${c.fields[field]}: ${value || c.empty}`;
    const text = Object.fromEntries(optionsOf(c, field))[value];
    return `${c.fields[field]}: ${text ?? c.unchosen}`;
  });
  return [c.summaryHead, ...lines].join('\n');
};

/**
 * 수정 전후의 근거를 칸마다 따로 적고 일반 텍스트로 정리한다. 판정이나 점수는 내지 않는다.
 * 정리는 버튼을 누를 때만 하고, 그 뒤에 고치면 이전 글이라고 표시한다.
 */
export const EvidenceBundleDemo = () => {
  const c = useLang(content);
  const [bundle, setBundle] = useState(emptyBundle);
  const [errors, setErrors] = useState<Field[]>([]);
  const [attempt, setAttempt] = useState(0);
  const [summary, setSummary] = useState<string | null>(null);
  const [stale, setStale] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [notice, setNotice] = useState('');
  const errorTitle = useRef<HTMLHeadingElement>(null);
  const resetButton = useRef<HTMLButtonElement>(null);
  const cancelButton = useRef<HTMLButtonElement>(null);
  const shown = shownFields(bundle);

  useEffect(() => {
    if (attempt) errorTitle.current?.focus();
  }, [attempt]);

  useEffect(() => {
    if (confirming) cancelButton.current?.focus();
  }, [confirming]);

  const edit = (field: Field, value: string) => {
    // 수동 점검 여부를 바꾸면 칸 구성이 달라지므로, 그 묶음의 이전 오류 표시는 걷는다.
    if (field === 'manual') setErrors(errors.filter((key) => !key.startsWith('manual')));
    setBundle({ ...bundle, [field]: value });
    setNotice('');
    if (summary !== null) setStale(true);
  };

  const tidy = (event: React.FormEvent) => {
    event.preventDefault();
    const missing = missingFields(bundle);
    setErrors(missing);
    if (missing.length) {
      setNotice('');
      setAttempt(attempt + 1);
      return;
    }
    setSummary(summarize(c, bundle));
    setStale(false);
    setNotice(c.done);
  };

  const erase = () => {
    setBundle(emptyBundle);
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

  const need = (field: Field) => (CHOICES.includes(field) ? c.needChoice : c.needText);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <form noValidate onSubmit={tidy} className="flex flex-col gap-md text-xsm">
        {errors.length > 0 && (
          <div className="rounded-sm border border-stroke-error p-md">
            <h3 ref={errorTitle} tabIndex={-1} className="font-semiBold text-text-default">
              {c.errorTitle(errors.length)}
            </h3>
            <ul className="mt-sm list-disc pl-lg">
              {errors.map((field) => (
                <li key={field}>
                  <a
                    href={`#${idOf(field)}`}
                    onClick={(event) => {
                      event.preventDefault();
                      document.getElementById(idOf(field))?.focus();
                    }}
                  >
                    {c.fields[field]}: {need(field)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {GROUPS.map(({ key, fields }) => (
          <fieldset
            key={key}
            className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md"
          >
            <legend className="px-xs font-semiBold text-text-default">{c.groups[key]}</legend>
            {fields
              .filter((field) => shown.includes(field))
              .map((field) => (
                <Entry
                  key={field}
                  id={idOf(field)}
                  label={c.fields[field]}
                  hint={c.hints[field]}
                  error={errors.includes(field) ? need(field) : undefined}
                  value={bundle[field]}
                  onChange={(value) => edit(field, value)}
                  options={CHOICES.includes(field) ? optionsOf(c, field) : undefined}
                  placeholder={c.choose}
                />
              ))}
          </fieldset>
        ))}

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
            aria-labelledby="bundle-confirm"
            className="flex flex-col gap-sm rounded-sm border border-stroke-light p-md"
          >
            <p id="bundle-confirm">{c.confirm}</p>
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
        <section aria-labelledby="bundle-summary" className="flex flex-col gap-sm text-xsm">
          <h3 id="bundle-summary" className="font-semiBold text-text-default">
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
