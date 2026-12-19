'use client';

import { DocTable, PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { TextField } from '@berrypjh/react-ui';

const fields = ['before', 'layers', 'expected', 'actual', 'background', 'remaining'] as const;

const content = {
  ko: {
    practice: '실습',
    instructions:
      '세 장면의 기록을 채운 뒤 풀이와 대조하세요. 입력은 어디에도 보내거나 저장하지 않습니다.',
    labels: {
      before: '직전 위치',
      layers: '열린 층과 닫은 이유',
      expected: '예상 도착지와 이유',
      actual: '실제 activeElement',
      background: '배경 조작',
      remaining: '남은 보조기술 검사',
    },
    reveal: '풀이 보기',
    caption: '풀이 (교육 예시)',
    head: ['칸', '기록'],
    scenes: [
      {
        title: '장면 1: 안쪽 창만 닫기',
        model: {
          before: '수정 창 안의 “이 신청 삭제” 버튼',
          layers: '수정 창 › 삭제 확인. 삭제 확인을 Escape로 닫음',
          expected: '“이 신청 삭제” 버튼. 안쪽 창을 연 요소이고 아직 남아 있다',
          actual: '<button> 이 신청 삭제. 수정 창은 열린 채',
          background: '목록의 버튼은 여전히 눌리지 않음. 수정 창이 아직 모달',
          remaining: '안쪽 창이 닫힌 뒤 바깥 창의 이름이 다시 낭독되는지',
        },
      },
      {
        title: '장면 2: 삭제로 연 버튼이 사라짐',
        model: {
          before: '삭제 확인의 “삭제” 버튼',
          layers: '수정 창 › 삭제 확인. 삭제를 확인해 두 창이 모두 닫힘',
          expected:
            '다음 행의 수정 버튼. 연 버튼이 행과 함께 사라졌다. 다음이 없으면 이전, 비면 “신청 추가”',
          actual: '<button> 다음 행의 신청 수정. 도착 확인은 “예”',
          background: '창이 모두 닫혀 목록을 다시 조작할 수 있음',
          remaining: '행이 사라진 사실과 새 초점 위치가 함께 전달되는지',
        },
      },
      {
        title: '장면 3: 이전 창의 늦은 완료',
        model: {
          before: '다른 행의 수정 창 안, 가상 서버의 성공 응답 버튼',
          layers: '수정 창 하나. 닫힌 것은 없고, 앞서 닫은 창의 저장이 끝남',
          expected: '옮기지 않음. 응답이 지금 창이 보낸 것이 아니다',
          actual: '누른 응답 버튼 그대로. 지금 창도 열린 채',
          background: '목록의 인원은 바뀌었지만 창이 열린 동안에는 조작할 수 없음',
          remaining: '창 뒤에서 바뀐 목록을 닫은 뒤 알 수 있는지',
        },
      },
    ],
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Fill in the records for three scenes, then compare with the solution. Nothing you type is sent or stored.',
    labels: {
      before: 'Position just before',
      layers: 'Open layers and reason for closing',
      expected: 'Expected destination and why',
      actual: 'Actual activeElement',
      background: 'Operating the background',
      remaining: 'Remaining assistive technology checks',
    },
    reveal: 'Show the solution',
    caption: 'Solution (teaching example)',
    head: ['Field', 'Record'],
    scenes: [
      {
        title: 'Scene 1: closing only the inner window',
        model: {
          before: 'The “Delete this application” button in the edit window',
          layers: 'Edit window › Delete confirmation; the confirmation closed with Escape',
          expected:
            'The “Delete this application” button: it opened the inner window and still exists',
          actual: '<button> Delete this application, with the edit window still open',
          background: 'Buttons in the list still cannot be pressed; the edit window is still modal',
          remaining: 'Whether the outer window’s name is spoken again after the inner one closes',
        },
      },
      {
        title: 'Scene 2: the opener is gone after deleting',
        model: {
          before: 'The “Delete” button in the confirmation',
          layers: 'Edit window › Delete confirmation; confirming closed both windows',
          expected:
            'The next row’s edit button: the opener went away with the row. Previous if there is no next, “Add application” if empty',
          actual: '<button> edit button of the next row; arrival check says “Yes”',
          background: 'Every window is closed, so the list can be operated again',
          remaining: 'Whether the removal and the new focus position are conveyed together',
        },
      },
      {
        title: 'Scene 3: a late completion from an earlier window',
        model: {
          before:
            'Inside another row’s edit window, the success response button of the model server',
          layers:
            'One edit window; nothing closed, and a save from the window closed earlier finished',
          expected: 'Not moved: the response was not sent by the current window',
          actual: 'The pressed response button, with the current window still open',
          background:
            'The seats in the list changed, but it cannot be operated while the window is open',
          remaining: 'Whether the change made behind the window can be noticed after closing',
        },
      },
    ],
  },
};

/** 최종 과업의 기록 양식. 장면마다 여섯 칸을 적고 풀이와 대조한다. */
export const ReturnRecordDemo = () => {
  const c = useLang(content);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      {c.scenes.map((scene) => (
        <fieldset
          key={scene.title}
          className="flex flex-col gap-sm rounded-sm border border-stroke-light p-md"
        >
          <legend className="px-xs font-semiBold text-text-default">{scene.title}</legend>
          <div className="grid gap-sm sm:grid-cols-2">
            {fields.map((field) => (
              <TextField
                key={field}
                label={`${scene.title} — ${c.labels[field]}`}
                multiline
                rows={2}
              />
            ))}
          </div>
          <details className="rounded-sm border border-stroke-light p-md text-xsm">
            <summary className="cursor-pointer font-semiBold text-text-default">
              {c.reveal} — {scene.title}
            </summary>
            <DocTable
              caption={`${c.caption} — ${scene.title}`}
              head={c.head}
              rows={fields.map((field) => [c.labels[field], scene.model[field]])}
            />
          </details>
        </fieldset>
      ))}
    </PracticeFrame>
  );
};
