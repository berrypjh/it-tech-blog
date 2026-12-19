import {
  findByCharacter,
  type ListMove,
  type ListOption,
  moveActive,
} from '@/components/keyboard/shared/optionList';

/** 다중 선택 목록의 자료. 선택은 보이는 목록이 아니라 자료에 속하므로 걸러서 가려도 남는다. */
export type MultiState = { options: ListOption[]; selectedIds: string[] };

export const toggleSelected = (state: MultiState, id: string): MultiState => ({
  ...state,
  selectedIds: state.selectedIds.includes(id)
    ? state.selectedIds.filter((selected) => selected !== id)
    : [...state.selectedIds, id],
});

/** 선택한 항목을 자료에서 지운다. 없어진 항목의 선택은 함께 풀린다. */
export const removeSelected = (state: MultiState): MultiState => ({
  options: state.options.filter((option) => !state.selectedIds.includes(option.id)),
  selectedIds: [],
});

/** 이름에 그 글자가 들어 있는 항목만 남긴다. 빈 검색어는 모두 보여 준다. */
export const visibleOptions = (options: ListOption[], query: string) => {
  const wanted = query.trim().toLocaleLowerCase();
  return wanted
    ? options.filter((option) => option.label.toLocaleLowerCase().includes(wanted))
    : options;
};

/** 밖에서 들어올 때 Tab이 멈출 항목: APG Listbox대로 첫 선택 항목, 없으면 첫 항목. */
export const entryId = (visible: ListOption[], selectedIds: string[]) =>
  (visible.find((option) => selectedIds.includes(option.id)) ?? visible[0])?.id ?? null;

/** 07.5와 같은 이동 규칙을 쓴다. 끝에서 돌아가지 않고 멈춘다. */
export const idAfterMove = (visible: ListOption[], activeId: string | null, move: ListMove) =>
  moveActive({ options: visible, activeId, selectedId: null }, move).activeId;

export const idByCharacter = (visible: ListOption[], activeId: string | null, character: string) =>
  findByCharacter({ options: visible, activeId, selectedId: null }, character);
