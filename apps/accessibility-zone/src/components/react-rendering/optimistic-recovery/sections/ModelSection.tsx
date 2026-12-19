import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 가상의 회차 S17의 좌석 수를 고쳐 저장하는 것입니다. 14.8의 마지막 확정값이었던 15에서 출발하지만, 값을 넘겨받지 않는 독립된 예시입니다. 저장을 누르면 화면은 결과를 기다리지 않고 새 값을 먼저 보여 줍니다(낙관적 갱신). 문제는 응답이 보낸 순서대로 오지 않을 때입니다.',
    compareIntro: '앞에서 본 두 경쟁과 이번 경쟁은 대상이 다릅니다.',
    caption: '세 가지 경쟁 견주기',
    head: ['어디서', '무엇이 겹치는가', '틀리면 생기는 일', '지키는 것'],
    predict:
      '먼저 예상해 보세요. 좌석을 18로 저장하고(A) 곧 20으로 다시 저장했습니다(B). B가 먼저 성공하고 A가 나중에 실패했다면 화면의 좌석은 몇이어야 할까요? 그때 오류 문구가 떠야 할까요?',
    stateCaption: '따로 두는 상태',
    stateHead: ['상태', '뜻', '예 (A 18을 보낸 직후)'],
    stateRows: [
      ['회차 ID', '어느 레코드의 저장인지. 다른 회차의 응답과 섞지 않음', 'S17'],
      ['요청 세대', '보낸 순서. 응답이 어느 요청의 것인지 가림', '1'],
      ['확정값', '서버가 확정했다고 화면이 아는 값', '15'],
      ['표시 중인 값', '지금 화면이 보여 주는 값. 기다리는 요청이 있으면 그 예상값', '18'],
      ['초안', '입력 칸에 적혀 있는 글자. 사용자의 것', '“18”'],
      ['오류', '입력에 연결된 실패나 잘못된 값의 설명', '없음'],
    ],
    after:
      '이 넷을 한 변수에 담으면 실패했을 때 되돌아갈 값이 없고, 되돌리면서 사용자가 적던 글자까지 지우게 됩니다. 확정값은 응답만이 바꾸고, 초안은 사용자만이 바꿉니다.',
    calloutTitle: '화면의 정책은 서버의 일관성을 대신하지 못합니다',
    callout:
      '이 글의 정책은 화면이 무엇을 보여 줄지에 관한 것입니다. 늦게 도착한 요청이 서버에서는 이미 저장됐을 수 있습니다. 실제 서비스에서는 서버의 중복 방지, 버전 충돌 확인, 다시 조회가 따로 설계되고 확인되어야 합니다.',
  },
  en: {
    intro:
      'The task is to change and save the seat count of the fictional session S17. It starts from 15, the last confirmed value in 14.8, but is an independent example that receives no value. On save, the screen shows the new value first without waiting for the result (an optimistic update). The trouble starts when responses do not arrive in the order sent.',
    compareIntro: 'The two races you saw earlier and this one differ in what they are about.',
    caption: 'Comparing three races',
    head: ['Where', 'What overlaps', 'What goes wrong', 'What is kept'],
    predict:
      'Predict first. You saved the seats as 18 (A) and soon again as 20 (B). If B succeeds first and A fails later, what should the seats on screen be? Should an error message appear then?',
    stateCaption: 'State kept apart',
    stateHead: ['State', 'Meaning', 'Example (right after sending A, 18)'],
    stateRows: [
      [
        'Session ID',
        'Which record the save is for. Not mixed with another session’s responses',
        'S17',
      ],
      ['Request generation', 'The order sent. Tells which request a response belongs to', '1'],
      ['Confirmed value', 'The value the screen knows the server confirmed', '15'],
      [
        'Displayed value',
        'What the screen shows now. The expected value if a request is awaited',
        '18',
      ],
      ['Draft', 'The characters in the field. They belong to the user', '“18”'],
      ['Error', 'The description of a failure or invalid value, connected to the field', 'None'],
    ],
    after:
      'With all of these in one variable there is no value to go back to on failure, and going back erases what the user was typing too. Only responses change the confirmed value, and only the user changes the draft.',
    calloutTitle: 'The screen’s policy does not replace server consistency',
    callout:
      'This page’s policy is about what the screen shows. A request that arrived late may already have been saved on the server. In a real service, server-side duplicate prevention, version conflict checks, and refetching must be designed and checked separately.',
  },
};

export const ModelSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);
  const ko = locale === 'ko';

  return (
    <section aria-labelledby={toc.model.id}>
      <DocH2 {...toc.model} />
      <p>{c.intro}</p>
      <p>{c.compareIntro}</p>
      <DocTable
        caption={c.caption}
        head={c.head}
        rows={[
          [
            <PageLink key="a" locale={locale} id="stale-responses" />,
            ko ? '같은 검색의 조회 응답들' : 'Read responses for the same search',
            ko ? '오래된 결과가 새 결과를 덮음' : 'An old result overwrites a new one',
            ko ? '마지막 질의의 결과' : 'The result of the last query',
          ],
          [
            <PageLink key="b" locale={locale} id="focus-return-paths" />,
            ko
              ? '지연된 응답과 그 사이에 열린 다른 창'
              : 'A delayed response and another window opened meanwhile',
            ko
              ? '늦은 응답이 다른 창의 초점을 가져감'
              : 'The late response takes focus from the other window',
            ko ? '지금 창의 초점과 복귀 자리' : 'Focus in the current window and the return place',
          ],
          [
            ko ? '이 글 (16.8)' : 'This page (16.8)',
            ko ? '같은 레코드에 대한 쓰기 요청들' : 'Write requests for the same record',
            ko
              ? '늦은 실패가 확정된 값을 되돌리고 초안을 지움'
              : 'A late failure reverts the confirmed value and erases the draft',
            ko
              ? '확정값, 초안, 오류와 재시도 길, 초점'
              : 'Confirmed value, draft, error and retry, focus',
          ],
        ]}
      />
      <p>{c.predict}</p>
      <DocTable caption={c.stateCaption} head={c.stateHead} rows={c.stateRows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
