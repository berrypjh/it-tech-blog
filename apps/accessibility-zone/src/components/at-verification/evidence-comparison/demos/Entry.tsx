import { CircleAlert } from 'lucide-react';

import { fieldClass } from '@/components/forms/shared/Field';

type Props = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  /** 주면 선택 상자가 된다. [값, 보이는 글] 순서다. */
  options?: [string, string][];
  /** 선택 상자의 비어 있는 첫 항목. */
  placeholder?: string;
};

/** 보이는 label · 도움말 · 오류를 한 칸에 잇는다. options가 없으면 여러 줄 입력이다. */
export const Entry = ({ id, label, hint, error, value, onChange, options, placeholder }: Props) => {
  const control = {
    id,
    value,
    className: fieldClass,
    'aria-describedby':
      [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined,
    'aria-invalid': error ? ('true' as const) : undefined,
  };

  return (
    <div className="flex min-w-0 flex-col gap-xs text-xsm">
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...control} onChange={(event) => onChange(event.target.value)}>
          <option value="">{placeholder}</option>
          {options.map(([key, text]) => (
            <option key={key} value={key}>
              {text}
            </option>
          ))}
        </select>
      ) : (
        <textarea {...control} rows={2} onChange={(event) => onChange(event.target.value)} />
      )}
      {hint && (
        <p id={`${id}-hint`} className="text-xxsm text-text-light">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="flex items-start gap-xs text-xxsm text-text-error">
          <CircleAlert className="mt-2xs h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
