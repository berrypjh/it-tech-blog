'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { useLocale } from '@it-tech-blog/preferences';
import { PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { ObservedPanel } from '@/components/keyboard/shared/ObservedPanel';
import { useActiveElement } from '@/components/keyboard/shared/useActiveElement';
import { controlClass } from '@/components/widgets/shared/styles';

import { type City, initialCity, searchCities } from '../cities';

type Phase = 'idle' | 'loading' | 'results' | 'empty' | 'error';
type Request = { id: number; query: string; answered: boolean };

const content = {
  ko: {
    practice: '실습',
    instructions:
      '“행사 도시” 칸의 글자를 지우고 “서”(A)를 넣은 뒤 “울”을 이어 넣어 “서울”(B)로 만드세요. 칸 위의 가상 서버에서 “서울” 요청에 먼저, “서” 요청에 나중에 성공 응답을 보냅니다. 그다음 Escape, 아래 화살표로 다시 검색, Enter로 확정을 해 봅니다. 한글로 치면 조합 중간 글자의 요청도 생기므로 번호가 아니라 검색어로 고르세요. 가상 서버의 버튼으로 초점을 옮기는 것은 자리를 떠난 것으로 치지 않습니다.',
    label: '행사 도시',
    hint: '글자를 넣으면 후보를 찾습니다. 화살표로 가리키고 Enter로 확정합니다.',
    popup: '도시 후보',
    current: '(현재 값)',
    committed: (name: string) => `확정한 도시: ${name}`,
    status: {
      idle: () => '',
      loading: (q: string) => `“${q}” 후보를 찾는 중`,
      results: (q: string, n: number) => `“${q}” 후보 ${n}곳`,
      empty: (q: string) => `“${q}”에 맞는 도시가 없습니다.`,
      error: (q: string) => `“${q}” 후보를 가져오지 못했습니다. 다시 검색할 수 있습니다.`,
    },
    retry: '다시 검색',
    reset: '처음 상태로',
    server: '가상 서버: 받은 검색',
    noRequests: '받은 검색이 없습니다.',
    request: (id: number, q: string) => `#${id} “${q}”`,
    waiting: '현재 요청',
    stale: '지난 요청',
    answered: '응답 보냄',
    success: (id: number, q: string) => `#${id} “${q}” 성공 응답`,
    failure: (id: number, q: string) => `#${id} “${q}” 실패 응답`,
    observed: '페이지가 읽은 DOM과 상태',
    value: '입력 칸의 value',
    expanded: 'aria-expanded',
    reference: 'aria-activedescendant',
    referred: '그 ID가 가리키는 요소의 글자',
    visible: '보이는 후보',
    selected: 'aria-selected="true"인 후보',
    committedRow: '확정한 값',
    currentRow: '현재 요청',
    ignored: '무시한 응답',
    count: (n: number) => `${n}건`,
    focus: 'document.activeElement',
    none: '없음',
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Clear the “Event city” field, type “Se” (A), then continue typing to make it “Seoul” (B). In the simulated server above the field, send a success response to the “Seoul” request first and to the “Se” request later. Then try Escape, searching again with Down Arrow, and committing with Enter. Pick requests by their search text, not by number. Moving focus to the simulated server’s buttons does not count as leaving the field.',
    label: 'Event city',
    hint: 'Typing finds suggestions. Point with the arrow keys and commit with Enter.',
    popup: 'City suggestions',
    current: '(current value)',
    committed: (name: string) => `Committed city: ${name}`,
    status: {
      idle: () => '',
      loading: (q: string) => `Finding suggestions for “${q}”`,
      results: (q: string, n: number) => `${n} suggestions for “${q}”`,
      empty: (q: string) => `No city matches “${q}”.`,
      error: (q: string) => `Could not get suggestions for “${q}”. You can search again.`,
    },
    retry: 'Search again',
    reset: 'Reset',
    server: 'Simulated server: searches received',
    noRequests: 'No searches received.',
    request: (id: number, q: string) => `#${id} “${q}”`,
    waiting: 'Current request',
    stale: 'Past request',
    answered: 'Response sent',
    success: (id: number, q: string) => `#${id} “${q}” success response`,
    failure: (id: number, q: string) => `#${id} “${q}” failure response`,
    observed: 'DOM and state the page read',
    value: 'value of the input',
    expanded: 'aria-expanded',
    reference: 'aria-activedescendant',
    referred: 'Text of the element that ID refers to',
    visible: 'Visible suggestions',
    selected: 'Suggestions with aria-selected="true"',
    committedRow: 'Committed value',
    currentRow: 'Current request',
    ignored: 'Responses ignored',
    count: (n: number) => String(n),
    focus: 'document.activeElement',
    none: 'None',
  },
};

type Read = {
  value: string;
  expanded: string;
  reference: string;
  referred: string;
  visible: string;
  selected: string;
};

const emptyRead: Read = {
  value: '',
  expanded: '',
  reference: '',
  referred: '',
  visible: '',
  selected: '',
};

/** 포인터로 누를 때 입력 칸이 초점을 잃지 않게 한다. 초점을 잃으면 자리를 떠난 것으로 처리되어 선택이 사라진다. */
const keepFocus = (event: React.MouseEvent) => event.preventDefault();

/**
 * 편집할 수 있고 목록에서 고른 값만 확정하는 combobox. DOM 포커스는 입력 칸에 두고 후보는 ID로 가리킨다.
 * 후보는 가상 서버가 주고 응답은 사람이 버튼으로 보낸다. 현재 요청의 응답만 후보를 바꾼다.
 */
export const CityComboboxDemo = () => {
  const c = useLang(content);
  const { locale } = useLocale();
  const baseId = useId();
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const composed = useRef(false);
  const [committed, setCommitted] = useState(() => initialCity(locale));
  const [text, setText] = useState(committed.name);
  const [options, setOptions] = useState<City[]>([]);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [query, setQuery] = useState('');
  const [currentId, setCurrentId] = useState<number | null>(null);
  const [requests, setRequests] = useState<Request[]>([]);
  const [ignored, setIgnored] = useState(0);
  const [focus, refresh] = useActiveElement();
  const [read, setRead] = useState<Read>(emptyRead);
  const listId = `${baseId}-list`;
  const domId = (id: string) => `${baseId}-${id}`;
  const active = open ? options.find((city) => city.id === activeId) : undefined;

  useEffect(() => {
    if (active)
      document.getElementById(`${baseId}-${active.id}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, baseId]);

  useEffect(() => {
    const field = input.current;
    const el = box.current;
    if (!field || !el) return;
    const reference = field.getAttribute('aria-activedescendant') ?? '';
    const texts = (selector: string) =>
      [...el.querySelectorAll(selector)].map((option) => option.textContent).join(', ');
    setRead({
      value: field.value,
      expanded: field.getAttribute('aria-expanded') ?? '',
      reference,
      referred: (reference && document.getElementById(reference)?.textContent) || '',
      visible: texts('[role="listbox"]:not([hidden]) [role="option"]'),
      selected: texts('[role="listbox"]:not([hidden]) [role="option"][aria-selected="true"]'),
    });
    refresh();
  }, [text, options, open, activeId, committed, refresh]);

  const request = (value: string) => {
    const id = nextId.current++;
    setRequests((all) => [...all, { id, query: value, answered: false }]);
    setCurrentId(id);
    setQuery(value);
    setPhase('loading');
  };

  /** 후보를 버리고 닫는다. 진행 중인 요청도 현재 요청에서 빼므로 늦은 응답이 목록을 다시 열지 못한다. */
  const cancel = () => {
    setCurrentId(null);
    setPhase('idle');
    setOptions([]);
    setOpen(false);
    setActiveId(null);
  };

  const commit = (city: City) => {
    setCommitted(city);
    setText(city.name);
    cancel();
    input.current?.focus();
  };

  const edit = (value: string) => {
    setText(value);
    setActiveId(null);
    if (value.trim()) request(value);
    else cancel();
  };

  const respond = (target: Request, kind: 'success' | 'failure') => {
    if (target.answered) return;
    setRequests((all) => all.map((r) => (r.id === target.id ? { ...r, answered: true } : r)));
    if (target.id !== currentId) {
      setIgnored(ignored + 1);
      return;
    }
    const found = kind === 'success' ? searchCities(locale, target.query) : [];
    setCurrentId(null);
    setActiveId(null);
    setOptions(found);
    setOpen(found.length > 0);
    setPhase(kind === 'failure' ? 'error' : found.length ? 'results' : 'empty');
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing || composed.current) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const { key } = event;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        if (key === 'ArrowDown' && text.trim() && currentId === null) request(text);
        return;
      }
      // 새 검색의 응답을 기다리는 동안에는 지난 검색의 후보를 가리키지 않는다.
      if (currentId !== null) return;
      const index = options.findIndex((city) => city.id === activeId);
      const last = options.length - 1;
      const next =
        key === 'ArrowDown' ? Math.min(index + 1, last) : index < 0 ? last : Math.max(index - 1, 0);
      setActiveId(options[next].id);
    } else if (key === 'Enter' && active) {
      event.preventDefault();
      commit(active);
    } else if (key === 'Escape' && (open || currentId !== null)) {
      event.preventDefault();
      cancel();
    }
  };

  const reset = () => {
    const city = initialCity(locale);
    nextId.current = 1;
    setCommitted(city);
    setText(city.name);
    setRequests([]);
    setIgnored(0);
    cancel();
  };

  const message = c.status[phase](query, options.length);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      <div
        ref={box}
        className="flex flex-col gap-md"
        onBlur={(event) => {
          composed.current = false;
          if (event.currentTarget.contains(event.relatedTarget) || !document.hasFocus()) return;
          setText(committed.name);
          cancel();
        }}
      >
        <section
          aria-label={c.server}
          className="flex flex-col gap-sm rounded-sm border border-dashed border-stroke-default p-md text-xsm"
        >
          <p className="font-semiBold text-text-default">{c.server}</p>
          {requests.length === 0 && <p>{c.noRequests}</p>}
          <ul className="flex flex-col gap-sm">
            {requests.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-sm">
                <span>
                  {c.request(r.id, r.query)} ·{' '}
                  {r.answered ? c.answered : r.id === currentId ? c.waiting : c.stale}
                </span>
                {(['success', 'failure'] as const).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    aria-disabled={r.answered ? true : undefined}
                    onMouseDown={keepFocus}
                    onClick={() => respond(r, kind)}
                    className={cx(controlClass, r.answered && 'opacity-60')}
                  >
                    {c[kind](r.id, r.query)}
                  </button>
                ))}
              </li>
            ))}
          </ul>
        </section>
        <div className="flex flex-col gap-xs text-xsm">
          <label htmlFor={`${baseId}-input`}>{c.label}</label>
          <input
            id={`${baseId}-input`}
            ref={input}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={active ? domId(active.id) : undefined}
            aria-describedby={`${baseId}-hint`}
            autoComplete="off"
            value={text}
            onChange={(event) => edit(event.target.value)}
            onKeyDown={onKeyDown}
            onCompositionEnd={() => (composed.current = true)}
            onKeyUp={() => (composed.current = false)}
            onBlur={() => (composed.current = false)}
            className="w-full max-w-xs rounded-sm border border-stroke-light bg-background-surface px-md py-sm"
          />
          <p id={`${baseId}-hint`} className="text-text-light">
            {c.hint}
          </p>
          <div
            id={listId}
            role="listbox"
            aria-label={c.popup}
            tabIndex={-1}
            hidden={!open}
            style={{ maxHeight: '10rem' }}
            className="w-full max-w-xs overflow-y-auto rounded-sm border border-stroke-default bg-background-surface p-xs"
          >
            {options.map((city) => (
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- 키보드는 입력 칸이 처리한다
              <div
                key={city.id}
                id={domId(city.id)}
                role="option"
                aria-selected={city.id === active?.id}
                tabIndex={-1}
                onMouseDown={keepFocus}
                onClick={() => commit(city)}
                className={cx(
                  'cursor-pointer rounded-xs px-sm py-xs',
                  city.id === active?.id &&
                    'bg-[var(--ds-background-selected)] font-semiBold outline outline-2 -outline-offset-2 outline-[var(--ds-border-primary-color)]',
                )}
              >
                {city.name}
                {city.id === committed.id && ` ${c.current}`}
              </div>
            ))}
          </div>
          <p role="status">{message}</p>
          {phase === 'error' && (
            <div>
              <button
                type="button"
                onMouseDown={keepFocus}
                onClick={() => {
                  input.current?.focus();
                  request(text);
                }}
                className={controlClass}
              >
                {c.retry}
              </button>
            </div>
          )}
        </div>
        <p className="text-xsm">{c.committed(committed.name)}</p>
      </div>
      <div>
        <button type="button" onClick={reset} className={controlClass}>
          {c.reset}
        </button>
      </div>
      <ObservedPanel
        title={c.observed}
        rows={[
          [c.value, read.value || c.none],
          [c.expanded, <code key="e">{read.expanded}</code>],
          [c.reference, <code key="r">{read.reference || c.none}</code>],
          [c.referred, read.referred || c.none],
          [c.visible, read.visible || c.none],
          [c.selected, read.selected || c.none],
          [c.committedRow, committed.name],
          [c.currentRow, currentId === null ? c.none : `#${currentId}`],
          [c.ignored, c.count(ignored)],
          [c.focus, <code key="f">{focus}</code>],
        ]}
      />
    </PracticeFrame>
  );
};
