import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    zoom: 'text-zoom-reflow',
    checklist: 'manual-checklist',
    record: 'record-template',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      zoom: '글자 확대, 리플로, 창 줄이기의 차이',
      checklist: '음소거 버튼의 수동 점검표',
      record: '본 것을 그대로 적는 기록',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      zoom: 'Text resize, reflow, and shrinking the window',
      checklist: 'A manual checklist for the mute button',
      record: 'A record of exactly what was seen',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
