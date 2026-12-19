import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    report: 'one-report',
    dimensions: 'two-dimensions',
    predict: 'predict-misses',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      report: '한 제보, 여섯 가지 질문',
      dimensions: 'DOM을 읽는가, 실제 브라우저인가',
      predict: '두 결함에서 놓치는 도구 예상하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      report: 'One report, six questions',
      dimensions: 'Does it read the DOM, is it a real browser',
      predict: 'Predicting which tool misses two defects',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
