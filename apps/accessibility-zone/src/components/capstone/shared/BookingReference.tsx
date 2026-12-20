'use client';

import { useId } from 'react';

import { RotateCcw } from 'lucide-react';

import { controlClass } from '@/components/widgets/shared/styles';

import { FILTERS, METHODS, type SearchResponse, type SearchView } from './booking-model';
import { BookingFrame, type MethodProps, type PickerProps } from './BookingFrame';

const groupClass = 'flex min-w-0 flex-col gap-xs rounded-sm border border-stroke-light p-md';
const legendClass = 'px-xs font-semiBold text-text-default';
const optionClass = 'inline-flex min-h-[2.75rem] items-center gap-sm';

/** 도착한 응답이 마지막으로 보낸 요청의 것일 때만 목록과 상태를 바꾼다. */
const applyResponse = (view: SearchView, response: SearchResponse): SearchView => {
  if (response.id !== view.latestId) return view;
  return response.ok
    ? { ...view, list: response.list, status: 'ready' }
    : { ...view, status: 'error' };
};

/** 시간대 선택과 회차 목록. 이름이 같은 두 회차를 번호와 시각이 든 보이는 라벨로 구별한다. */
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
          {c.showAll}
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

/** 신청 방식. 값은 뼈대가 들고 있어, 이 단계가 화면에서 사라졌다 돌아와도 남는다. */
const MethodStep = ({ c, method, onChange, error, firstId, errorId }: MethodProps) => {
  const id = useId();
  return (
    <fieldset className={groupClass} aria-describedby={error ? errorId : undefined}>
      <legend className={legendClass}>{c.methodLegend}</legend>
      {METHODS.map((value, index) => (
        <label key={value} className={optionClass}>
          <input
            id={index === 0 ? firstId : undefined}
            type="radio"
            name={`${id}-method`}
            checked={method === value}
            onChange={() => onChange(value)}
          />
          {c.methods[value]}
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

/** BK-23의 참조 구현. 시작 코드(BookingCandidate)와 같은 뼈대 · 문구 · 관찰 지점을 쓴다. */
export const BookingReference = () => (
  <BookingFrame parts={{ applyResponse, SessionPicker, MethodStep }} />
);
