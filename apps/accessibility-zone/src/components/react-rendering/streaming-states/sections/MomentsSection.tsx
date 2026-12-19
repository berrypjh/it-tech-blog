import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 가상의 회차 목록을 서버에서 받아 보는 것입니다. 목록이 늦게 오거나, 비어 있거나, 실패해도 사용자는 제목을 읽고 메모를 적고 다른 글로 갈 수 있어야 합니다. 그러려면 한 화면이 만들어지는 세 시점을 따로 봐야 합니다. 내용이 바뀔 때 알리는 법은 ',
    introEnd: '에서 다뤘고, 여기서는 서버가 나눠 보내는 화면을 다룹니다.',
    predict:
      '먼저 예상해 보세요. 서버가 보낸 HTML이 화면에 보이는 순간 입력 칸에 글자를 칠 수 있을까요? 그 글자 수를 세어 보여 주는 문구는 언제부터 바뀔까요? 늦게 온 목록이 들어올 때 치던 글자는 남을까요?',
    caption: '한 화면이 만들어지는 세 시점',
    head: ['시점', '무슨 일이 일어나는가', '사용자가 할 수 있는 것', '설계할 것'],
    rows: [
      [
        '서버가 보낸 HTML',
        '브라우저가 HTML을 받아 그림. 링크 · 입력 칸 같은 네이티브 요소는 이미 동작',
        '읽기, 링크로 이동, 입력 칸에 타자',
        '이 상태만으로도 뜻이 통하는 구조와 이름. 실제 링크와 폼 요소',
      ],
      [
        '클라이언트 컴포넌트의 hydration',
        'React가 이미 있는 HTML에 이벤트 처리기를 붙임. 클라이언트 컴포넌트가 대상',
        '버튼의 onClick, 입력에 따라 바뀌는 문구가 동작하기 시작',
        '서버와 첫 클라이언트 출력을 같게. 그 전에 한 조작이 버려져도 해롭지 않게',
      ],
      [
        '늦게 오는 서버 조각',
        '서버가 대기 문구(fallback)를 먼저 보내고, 준비된 경계의 HTML을 이어서 보내 자리를 바꿈',
        '경계 밖은 계속 사용. 경계 안은 대기 문구를 봄',
        '대기 문구, 결과가 들어올 때 바뀌는 범위, 초점과 읽던 자리 보존',
      ],
    ],
    after:
      '서버 컴포넌트는 서버에서 HTML과 결과를 만들고 끝납니다. hydration은 클라이언트 컴포넌트의 일이므로 “서버 컴포넌트를 hydrate한다”고 쓰지 않습니다. 세 시점의 순서와 간격은 네트워크와 기기에 따라 달라져서, 화면이 보인다는 것만으로 조작을 받는다고 가정하지 않습니다.',
    calloutTitle: '클라이언트에서 건 타이머는 스트리밍이 아닙니다',
    callout:
      '클라이언트 컴포넌트가 Effect에서 타이머나 요청을 걸고 “불러오는 중”을 보이는 것은 서버가 조각을 늦게 보내는 것과 다른 일입니다. React 문서에 따르면 Suspense는 Effect나 이벤트 처리기 안에서 가져오는 데이터를 감지하지 않습니다. 이 글의 예제는 비동기 서버 컴포넌트를 경계 안에 둡니다.',
  },
  en: {
    intro:
      'The task is to receive a list of fictional sessions from the server. Even if the list is late, empty, or fails, the user must be able to read the heading, write a note, and go to another page. For that, look at three separate moments in how one screen comes together. Announcing changed content was covered in ',
    introEnd: '; here you deal with a screen the server sends in parts.',
    predict:
      'Predict first. The moment the server’s HTML is visible, can you type in the field? From when does the text that counts those characters change? When the late list comes in, do the characters you were typing stay?',
    caption: 'Three moments in how one screen comes together',
    head: ['Moment', 'What happens', 'What the user can do', 'What to design'],
    rows: [
      [
        'HTML the server sent',
        'The browser receives and paints HTML. Native elements such as links and fields already work',
        'Read, follow links, type in fields',
        'Structure and names that make sense in this state alone. Real links and form elements',
      ],
      [
        'Hydration of Client Components',
        'React attaches event handlers to the HTML already there. Client Components are the target',
        'A button’s onClick and text that changes with input start working',
        'The same output on the server and first client render. Harmless if an earlier action is dropped',
      ],
      [
        'Late server pieces',
        'The server sends the waiting text (fallback) first, then the HTML of each boundary when ready, swapping it in',
        'Keep using what is outside the boundary; see the waiting text inside',
        'The waiting text, the range that changes when the result comes in, keeping focus and reading position',
      ],
    ],
    after:
      'A Server Component produces HTML and results on the server and is done. Hydration is the business of Client Components, so do not write “hydrate the Server Component”. The order and gaps of the three moments vary by network and device, so do not assume input works just because the screen is visible.',
    calloutTitle: 'A timer set on the client is not streaming',
    callout:
      'A Client Component setting a timer or a request in an Effect and showing “loading” is a different thing from the server sending a piece late. According to the React docs, Suspense does not detect data fetched inside an Effect or event handler. This page’s example puts an async Server Component inside the boundary.',
  },
};

export const MomentsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.moments.id}>
      <DocH2 {...toc.moments} />
      <p>
        {c.intro}
        <PageLink locale={locale} id="focus-after-changes" />
        {c.introEnd}
      </p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
