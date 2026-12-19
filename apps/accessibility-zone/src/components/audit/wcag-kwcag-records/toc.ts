import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    terms: 'verdict-terms',
    contrast: 'contrast-evidence',
    names: 'name-records',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      terms: '판정어와 기록 행 정하기',
      contrast: '대비 4.0:1: 증거가 더해질 때의 판정',
      names: 'EVT-17의 이름을 기준별로 기록하기',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      terms: 'Setting verdict words and the record row',
      contrast: 'Contrast 4.0:1: verdicts as evidence is added',
      names: 'Recording the names of EVT-17 per criterion',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
