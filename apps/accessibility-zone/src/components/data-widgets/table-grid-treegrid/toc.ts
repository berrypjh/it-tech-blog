import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    tasks: 'three-tasks',
    table: 'table-for-reading',
    grid: 'grid-for-cell-work',
    hierarchy: 'tree-or-treegrid',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      tasks: '자료가 아니라 작업이 구조를 정한다',
      table: '읽기만 한다면 네이티브 table',
      grid: '셀을 오가며 편집하고 고른다면 grid',
      hierarchy: '계층이 있으면 tree, 열까지 있으면 treegrid',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      tasks: 'The task, not the data, decides the structure',
      table: 'For reading only, the native table',
      grid: 'For moving among cells to edit and select, a grid',
      hierarchy: 'With a hierarchy a tree; with columns too, a treegrid',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
