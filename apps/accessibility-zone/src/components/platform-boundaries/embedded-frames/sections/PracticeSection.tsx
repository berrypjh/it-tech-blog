import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { VenueFrameDemo } from '../demos/VenueFrameDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '아래의 프레임은 실제 iframe이고, 안의 문서는 이 페이지가 고정해 둔 글자입니다. 프레임 앞에는 건너뛰는 링크가, 뒤에는 버튼이 있고, 같은 경로가 글로도 적혀 있습니다. 단계마다 부모 문서의 activeElement와 iframe 수를 먼저 예상해 보세요.',
    steps: [
      '관찰 값에서 iframe 수가 1인지, 부모가 읽은 contentDocument가 null인지 봅니다.',
      'Tab으로 “프레임을 건너뛰고 글로 된 경로 안내로 가기”에 간 뒤, 한 번 더 Tab을 눌러 프레임 안의 “지하철역에서 오는 경로”에 닿습니다. 부모 문서의 activeElement가 iframe인지 확인합니다.',
      'Enter나 Space로 경로를 펼쳐 세 단계를 읽습니다.',
      'Tab으로 프레임 뒤의 “프레임을 쓸 수 없는 상황 보기”에 간 뒤 Shift+Tab으로 프레임 안으로 돌아옵니다.',
      '“프레임을 쓸 수 없는 상황 보기”를 누릅니다. 프레임이 사라지고 상태 문장이 바뀌며, 초점이 같은 버튼에 남고 버튼 이름이 “프레임 다시 시도”가 되는지 봅니다.',
      '건너뛰는 링크를 눌러 “글로 된 같은 경로”에 닿는지, 세 단계가 프레임과 같은지 확인합니다.',
      '“프레임 다시 시도”를 누릅니다. iframe 수가 1로 돌아오고 초점이 버튼에 남는지 봅니다.',
    ],
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '부모 문서의 activeElement', 'iframe 수', '볼 것'],
    rows: [
      ['1. 처음', '그대로', '1', 'contentDocument는 null'],
      ['2. 프레임 안', 'iframe 요소', '1', '부모는 안쪽의 어느 요소인지 모름'],
      ['3. 펼치기', 'iframe 요소', '1', '경로 세 단계가 보임'],
      ['4. 뒤로 갔다가 복귀', '버튼, 그다음 iframe 요소', '1', '양방향으로 드나듦'],
      ['5. 프레임 제거', '“프레임 다시 시도” 버튼', '0', '초점이 버튼에 남음'],
      [
        '6. 글로 된 경로',
        '“글로 된 같은 경로” 영역 (브라우저에 따라 다를 수 있음)',
        '0',
        '같은 세 단계',
      ],
      [
        '7. 다시 시도',
        '“프레임을 쓸 수 없는 상황 보기” 버튼',
        '1',
        'load 횟수가 하나 늘고 경로는 다시 접힘',
      ],
    ],
    vary: '바꿔 볼 조건: 테마와 글자 크기를 바꾼 뒤 프레임 안의 글자와 포커스 링이 어떻게 보이는지 적어 보세요. 창을 320 CSS px로 줄이거나 확대해 프레임 안이 읽히는지 확인합니다. 영어 화면에서 프레임 안 문서의 언어와 제목이 함께 바뀌는지 봅니다.',
  },
  en: {
    intro:
      'The frame below is a real iframe, and the document inside is text this page has fixed. There is a skip link before the frame and a button after it, and the same route is also written in text. Predict the parent’s activeElement and the iframe count at each step first.',
    steps: [
      'In the observed values, see that the iframe count is 1 and the contentDocument read by the parent is null.',
      'Tab to “Skip the frame and go to the route in text”, then press Tab once more to reach “Route from the subway station” inside the frame. Check that the parent’s activeElement is the iframe.',
      'Expand the route with Enter or Space and read the three steps.',
      'Tab to “Show the frame as unavailable” after the frame, then come back into the frame with Shift+Tab.',
      'Press “Show the frame as unavailable”. See the frame go away and the state sentence change, with focus staying on the same button, now named “Try the frame again”.',
      'Press the skip link and check that you reach “The same route in text” with the same three steps as the frame.',
      'Press “Try the frame again”. See the iframe count return to 1 with focus still on the button.',
    ],
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Parent’s activeElement', 'iframes', 'What to see'],
    rows: [
      ['1. Start', 'Unchanged', '1', 'contentDocument is null'],
      [
        '2. Inside the frame',
        'The iframe element',
        '1',
        'The parent does not know which inner element',
      ],
      ['3. Expand', 'The iframe element', '1', 'The three route steps show'],
      ['4. After, then back', 'The button, then the iframe element', '1', 'Both directions work'],
      ['5. Remove the frame', 'The “Try the frame again” button', '0', 'Focus stays on the button'],
      [
        '6. Route in text',
        'The “The same route in text” region (may differ by browser)',
        '0',
        'The same three steps',
      ],
      [
        '7. Try again',
        'The “Show the frame as unavailable” button',
        '1',
        'The load count goes up by one and the route is collapsed again',
      ],
    ],
    vary: 'Conditions to change: switch theme and text size, then write down how the text and focus ring inside the frame look. Narrow the window to 320 CSS px or zoom in and check that the inside is readable. On the English page, see that the framed document’s language and title change together.',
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
      <VenueFrameDemo />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
