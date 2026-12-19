import type { Locale } from '@it-tech-blog/preferences';

import { type RecordContent, RecordForm } from '../../shared/RecordForm';

const content: Record<Locale, RecordContent> = {
  ko: {
    practice: '실습',
    instructions:
      '최종 과업의 세 장면을 기록한 뒤 풀이와 대조하세요. 화면의 관찰 값에서 읽은 것만 실제로 적고, 입력은 어디에도 보내거나 저장하지 않습니다.',
    reveal: '풀이 보기',
    caption: '풀이 (교육 예시)',
    head: ['칸', '기록'],
    labels: [
      '입력 방식 (전 → 후)',
      '과업 단계',
      '실패 단계',
      '기대한 순서와 실제 순서',
      '초점',
      '복구',
      '기기와 미확인',
    ],
    scenes: [
      {
        title: '장면 1: 끌기 취소',
        model: [
          '없음 → 포인터 (마우스 또는 터치)',
          'B를 끌다가 Escape를 누르거나 목록 밖에서 뗌',
          '없음. 취소가 의도한 결과',
          '기대 A, B, C / 실제 A, B, C. 바뀐 횟수 0',
          '끌기 전과 같음. 손잡이는 초점을 받지 않음',
          '필요 없음. 임시 위치만 버려짐',
          '적은 기기와 브라우저. 터치로 끌 때 스크롤과 겹치는지는 미확인',
        ],
      },
      {
        title: '장면 2: 탭으로 아래로',
        model: [
          '포인터 끌기 → 포인터 한 번 누르기',
          '“B 아래로”를 한 번 누름',
          '없음',
          '기대 A, C, B / 실제 A, C, B. 알림 “B, 3개 중 3번째”',
          '누르기 전에 버튼에 초점이 있었다면 같은 버튼에 남음',
          '“B 위로”로 되돌릴 수 있음',
          '음성으로 “B 아래로”를 불렀을 때 눌리는지는 미확인',
        ],
      },
      {
        title: '장면 3: 키보드로 위로',
        model: [
          '포인터 → 외부 키보드',
          'Tab으로 “B 위로”에 가서 Enter',
          '없음',
          '기대 A, B, C / 실제 A, B, C. 알림 “B, 3개 중 2번째”',
          '“B 위로”에 남음. 같은 항목을 이어서 조작할 수 있음',
          '“B 아래로”로 다시 옮길 수 있음',
          '스위치 제어의 스캔 순서, 화면 낭독기의 알림 낭독은 미확인',
        ],
      },
    ],
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Record the three scenes of the final task, then compare with the solution. Write as actual only what you read in the observed values on screen; nothing you type is sent or stored.',
    reveal: 'Show the solution',
    caption: 'Solution (teaching example)',
    head: ['Field', 'Record'],
    labels: [
      'Input method (before → after)',
      'Task step',
      'Failure step',
      'Expected and actual order',
      'Focus',
      'Recovery',
      'Device and not checked',
    ],
    scenes: [
      {
        title: 'Scene 1: canceling a drag',
        model: [
          'None → pointer (mouse or touch)',
          'Dragging B, then pressing Escape or releasing outside the list',
          'None; the cancel is the intended result',
          'Expected A, B, C / actual A, B, C; change count 0',
          'Same as before the drag; the handle takes no focus',
          'Not needed; only the temporary position is discarded',
          'The device and browser you wrote; whether touch dragging clashes with scrolling is not checked',
        ],
      },
      {
        title: 'Scene 2: down by tap',
        model: [
          'Pointer drag → single pointer press',
          'Pressing “Move B down” once',
          'None',
          'Expected A, C, B / actual A, C, B; notice “B, 3 of 3”',
          'If the button had focus before the press, it stays on the same button',
          'Can be put back with “Move B up”',
          'Whether saying “Move B down” by voice presses it is not checked',
        ],
      },
      {
        title: 'Scene 3: up by keyboard',
        model: [
          'Pointer → external keyboard',
          'Tab to “Move B up” and press Enter',
          'None',
          'Expected A, B, C / actual A, B, C; notice “B, 2 of 3”',
          'Stays on “Move B up”; the same item can be operated further',
          'Can be moved again with “Move B down”',
          'The scan order of switch control and a screen reader speaking the notice are not checked',
        ],
      },
    ],
  },
};

/** 15.5 최종 과업의 기록 양식. 입력 방식을 바꾼 세 장면을 같은 일곱 칸으로 적는다. */
export const SwitchRecordDemo = () => <RecordForm content={content} />;
