import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    rules: 'return-rules',
    stale: 'late-completion',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      rules: '돌아갈 자리는 닫힌 이유가 정한다',
      stale: '늦게 끝난 작업은 지금 창을 건드리지 않는다',
      task: '최종 과업: 신청 목록에서 작업 위치 회복하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      rules: 'The reason for closing decides where to return',
      stale: 'Work that finishes late leaves the current window alone',
      task: 'Final task: recovering the working position in an application list',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
