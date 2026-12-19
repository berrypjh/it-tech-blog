import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    tree: 'tree-keys-and-states',
    treePractice: 'tree-practice',
    treegrid: 'treegrid-focus-model',
    treegridPractice: 'treegrid-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      tree: 'tree의 키와 세 가지 상태',
      treePractice: '실습: 펼치고, 고르고, 늦게 오는 자식 다루기',
      treegrid: 'treegrid는 초점 모델부터 정한다',
      treegridPractice: '실습: 셀을 옮기며 행 펼치기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      tree: 'Keys and three states of a tree',
      treePractice: 'Exercise: expand, select, and handle late children',
      treegrid: 'A treegrid starts by deciding its focus model',
      treegridPractice: 'Exercise: expand rows while moving among cells',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
