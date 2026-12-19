import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    owners: 'who-owns-what',
    flow: 'change-flow',
    task: 'final-task',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      owners: '제공자와 소비자, 역할별 책임',
      flow: '변경에서 배포 뒤 확인까지',
      task: '최종 과업: S17 음소거 계약을 두 소비 화면에 적용하고 변경 판정하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      owners: 'Provider, consumer, and responsibilities by role',
      flow: 'From change to confirmation after release',
      task: 'Final task: apply the S17 mute contract to two consumer screens and judge a change',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
