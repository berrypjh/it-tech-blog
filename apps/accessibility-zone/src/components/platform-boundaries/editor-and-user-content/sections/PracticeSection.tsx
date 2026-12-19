import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { NoticeEditorDemo } from '../demos/NoticeEditorDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '아래는 운영 중인 CMS가 아니라 이 페이지 안에서만 동작하는 구조화 편집기입니다. 초안과 발행본을 따로 갖고 있고, 서버 저장 · 파일 올리기 · 임의의 HTML 입력은 없습니다. 단계마다 발행본의 제목 · 목록 · alt가 어떻게 될지 먼저 예상해 보세요.',
    steps: [
      '아무것도 고치지 않고 “미리보기”를 누릅니다. 미리보기가 열리지 않고 초점이 “대체 텍스트” 칸으로 가며, 오류가 그 칸에 연결됐는지 봅니다.',
      '“설명 제안 넣기”를 누른 뒤 문장을 자기 말로 고칩니다. 다시 “미리보기”를 눌러 초점이 미리보기 제목으로 가는지 확인합니다.',
      '“이 페이지 안에서 발행”을 누릅니다. 초점이 발행본 제목으로 가고, 관찰 값에 제목 요소 · 목록 항목 2개 · 적은 alt가 보이는지 봅니다.',
      '준비물에 “충전기”를 한 줄 더하고 “변경 취소”를 누릅니다. 초안이 발행본으로 돌아오고 발행본은 그대로인지 확인합니다.',
      '이미지의 쓰임을 “장식임”으로 바꿔 미리보기 뒤 발행합니다. alt가 빈 값으로 남고 입구 문장이 본문에 들어갔는지 봅니다.',
      '고치지 않고 한 번 더 미리보기 뒤 발행합니다. 발행 횟수만 늘고 제목과 목록이 겹쳐 생기지 않는지 확인합니다.',
      '쓰임을 다시 “정보를 전달함”으로 바꿉니다. 앞에서 적은 대체 텍스트가 칸에 남아 있는지 봅니다.',
    ],
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '발행본', '이미지의 alt', '누른 뒤 초점'],
    rows: [
      ['1. 빈 대체 텍스트로 미리보기', '없음', '발행본 없음', '“대체 텍스트” 칸'],
      ['2. 제안을 고쳐 미리보기', '없음', '발행본 없음', '미리보기 제목'],
      ['3. 발행', '제목 요소 h4, 항목 2개', '적은 문장', '발행본 제목'],
      ['4. 한 줄 더하고 변경 취소', '그대로 (항목 2개)', '그대로', '“변경 취소” 버튼'],
      ['5. 장식으로 바꿔 발행', '항목 2개와 입구 문장', 'alt="" (빈 값)', '발행본 제목'],
      ['6. 그대로 다시 발행', '같은 내용 하나, 발행 횟수 3', 'alt="" (빈 값)', '발행본 제목'],
      ['7. 정보 전달로 되돌림', '아직 그대로', '아직 빈 값', '고른 라디오 버튼'],
    ],
    vary: '바꿔 볼 조건: 제목을 비우고 미리보기를 눌러 첫 오류 칸이 어디인지 보세요. 준비물을 열 줄로 늘리거나 긴 영문 한 줄을 넣어 좁은 폭에서 읽히는지 확인합니다. 테마와 글자 크기를 바꾼 뒤 오류 글자와 포커스 표시를 다시 봅니다.',
  },
  en: {
    intro:
      'This is not a production CMS but a structured editor that works only inside this page. It keeps a draft and a published copy apart; there is no server save, file upload, or arbitrary HTML input. Predict at each step what happens to the published heading, list, and alt.',
    steps: [
      'Press “Preview” without changing anything. See the preview stay closed, focus go to the “Text alternative” field, and the error connected to that field.',
      'Press “Insert a suggested description”, then rewrite the sentence in your own words. Press “Preview” again and check that focus goes to the preview heading.',
      'Press “Publish inside this page”. See focus go to the published copy heading, and the observed values show a heading element, 2 list items, and the alt you wrote.',
      'Add a line “Charger” to what to bring and press “Discard changes”. Check that the draft returns to the published copy and the published copy is unchanged.',
      'Change the image’s use to “It is decoration”, preview, and publish. See alt stay empty and the entrance sentence appear in the body.',
      'Preview and publish once more without changes. Check that only the publish count goes up and the heading and list are not duplicated.',
      'Change the use back to “It conveys information”. See that the text alternative you wrote earlier is still in the field.',
    ],
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Published copy', 'The image’s alt', 'Focus after pressing'],
    rows: [
      [
        '1. Preview with an empty text alternative',
        'None',
        'No published copy',
        'The “Text alternative” field',
      ],
      ['2. Edit the suggestion, preview', 'None', 'No published copy', 'The preview heading'],
      [
        '3. Publish',
        'Heading element h4, 2 items',
        'The sentence you wrote',
        'The published copy heading',
      ],
      [
        '4. Add a line, discard changes',
        'Unchanged (2 items)',
        'Unchanged',
        'The “Discard changes” button',
      ],
      [
        '5. Switch to decoration, publish',
        '2 items and the entrance sentence',
        'alt="" (empty)',
        'The published copy heading',
      ],
      [
        '6. Publish again unchanged',
        'One copy of the same content, count 3',
        'alt="" (empty)',
        'The published copy heading',
      ],
      [
        '7. Back to conveying information',
        'Still unchanged',
        'Still empty',
        'The radio button you chose',
      ],
    ],
    vary: 'Conditions to change: clear the title and press Preview to see which field is the first error. Grow what to bring to ten lines or add one long line and check that it reads at a narrow width. Switch theme and text size, then look at the error text and focus indicator again.',
  },
};

export const PracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.practice.id}>
      <DocH2 {...toc.practice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <NoticeEditorDemo />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
