import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    names: 'names-for-speech',
    concurrent: 'concurrent-input',
    task: 'final-task',
    record: 'task-record',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      names: '음성으로 부를 수 있는 이름',
      concurrent: '입력 방식을 하나로 묶지 않기',
      task: '최종 과업: 입력 방식을 바꿔도 행사 순서 고치기',
      record: '입력 방식별 기록과 실제 기기 확인',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      names: 'Names that can be spoken',
      concurrent: 'Not tying input to one method',
      task: 'Final task: fix the event order even when the input method changes',
      record: 'A record per input method, and checking on real devices',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
