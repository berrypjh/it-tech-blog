import type { Locale } from '@it-tech-blog/preferences';

import { type RecordContent, RecordForm } from '../../shared/RecordForm';

const content: Record<Locale, RecordContent> = {
  ko: {
    practice: '실습',
    instructions:
      '두 장면의 기록을 채운 뒤 풀이와 대조하세요. 가상의 장면이고, 입력은 어디에도 보내거나 저장하지 않습니다.',
    reveal: '풀이 보기',
    caption: '풀이 (교육 예시)',
    head: ['칸', '기록'],
    labels: ['화면', '렌더러', '실제 입력', '운영체제 · 보조기술', '검증한 것', '미검증'],
    scenes: [
      {
        title: '장면 1: 창을 360px로 줄여 마우스로 B를 끌어 옮김',
        model: [
          '폭 360 CSS px로 줄인 데스크톱 브라우저 창',
          '데스크톱 브라우저의 엔진 (이름과 판을 적음)',
          '마우스',
          '데스크톱 운영체제, 보조기술 없음',
          '좁은 폭에서 끌기로 순서가 A, C, B가 되는 것',
          '터치, 가상 키보드, 모바일 화면 낭독기, 웹뷰, 네이티브 화면',
        ],
      },
      {
        title: '장면 2: 휴대전화 브라우저에서 “B 아래로”를 탭',
        model: [
          '휴대전화 화면, 세로 방향',
          '그 휴대전화의 브라우저 엔진 (이름과 판을 적음)',
          '터치',
          '모바일 운영체제 (판을 적음), 화면 낭독기 끔',
          '그 조합에서 탭 한 번으로 순서가 A, C, B가 되는 것',
          '화면 낭독기를 켠 상태, 가로 방향, 다른 브라우저, 웹뷰',
        ],
      },
    ],
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Fill in the records for two scenes, then compare with the solution. The scenes are fictional, and nothing you type is sent or stored.',
    reveal: 'Show the solution',
    caption: 'Solution (teaching example)',
    head: ['Field', 'Record'],
    labels: [
      'Screen',
      'Renderer',
      'Real input',
      'OS · assistive technology',
      'Checked',
      'Not checked',
    ],
    scenes: [
      {
        title: 'Scene 1: dragging B with a mouse in a window narrowed to 360px',
        model: [
          'A desktop browser window narrowed to 360 CSS px wide',
          'The desktop browser’s engine (write its name and version)',
          'Mouse',
          'Desktop OS, no assistive technology',
          'That dragging at a narrow width makes the order A, C, B',
          'Touch, the virtual keyboard, a mobile screen reader, web views, native screens',
        ],
      },
      {
        title: 'Scene 2: tapping “Move B down” in a phone browser',
        model: [
          'A phone screen in portrait',
          'That phone’s browser engine (write its name and version)',
          'Touch',
          'Mobile OS (write its version), screen reader off',
          'That one tap makes the order A, C, B in that combination',
          'With the screen reader on, landscape, other browsers, web views',
        ],
      },
    ],
  },
};

/** 15.1의 기록 실습. 같은 과업을 두 환경에서 확인했을 때 무엇이 검증되고 무엇이 남는지 적는다. */
export const ScopeRecordDemo = () => <RecordForm content={content} />;
