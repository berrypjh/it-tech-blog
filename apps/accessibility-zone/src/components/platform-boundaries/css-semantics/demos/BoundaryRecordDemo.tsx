import type { Locale } from '@it-tech-blog/preferences';

import { type RecordContent, RecordForm } from '@/components/input-modes/shared/RecordForm';

const content: Record<Locale, RecordContent> = {
  ko: {
    practice: '실습',
    instructions:
      '두 사례를 같은 칸으로 진단해 적은 뒤 풀이와 대조하세요. 제보에 적힌 것과 직접 확인한 것을 구별하고, 입력은 어디에도 보내거나 저장하지 않습니다.',
    reveal: '풀이 보기',
    caption: '풀이 (교육 예시)',
    head: ['칸', '기록'],
    labels: [
      '대상과 실패 단계',
      '관찰과 가설',
      '추가로 모을 증거',
      '즉시 가능한 우회',
      '조치 주체',
      '재검사 조건',
      '배제할 다른 원인',
    ],
    scenes: [
      {
        title: '사례 1: 발행본에서 사라진 대체 텍스트',
        model: [
          'S17 공지의 표지 이미지. 편집이 아니라 발행(저장과 출력) 단계',
          '관찰: 미리보기에는 alt가 있고 발행 HTML에는 alt 속성이 없음. 가설: 발행 때의 정제 규칙이 alt를 허용하지 않음',
          '같은 입력을 다시 발행해 저장된 HTML을 직접 읽기. 정제 허용 목록 확인. 다른 이미지에서도 같은지',
          '입구 위치를 본문 문장으로 함께 적기',
          '발행 변환을 가진 쪽(서버나 편집기 설정). 작성자가 고칠 수 있는 일이 아님',
          '발행 HTML에 작성자가 적은 alt가 남고, 다시 편집해도 값이 그대로이며, 장식 이미지의 빈 alt도 유지됨',
          '작성자가 쓰임을 장식으로 골랐을 가능성. 발행본에 입구 문장이 있는지와 alt가 빈 값인지 없는지로 가림',
        ],
      },
      {
        title: '사례 2: 프레임 안 경로를 읽을 수 없다는 제보',
        model: [
          'S17 행사장 경로 프레임. 프레임에 들어간 뒤 안쪽 내용을 읽는 단계',
          '관찰: iframe의 title은 있음. 안쪽은 제보뿐이고 직접 확인하지 못함. 가설: 안쪽 문서의 조작에 이름이 없거나 키보드로 펼칠 수 없음',
          '제보자의 브라우저 · 보조기술 · 버전과 절차. 같은 프레임을 직접 Tab으로 들어가 펼쳐 보기. 브라우저 도구에서 프레임을 골라 이름 확인',
          '본문의 글로 된 같은 경로와, 프레임을 건너뛰는 링크',
          '아직 정하지 않음. 안쪽 문서를 우리가 쓰면 우리, 공급자가 쓰면 공급자에게 재현 기록을 보냄',
          '같은 조합에서 프레임에 들어가 경로 세 단계를 읽고 나올 수 있고, 본문의 대체 경로가 같은 내용임',
          '프레임이 아니라 제보자의 설정이나 조작법 차이일 가능성. 다른 조합 하나에서 같은 절차를 해 보아 가림',
        ],
      },
    ],
  },
  en: {
    practice: 'Exercise',
    instructions:
      'Diagnose the two cases in the same cells, then compare with the solution. Tell what the report says from what you checked yourself; nothing you type is sent or stored.',
    reveal: 'Show the solution',
    caption: 'Solution (teaching example)',
    head: ['Cell', 'Record'],
    labels: [
      'Target and failing step',
      'Observation and hypothesis',
      'More evidence to collect',
      'Immediate workaround',
      'Who acts',
      'Retest condition',
      'Another cause to rule out',
    ],
    scenes: [
      {
        title: 'Case 1: the text alternative missing from the published copy',
        model: [
          'The sign image in the S17 notice. Not editing but the publish step (save and output)',
          'Observation: the preview has alt and the published HTML has no alt attribute. Hypothesis: the sanitizing rule at publish does not allow alt',
          'Publish the same input again and read the saved HTML yourself. Check the sanitizing allowlist. See whether other images behave the same',
          'Also write the entrance location as a sentence in the body',
          'Whoever owns the publishing conversion (the server or editor settings). Not something the author can fix',
          'The published HTML keeps the alt the author wrote, the value stays after editing again, and an empty alt on a decorative image is kept too',
          'The author may have chosen decoration. Tell by whether the published copy has the entrance sentence and whether alt is empty or absent',
        ],
      },
      {
        title: 'Case 2: a report that the route inside the frame cannot be read',
        model: [
          'The S17 venue route frame. The step of reading the inner content after entering the frame',
          'Observation: the iframe has a title. The inside is only reported, not checked. Hypothesis: an inner control has no name or cannot be expanded by keyboard',
          'The reporter’s browser, assistive technology, versions, and steps. Tab into the same frame yourself and expand it. Select the frame in browser tools and check the names',
          'The same route in text in the page body, and the link that skips the frame',
          'Not decided yet. We act if we write the inner document; if a supplier writes it, send them the reproduction record',
          'In the same combination, you can enter the frame, read the three route steps, and leave, and the fallback route in the body has the same content',
          'It may be the reporter’s settings or way of operating rather than the frame. Tell by doing the same steps in one other combination',
        ],
      },
    ],
  },
};

/** 17.4 최종 과업의 진단 기록 양식. 두 고정 사례를 같은 칸으로 적고 풀이와 대조한다. */
export const BoundaryRecordDemo = () => <RecordForm content={content} />;
