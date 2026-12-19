import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    size: 'size-and-exceptions',
    spacing: 'spacing-exception',
    cancel: 'pointer-cancellation',
    practice: 'cancel-practice',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      size: '목표 크기와 다섯 가지 예외',
      spacing: '간격 예외를 원으로 판정하기',
      cancel: '누를 때가 아니라 뗄 때 실행하기',
      practice: '눌렀다가 취소해 보기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      size: 'Target size and its five exceptions',
      spacing: 'Judging the spacing exception with circles',
      cancel: 'Running on release, not on press',
      practice: 'Pressing and canceling',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
