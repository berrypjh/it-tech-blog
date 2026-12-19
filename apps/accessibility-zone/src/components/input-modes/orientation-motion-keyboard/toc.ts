import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    orientation: 'orientation-and-motion',
    zoom: 'zoom-and-viewport',
    practice: 'narrow-form-practice',
    manual: 'device-procedure',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      orientation: '화면 방향과 동작 입력',
      zoom: '확대와 가상 키보드에서 읽을 수 있는 값',
      practice: '좁은 폼에서 입력 · 오류 수정 · 완료',
      manual: '실제 기기에서 확인하는 절차',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      orientation: 'Display orientation and motion input',
      zoom: 'Values you can read under zoom and a virtual keyboard',
      practice: 'Entry, error correction, and completion in a narrow form',
      manual: 'A procedure for checking on a real device',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
