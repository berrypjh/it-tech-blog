import { Suspense } from 'react';

import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { SessionFilterDemo } from '../demos/SessionFilterDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '아래 필터는 이 글의 실제 주소에 쿼리를 붙이는 링크입니다. 단계마다 제목 · 초점 · 스크롤을 먼저 예상하고 관찰 값과 견주어 보세요.',
    steps: [
      'Tab으로 “오후” 링크에 가서 Enter를 누릅니다. 주소에 ?time=pm이 붙고, 결과가 2개이고, 초점이 “오후”에 남고, 문서 제목이 그대로인지 봅니다.',
      'Tab을 한 번 누릅니다. 다음 필터 “저녁”으로 가는지 확인합니다.',
      '“저녁”을 누릅니다. “저녁 회차가 없습니다.”와 “전체 회차 보기” 링크가 보이는지 확인하고 그 링크로 되돌립니다.',
      '“오전”과 “오후”를 빠르게 번갈아 누릅니다. 마지막에 누른 필터와 주소와 결과가 서로 맞는지 봅니다.',
      '“결과 목록으로 가기”를 누릅니다. 주소에 #session-results가 붙고 쿼리는 그대로인지, 다음 Tab이 결과 뒤의 컨트롤로 가는지 봅니다.',
      '주소창에서 time 값을 목록에 없는 값(예: time=night)으로 바꿔 엽니다. 전체 회차와 함께 모르는 필터였다는 글이 보이는지 확인합니다.',
    ],
    vary: '바꿔 볼 조건: 필터 링크를 새 탭으로 열어 같은 결과가 나오는지 보세요. 글자 크기를 가장 크게 하거나 폭을 320px로 줄여 필터가 줄바꿈되는지도 확인합니다.',
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '주소의 쿼리', '결과 수', '초점', '문서 제목'],
    rows: [
      ['1. 오후', '?time=pm', '2', '“오후” 링크', '그대로'],
      ['2. Tab', '?time=pm', '2', '“저녁” 링크', '그대로'],
      [
        '3. 저녁, 전체 회차 보기',
        '?time=evening, 그 뒤 없음',
        '0, 그 뒤 3',
        '누른 링크. 링크가 사라진 뒤는 관찰해서 기록',
        '그대로',
      ],
      [
        '4. 번갈아 누르기',
        '마지막에 누른 값',
        '오전 1 또는 오후 2',
        '마지막에 누른 링크',
        '그대로',
      ],
      [
        '5. 결과 목록으로 가기',
        '그대로, 뒤에 #session-results',
        '그대로',
        '결과 영역 또는 그 근처. 관찰해서 기록',
        '그대로',
      ],
      ['6. time=night', '?time=night', '3', '문서의 처음', '그대로'],
    ],
  },
  en: {
    intro:
      'The filters below are links that add a query to this page’s real address. At each step, predict title, focus, and scroll first, then compare with the observed values.',
    steps: [
      'Tab to the “Afternoon” link and press Enter. See ?time=pm in the address, 2 results, focus still on “Afternoon”, and the document title unchanged.',
      'Press Tab once. Check that it goes to the next filter, “Evening”.',
      'Press “Evening”. Check for “Evening: there are no sessions.” and the “Show all sessions” link, then go back with that link.',
      'Press “Morning” and “Afternoon” quickly in turn. See that the last filter pressed, the address, and the results agree.',
      'Press “Go to the results”. See #session-results added with the query kept, and that the next Tab goes to the control after the results.',
      'In the address bar, change time to a value not in the list (for example time=night) and open it. Check for all sessions plus the text saying the filter was unknown.',
    ],
    vary: 'Conditions to change: open a filter link in a new tab and see the same result. Set the largest text size or narrow the width to 320px and check that the filters wrap.',
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Query in the address', 'Results', 'Focus', 'Document title'],
    rows: [
      ['1. Afternoon', '?time=pm', '2', 'The “Afternoon” link', 'Unchanged'],
      ['2. Tab', '?time=pm', '2', 'The “Evening” link', 'Unchanged'],
      [
        '3. Evening, then show all',
        '?time=evening, then none',
        '0, then 3',
        'The pressed link; observe and record after the link disappears',
        'Unchanged',
      ],
      [
        '4. Alternating',
        'The last value pressed',
        'Morning 1 or Afternoon 2',
        'The last link pressed',
        'Unchanged',
      ],
      [
        '5. Go to the results',
        'Unchanged, followed by #session-results',
        'Unchanged',
        'The results region or near it; observe and record',
        'Unchanged',
      ],
      ['6. time=night', '?time=night', '3', 'The start of the document', 'Unchanged'],
    ],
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
      <Suspense fallback={null}>
        <SessionFilterDemo />
      </Suspense>
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
