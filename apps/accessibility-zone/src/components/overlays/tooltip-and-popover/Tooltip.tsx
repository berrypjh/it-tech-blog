'use client';

import { useEffect, useId, useState } from 'react';

import { controlClass } from '@/components/widgets/shared/styles';

/**
 * 트리거를 설명하는 짧은 글. 키보드 포커스와 마우스 호버에서 열리고, 내용 위로 포인터를 옮겨도 유지되며, 타이머로 닫히지 않는다.
 * Escape는 열려 있는 동안만 듣고 초점을 옮기지 않는다. 닫은 뒤에는 포인터와 초점이 모두 트리거를 떠나야 다시 열린다.
 * tooltip은 닫혀 있어도 DOM에 남아 트리거의 설명으로 계산된다.
 */
export const Tooltip = ({
  label,
  text,
  onPress,
}: {
  label: string;
  text: string;
  onPress: () => void;
}) => {
  const id = useId();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = !dismissed && (hovered || focused);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDismissed(true);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <span
      className="relative inline-block"
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') setHovered(true);
      }}
      onPointerLeave={() => {
        setHovered(false);
        if (!focused) setDismissed(false);
      }}
    >
      <button
        type="button"
        aria-describedby={id}
        data-dismissed={dismissed}
        onClick={onPress}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) setFocused(true);
        }}
        onBlur={() => {
          setFocused(false);
          if (!hovered) setDismissed(false);
        }}
        className={controlClass}
      >
        {label}
      </button>
      <span
        id={id}
        role="tooltip"
        hidden={!open}
        className="absolute left-0 top-full z-10 w-64 max-w-[70vw] rounded-sm border border-stroke-default bg-background-default p-sm text-xsm text-text-default"
      >
        {text}
      </span>
    </span>
  );
};
