'use client';

import { useId, useState } from 'react';

import { cx } from '@berrypjh/react-ui';
import { Check } from 'lucide-react';

import type { ListMove, ListOption } from '@/components/keyboard/shared/optionList';

import { entryId, idAfterMove, idByCharacter } from '../multiList';

const moves: Record<string, ListMove> = {
  ArrowDown: 'next',
  ArrowUp: 'previous',
  Home: 'first',
  End: 'last',
};

/**
 * roving tabindex 방식의 다중 선택 listbox. DOM 포커스가 실제로 option에 있고, Tab은 목록에 한 번만 멈춘다.
 * 이동은 선택을 바꾸지 않고, Space와 누르기만 그 항목 하나를 켜고 끈다.
 */
export const MultiListbox = ({
  label,
  options,
  selectedIds,
  onToggle,
}: {
  label: string;
  options: ListOption[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}) => {
  const baseId = useId();
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const inside = options.some((option) => option.id === focusedId);
  const stopId = inside ? focusedId : entryId(options, selectedIds);
  const focusOption = (id: string | null) => {
    if (id) document.getElementById(`${baseId}-${id}`)?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.nativeEvent.isComposing) return;
    const { key } = event;
    const move = moves[key];
    if (move && !event.shiftKey) {
      event.preventDefault();
      focusOption(idAfterMove(options, focusedId, move));
    } else if (key === ' ') {
      event.preventDefault();
      if (focusedId) onToggle(focusedId);
    } else if (key.length === 1) {
      const match = idByCharacter(options, focusedId, key);
      if (!match) return;
      event.preventDefault();
      focusOption(match);
    }
  };

  return (
    <div
      role="listbox"
      aria-label={label}
      aria-multiselectable="true"
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && document.hasFocus())
          setFocusedId(null);
      }}
      style={{ maxHeight: '12rem' }}
      className="flex flex-col gap-xs overflow-y-auto rounded-sm border border-stroke-light p-sm text-xsm"
    >
      {options.map((option) => {
        const selected = selectedIds.includes(option.id);
        return (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events -- 키보드는 listbox가 처리한다
          <div
            key={option.id}
            id={`${baseId}-${option.id}`}
            role="option"
            aria-selected={selected}
            tabIndex={option.id === stopId ? 0 : -1}
            onFocus={() => setFocusedId(option.id)}
            onClick={() => {
              focusOption(option.id);
              onToggle(option.id);
            }}
            className={cx(
              'flex shrink-0 cursor-pointer items-center gap-sm rounded-xs px-sm py-xs',
              selected && 'bg-[var(--ds-background-selected)] font-semiBold',
            )}
          >
            <Check
              className={cx('h-4 w-4 shrink-0', !selected && 'invisible')}
              aria-hidden="true"
            />
            {option.label}
          </div>
        );
      })}
    </div>
  );
};
