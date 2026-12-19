import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 가상의 행사 S17의 준비물 공지를 쓰고, 발행된 공지를 읽는 것입니다. 글을 쓰는 사람과 읽는 사람이 다르고, 둘 다 접근성이 필요합니다. 작성 도구 접근성 지침(ATAG) 2.0은 이것을 두 부분으로 나눕니다.',
    caption: 'ATAG 2.0의 두 부분',
    head: ['부분', '묻는 것', '이 글의 편집기에서'],
    rows: [
      [
        'Part A: 작성 도구의 사용자 인터페이스를 접근 가능하게',
        '장애가 있는 작성자가 이 도구로 글을 쓸 수 있는가',
        '보이는 라벨, 키보드로 끝나는 흐름, 오류에서 칸으로 돌아가기, 편집할 이미지의 설명',
      ],
      [
        'Part B: 접근 가능한 콘텐츠의 생산을 지원',
        '이 도구가 접근 가능한 결과물을 만들도록 돕는가',
        '대체 텍스트를 고칠 수 있음, 빠졌을 때 알려 줌, 발행과 다시 편집에서 정보를 보존함',
      ],
    ],
    predict:
      '먼저 예상해 보세요. 편집 화면의 모든 입력에 라벨이 있고 키보드로 다 쓸 수 있다면, 그 편집기로 발행한 공지도 접근 가능할까요?',
    answer:
      '그렇다고 할 수 없습니다. Part A를 만족해도 발행된 글에 제목 요소가 없거나 이미지의 대체 텍스트가 사라질 수 있습니다. 반대로 결과물은 좋아도 편집 화면을 키보드로 쓸 수 없으면 일부 작성자는 글을 올리지 못합니다. 두 부분을 따로 확인합니다.',
    detailCaption: 'Part B에서 이 글이 다루는 성공 기준',
    detailHead: ['성공 기준', '내용', '실습에서 보는 곳'],
    detail: [
      [
        'B.2.3.1 대체 콘텐츠를 편집할 수 있음',
        '작성자가 비텍스트 콘텐츠에 프로그램으로 연결된 텍스트 대안을 고칠 수 있음',
        '“대체 텍스트” 칸',
      ],
      [
        'B.2.3.2 텍스트 대안의 자동 수정',
        '도구가 제안한 수정은 작성자가 받아들이거나 고치거나 거부할 수 있어야 함',
        '“설명 제안 넣기”는 칸에 넣기만 하고 작성자가 고칠 수 있음',
      ],
      [
        'B.1.2.4 비텍스트 콘텐츠의 텍스트 대안 보존',
        '도구가 텍스트 대안을 보존함',
        '발행하고 다시 편집해도 대체 텍스트가 남는지',
      ],
    ],
    calloutTitle: 'ATAG 2.0은 WCAG 2.0을 가리킵니다',
    callout:
      'ATAG 2.0은 2015년 권고이고 본문에서 WCAG 2.0을 참조합니다. 이 글은 두 부분으로 나누는 관점과 위 성공 기준의 취지를 빌려 씁니다. 이 실습으로 특정 CMS나 편집기가 ATAG에 적합하다고 말할 수 없습니다.',
  },
  en: {
    intro:
      'The task is to write the what-to-bring notice for the fictional event S17 and to read the published notice. The writer and the reader are different people, and both need accessibility. The Authoring Tool Accessibility Guidelines (ATAG) 2.0 split this into two parts.',
    caption: 'The two parts of ATAG 2.0',
    head: ['Part', 'What it asks', 'In this page’s editor'],
    rows: [
      [
        'Part A: Make the authoring tool user interface accessible',
        'Can an author with a disability write with this tool',
        'Visible labels, a flow that completes by keyboard, going back to the field from an error, a description of the image being edited',
      ],
      [
        'Part B: Support the production of accessible content',
        'Does the tool help produce accessible output',
        'The text alternative can be edited, a missing one is pointed out, and information is preserved through publish and edit again',
      ],
    ],
    predict:
      'Predict first. If every input on the editing screen has a label and everything works by keyboard, is a notice published with that editor accessible too?',
    answer:
      'You cannot say so. Even with Part A met, the published post may have no heading element or lose the image’s text alternative. Conversely, good output does not help authors who cannot use the editing screen by keyboard to post at all. Check the two parts separately.',
    detailCaption: 'Part B success criteria this page touches',
    detailHead: ['Success criterion', 'What it says', 'Where the exercise shows it'],
    detail: [
      [
        'B.2.3.1 Alternative Content is Editable',
        'Authors are able to modify programmatically associated text alternatives for non-text content',
        'The “Text alternative” field',
      ],
      [
        'B.2.3.2 Automating Repair of Text Alternatives',
        'Repairs suggested by the tool must be accepted, modified, or rejected by authors',
        '“Insert a suggested description” only fills the field, and the author can edit it',
      ],
      [
        'B.1.2.4 Text Alternatives for Non-Text Content are Preserved',
        'The tool preserves text alternatives',
        'Whether the text alternative stays after publishing and editing again',
      ],
    ],
    calloutTitle: 'ATAG 2.0 refers to WCAG 2.0',
    callout:
      'ATAG 2.0 is a 2015 Recommendation and its text references WCAG 2.0. This page borrows the two-part view and the intent of the criteria above. This exercise does not let you say that a particular CMS or editor conforms to ATAG.',
  },
};

export const ToolSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.tool.id}>
      <DocH2 {...toc.tool} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.detailCaption} head={c.detailHead} rows={c.detail} />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
