import { controlClass } from '@/components/widgets/shared/styles';

type Props = {
  id: string;
  /** 보이는 글자이자 접근 가능한 이름. 두 상태에서 같다. */
  label: string;
  pressed: boolean;
  onPressedChange: (next: boolean) => void;
  /** 잠시 쓸 수 없는 상태. 초점을 잃지 않도록 disabled 대신 aria-disabled로 알리고 누름은 무시한다. */
  unavailable?: boolean;
  /** 버튼 옆에 보이는 설명. 버튼의 설명으로도 이어진다. */
  description: string;
  /** 설명이 오류일 때. */
  invalid?: boolean;
};

/**
 * 이 존 안의 작은 토글 예제. 공개 컴포넌트가 아니다.
 * 네이티브 button의 click 한 경로만 쓰고, 이름 · 역할 · 눌림 상태를 밖에서 덮을 수 있는 prop 전개를 받지 않는다.
 */
export const MuteControl = ({
  id,
  label,
  pressed,
  onPressedChange,
  unavailable = false,
  description,
  invalid = false,
}: Props) => (
  <div className="flex min-w-0 flex-wrap items-center gap-sm">
    <button
      id={id}
      type="button"
      aria-pressed={pressed}
      aria-disabled={unavailable || undefined}
      aria-describedby={`${id}-description`}
      onClick={() => {
        if (!unavailable) onPressedChange(!pressed);
      }}
      className={`${controlClass} min-h-[2.75rem] aria-disabled:text-text-light`}
    >
      {label}
    </button>
    <p
      id={`${id}-description`}
      className={`min-w-0 break-words text-xsm ${invalid ? 'text-text-error' : 'text-text-default'}`}
    >
      {description}
    </p>
  </div>
);
