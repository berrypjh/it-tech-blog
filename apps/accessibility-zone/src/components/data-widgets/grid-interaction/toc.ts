import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    focus: 'one-tab-stop',
    keys: 'grid-keys',
    practice: 'grid-practice',
    state: 'sort-selection-and-ids',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      focus: 'Tab 정지 하나와 활성 셀',
      keys: '이동 키와 편집 키를 나눈다',
      practice: '실습: 옮기고, 고치고, 정렬하고, 지우기',
      state: '정렬 · 선택 · 삭제 뒤에도 같은 행을 가리키기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      focus: 'One Tab stop and the active cell',
      keys: 'Keeping movement keys and editing keys apart',
      practice: 'Exercise: move, correct, sort, and delete',
      state: 'Referring to the same row after sorting, selecting, and deleting',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
