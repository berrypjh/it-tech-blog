import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '응답은 사용자가 다른 일을 하는 중에 도착합니다. 그래서 초점은 응답 때문에 옮기지 않고, 사용자가 방금 누른 컨트롤이 사라질 때만 옮깁니다. 재시도와 다른 칸을 편집하는 중은 정책이 다릅니다.',
    caption: '초점 정책 (이 글의 선택)',
    head: ['상황', '초점', '이유'],
    rows: [
      [
        '다른 칸(메모)을 편집하는 중에 실패나 성공이 도착',
        '옮기지 않음',
        '하던 입력을 끊지 않음. 오류는 입력 옆 글과 알림으로 남음',
      ],
      ['“다시 시도”를 누름', '좌석 입력으로', '누른 버튼이 사라짐. 다시 보낸 값이 있는 자리로'],
      [
        '“기다리는 요청 취소”를 누름',
        '좌석 입력으로',
        '누른 버튼이 사라짐. 고쳐서 다시 보낼 자리로',
      ],
      [
        '응답 제어의 버튼을 누름',
        '이웃 요청의 같은 버튼, 없으면 응답 제어 영역',
        '누른 버튼이 사라짐. 하던 작업 위치(응답 제어)를 벗어나지 않음',
      ],
      [
        '무효가 된 요청의 응답',
        '위와 같음. 폼 쪽은 건드리지 않음',
        '현재 초안 · 안내 · 초점에 간섭하지 않음',
      ],
    ],
    boundaryIntro: '아래 경계는 서로 독립이라 하나씩 따로 확인합니다.',
    boundaryCaption: '독립 경계',
    boundaryHead: ['경계', '기대하는 결과'],
    boundaryRows: [
      ['잘못된 값', '요청 0건. 입력 오류만'],
      ['같은 값의 중복 제출', '요청 1건. 다른 값이면 새 요청을 보낼 수 있음'],
      ['오래된 성공', '무시. 확정값은 최근 요청의 결과만 따름'],
      ['취소 뒤 늦은 결과', '무시. 서버 저장의 철회는 보장하지 않음'],
      ['처음 상태로 돌린 뒤 늦은 결과', '무시. 새로 시작한 작업과 섞이지 않음'],
      ['다른 글로 나가기', '폼과 응답 제어가 함께 사라짐. 타이머가 없어 늦게 도는 것이 없음'],
    ],
    live: '알리는 것은 두 가지뿐입니다. 확정 · 중복 · 취소의 안내 한 문장과, 입력에 연결된 오류입니다. 관찰 값 패널과 응답 제어의 목록은 화면에 보이기만 하고 읽어 주지 않습니다. 상태 전체를 알림으로 읽히면 정작 필요한 한 문장이 묻힙니다.',
    calloutTitle: '실제 보조기술로 따로 확인할 것',
    callout:
      '확정 안내와 오류가 실제로 한 번씩 읽히는지, 응답 버튼이 사라진 뒤 읽기 위치가 어디에 있는지, 모바일 화면 낭독기에서 초점이 옮겨 간 자리가 전해지는지는 이 글과 자동 검사로 확인되지 않습니다. 직접 확인하기 전까지 미확인으로 적습니다.',
  },
  en: {
    intro:
      'Responses arrive while the user is doing something else. So focus is not moved because of a response; it moves only when the control the user just pressed disappears. Retrying and editing another field follow different policies.',
    caption: 'Focus policy (this page’s choice)',
    head: ['Situation', 'Focus', 'Why'],
    rows: [
      [
        'A failure or success arrives while editing another field (the note)',
        'Not moved',
        'Does not interrupt typing. The error stays as text by the field and as an alert',
      ],
      [
        '“Try again” is pressed',
        'To the seat field',
        'The pressed button disappears. Go to where the resent value is',
      ],
      [
        '“Cancel the awaited request” is pressed',
        'To the seat field',
        'The pressed button disappears. Go to where you fix and resend',
      ],
      [
        'A response control button is pressed',
        'The same button of a neighboring request, else the response control region',
        'The pressed button disappears. Stay in the working place (the response control)',
      ],
      [
        'A response to an invalidated request',
        'Same as above. The form side is untouched',
        'No interference with the current draft, notice, or focus',
      ],
    ],
    boundaryIntro: 'The boundaries below are independent, so check them one at a time.',
    boundaryCaption: 'Independent boundaries',
    boundaryHead: ['Boundary', 'Expected result'],
    boundaryRows: [
      ['Invalid value', '0 requests. Only the field error'],
      ['Duplicate submit of the same value', '1 request. A different value can send a new request'],
      ['Old success', 'Ignored. The confirmed value follows only the latest request’s result'],
      ['Late result after cancel', 'Ignored. Undoing the server save is not guaranteed'],
      ['Late result after reset', 'Ignored. Not mixed with the newly started work'],
      [
        'Leaving for another page',
        'Form and response control go away together. There are no timers, so nothing runs late',
      ],
    ],
    live: 'Only two things are announced: the one-sentence notice for confirm, duplicate, and cancel, and the error connected to the field. The observed-values panel and the response control list are only visible, not read out. Reading the whole state as an announcement would bury the one sentence that matters.',
    calloutTitle: 'What to check separately with real assistive technology',
    callout:
      'Whether the confirmation notice and the error are actually read once each, where the reading position is after a response button disappears, and whether a mobile screen reader conveys the place focus moved to are not confirmed by this page or by automated checks. Write them as not checked until you check them yourself.',
  },
};

export const FocusSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.focus.id}>
      <DocH2 {...toc.focus} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.boundaryIntro}</p>
      <DocTable caption={c.boundaryCaption} head={c.boundaryHead} rows={c.boundaryRows} />
      <p>{c.live}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
