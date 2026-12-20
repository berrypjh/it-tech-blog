'use client';

import { useId, useState } from 'react';

import { RotateCcw } from 'lucide-react';

import { controlClass } from '@/components/widgets/shared/styles';

import {
  FILTERS,
  type Method,
  METHODS,
  type SearchResponse,
  type SearchView,
} from './booking-model';
import { BookingFrame, type MethodProps, type PickerProps } from './BookingFrame';

/**
 * BK-23의 교육용 시작 코드. 타입과 lint는 통과하지만, 23장 검사 가운데 몇 개가 실패하도록 남겨 둔 곳이 있다.
 * 공개 페이지는 이 파일을 쓰지 않는다. 자기 작업 사본에서 이 파일을 복사해 booking-entry.ts에 연결한 뒤 고친다.
 * 어디가 왜 그런지는 여기에 적지 않았다. 23.1의 계획대로 관찰하고 찾는다.
 */
const groupClass = 'flex min-w-0 flex-col gap-xs rounded-sm border border-stroke-light p-md';
const legendClass = 'px-xs font-semiBold text-text-default';
const optionClass = 'inline-flex min-h-[2.75rem] items-center gap-sm';

const applyResponse = (view: SearchView, response: SearchResponse): SearchView =>
  response.ok ? { ...view, list: response.list, status: 'ready' } : { ...view, status: 'error' };

const SessionPicker = ({ c, view, selected, onFilter, onSelect }: PickerProps) => {
  const id = useId();
  return (
    <>
      <fieldset className={groupClass}>
        <legend className={legendClass}>{c.filterLegend}</legend>
        {FILTERS.map((filter) => (
          <label key={filter} className={optionClass}>
            <input
              type="radio"
              name={`${id}-filter`}
              checked={view.filter === filter}
              onChange={() => onFilter(filter)}
            />
            {c.filters[filter]}
          </label>
        ))}
      </fieldset>
      <div className="flex flex-wrap gap-sm">
        <button type="button" className={controlClass} onClick={() => onFilter('all')}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" className={controlClass} onClick={() => onFilter(view.filter)}>
          {c.reload}
        </button>
      </div>
      {view.status === 'waiting' && <p>{c.waitingList}</p>}
      {view.status === 'error' && <p className="font-semiBold text-text-error">{c.listError}</p>}
      {view.status !== 'error' && view.list.length === 0 && <p>{c.emptyList}</p>}
      {view.status !== 'error' && view.list.length > 0 && (
        <fieldset className={groupClass}>
          <legend className={legendClass}>{c.listLegend}</legend>
          {view.list.map((sessionId) => (
            <label key={sessionId} className={optionClass}>
              <input
                type="radio"
                name={`${id}-session`}
                checked={selected === sessionId}
                onChange={() => onSelect(sessionId)}
              />
              {c.session[sessionId]}
            </label>
          ))}
        </fieldset>
      )}
    </>
  );
};

const MethodStep = ({ c, onChange, error, firstId, errorId }: MethodProps) => {
  const id = useId();
  const [value, setValue] = useState<Method>('');
  return (
    <fieldset className={groupClass} aria-describedby={error ? errorId : undefined}>
      <legend className={legendClass}>{c.methodLegend}</legend>
      {METHODS.map((option, index) => (
        <label key={option} className={optionClass}>
          <input
            id={index === 0 ? firstId : undefined}
            type="radio"
            name={`${id}-method`}
            checked={value === option}
            onChange={() => {
              setValue(option);
              onChange(option);
            }}
          />
          {c.methods[option]}
        </label>
      ))}
      {error && (
        <p id={errorId} className="font-semiBold text-text-error">
          {c.methodError}
        </p>
      )}
    </fieldset>
  );
};

/** 참조 구현(BookingReference)과 같은 뼈대 · 문구 · 관찰 지점을 쓴다. */
export const BookingCandidate = () => (
  <BookingFrame parts={{ applyResponse, SessionPicker, MethodStep }} />
);
