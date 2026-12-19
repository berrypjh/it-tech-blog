import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '뒤로 가기는 브라우저의 기능이라 앱이 흉내 낼 수 없습니다. 그래서 이 글 끝의 “다음 페이지” 링크로 16.6에 갔다가 브라우저의 뒤로 · 앞으로 버튼으로 직접 오갑니다. 떠나기 전에 지금의 모습을 적어 두어야 돌아와서 견줄 수 있습니다.',
    steps: [
      '필터를 “오후”로 두고, 아래 표의 “떠나기 전” 칸을 채웁니다.',
      '글 끝의 “다음 페이지” 링크로 16.6에 갑니다. 16.6에서도 같은 항목을 적습니다.',
      '브라우저의 뒤로 가기를 누릅니다. “돌아온 뒤” 칸을 채우고 “떠나기 전”과 견줍니다.',
      '브라우저의 앞으로 가기를 눌러 16.6의 기록과도 견줍니다.',
    ],
    caption: '뒤로 가기 전후에 적을 것 (직접 채우는 기록표)',
    head: ['항목', '떠나기 전', '돌아온 뒤에 기대하는 것'],
    rows: [
      ['주소와 쿼리', '예: /route-transitions?time=pm', '같은 주소와 쿼리'],
      ['적용된 필터와 결과 수', '예: 오후, 2', '같은 필터와 결과'],
      ['문서 제목', '이 글의 제목', '이 글의 제목'],
      [
        '스크롤 위치',
        '어느 제목이 화면 위쪽에 있었는지',
        '비슷한 위치. 브라우저와 라우터에 달려 있어 관찰해서 기록',
      ],
      ['초점과 다음 Tab', '어디에 있었는지', '정해진 답이 없음. 관찰해서 기록'],
    ],
    after:
      '쿼리 · 필터 · 제목은 주소에서 다시 만들어지므로 이 글이 책임지는 부분입니다. 그래서 필터를 컴포넌트의 상태가 아니라 주소에 두었습니다. 스크롤과 초점의 복원은 브라우저와 라우터의 동작이라, 기대와 다르면 고치기 전에 먼저 어떤 브라우저에서 어떻게 달랐는지 적습니다.',
    calloutTitle: '기록용 장치를 따로 만들지 않습니다',
    callout:
      '이전 글로 가는 숨은 링크나 가짜 방문 기록을 두면 실제 뒤로 가기와 다른 것을 관찰하게 됩니다. 관찰은 브라우저의 버튼(또는 Alt + ←, 모바일의 뒤로 동작)으로 합니다.',
  },
  en: {
    intro:
      'Back is a browser feature the app cannot imitate. So go to 16.6 with the “Next page” link at the end of this page, then move with the browser’s own Back and Forward buttons. You need to note the current view before leaving to compare when you return.',
    steps: [
      'Set the filter to “Afternoon” and fill in the “Before leaving” column of the table below.',
      'Go to 16.6 with the “Next page” link at the end. Note the same items on 16.6.',
      'Press the browser’s Back. Fill in “After returning” and compare with “Before leaving”.',
      'Press the browser’s Forward and compare with your 16.6 notes too.',
    ],
    caption: 'What to note before and after going back (a record you fill in)',
    head: ['Item', 'Before leaving', 'Expected after returning'],
    rows: [
      ['Address and query', 'e.g. /route-transitions?time=pm', 'The same address and query'],
      ['Applied filter and result count', 'e.g. Afternoon, 2', 'The same filter and results'],
      ['Document title', 'This page’s title', 'This page’s title'],
      [
        'Scroll position',
        'Which heading was near the top',
        'A similar position; depends on browser and router, so observe and record',
      ],
      ['Focus and next Tab', 'Where it was', 'No fixed answer; observe and record'],
    ],
    after:
      'Query, filter, and title are rebuilt from the address, so they are this page’s responsibility. That is why the filter lives in the address, not in component state. Restoring scroll and focus is browser and router behavior; if it differs from what you expected, first write down which browser differed and how, before fixing anything.',
    calloutTitle: 'Do not build a separate recording device',
    callout:
      'A hidden link to the previous page or a fake history would make you observe something other than the real Back. Observe with the browser’s button (or Alt + ←, or the back gesture on mobile).',
  },
};

export const BackSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.back.id}>
      <DocH2 {...toc.back} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
