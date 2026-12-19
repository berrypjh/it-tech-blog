import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = {
  ko: `<div class="backdrop"></div>
<div class="box" role="dialog" aria-modal="true">
  <p>신청을 삭제할까요?</p>
  <button type="button">취소</button>
  <button type="button">삭제</button>
</div>`,
  en: `<div class="backdrop"></div>
<div class="box" role="dialog" aria-modal="true">
  <p>Delete the application?</p>
  <button type="button">Cancel</button>
  <button type="button">Delete</button>
</div>`,
};

const content = {
  ko: {
    intro:
      'dialog를 쓰지 않고 div에 역할을 붙여 만들 수도 있습니다. 이때 role="dialog"와 aria-modal="true"는 “이것은 모달 대화상자”라고 알릴 뿐이고, 그 말에 맞는 동작은 하나도 만들어 주지 않습니다. 아래 표의 오른쪽 열이 모두 작성자의 일이 됩니다.',
    caption: '모달 대화상자의 책임: 브라우저와 작성자',
    head: ['책임', 'dialog + showModal()', 'role="dialog" + aria-modal'],
    rows: (locale: Locale) => [
      [
        '이름',
        '작성자가 제목을 aria-labelledby로 잇는다',
        <>
          같음. 역할만으로 이름은 생기지 않는다 (
          <PageLink key="a" locale={locale} id="name-and-label" />)
        </>,
      ],
      ['배경의 조작 차단', '브라우저', '작성자. 배경 영역을 inert로 만들고 닫을 때 반드시 푼다'],
      ['Tab이 배경으로 새지 않음', '브라우저', '작성자. 배경이 inert면 따로 가두지 않아도 된다'],
      ['처음 초점', '브라우저. 작성자는 autofocus로 자리만 고른다', '작성자가 열 때 직접 옮긴다'],
      ['Escape로 닫기', '브라우저. cancel과 close 이벤트로 알린다', '작성자가 키를 듣고 닫는다'],
      [
        '닫은 뒤 초점 복귀',
        '브라우저. 연 요소가 사라졌을 때만 작성자가 정한다',
        <>
          작성자가 연 요소를 기억했다가 돌려보낸다 (
          <PageLink key="b" locale={locale} id="focus-after-changes" />)
        </>,
      ],
      ['다른 내용 위에 그리기', '브라우저. 최상위 층', '작성자. 겹침 순서를 직접 관리한다'],
    ],
    label: '모달처럼 보이지만 책임이 빠진 코드',
    caption2: '위 코드에서 빠진 것과 사용자가 겪는 일',
    head2: ['빠진 것', '사용자가 겪는 일'],
    rows2: [
      ['이름', '무엇에 관한 대화상자인지 듣지 못한 채 버튼만 만난다'],
      ['배경 차단', '가림막 뒤의 링크와 버튼이 눌리고, 읽기 위치가 창 밖으로 나간다'],
      ['처음 초점', '초점이 연 버튼에 남아, 창이 열린 줄 모르고 뒤의 내용을 계속 지나간다'],
      ['Escape와 복귀', '닫을 방법을 찾아야 하고, 닫은 뒤 문서 처음부터 다시 찾아온다'],
    ],
    after:
      '이 코드는 실행하지 않고 읽기만 합니다. 책임을 모두 채운 사용자 정의 대화상자는 만들 수 있지만, 브라우저가 이미 하는 일을 다시 만드는 것이라 이 장의 예제는 dialog와 showModal()을 씁니다.',
  },
  en: {
    intro:
      'A dialog can also be built by putting a role on a div instead of using dialog. In that case role="dialog" and aria-modal="true" only say “this is a modal dialog”; they create none of the behavior that statement implies. Everything in the right column below becomes the author’s job.',
    caption: 'Responsibilities of a modal dialog: browser and author',
    head: ['Responsibility', 'dialog + showModal()', 'role="dialog" + aria-modal'],
    rows: (locale: Locale) => [
      [
        'Name',
        'The author connects the title with aria-labelledby',
        <>
          Same. A role alone creates no name (
          <PageLink key="a" locale={locale} id="name-and-label" />)
        </>,
      ],
      [
        'Blocking background input',
        'Browser',
        'Author: make the background area inert and always release it on close',
      ],
      [
        'Tab not leaking to the background',
        'Browser',
        'Author: with the background inert, no separate trapping is needed',
      ],
      [
        'Initial focus',
        'Browser; the author only picks the place with autofocus',
        'The author moves it on open',
      ],
      [
        'Closing with Escape',
        'Browser; reported through cancel and close events',
        'The author listens for the key and closes',
      ],
      [
        'Returning focus after closing',
        'Browser; the author decides only when the opener is gone',
        <>
          The author remembers the opener and sends focus back (
          <PageLink key="b" locale={locale} id="focus-after-changes" />)
        </>,
      ],
      [
        'Drawing above other content',
        'Browser: the top layer',
        'Author: manage stacking order by hand',
      ],
    ],
    label: 'Code that looks modal but leaves the responsibilities out',
    caption2: 'What the code above lacks and what users go through',
    head2: ['Missing', 'What users go through'],
    rows2: [
      ['Name', 'They meet only buttons, without hearing what the dialog is about'],
      [
        'Background blocking',
        'Links and buttons behind the scrim can be pressed, and the reading position leaves the box',
      ],
      [
        'Initial focus',
        'Focus stays on the opener, so they keep moving through content behind without knowing a box opened',
      ],
      [
        'Escape and return',
        'They must look for a way to close, and after closing find their place again from the top',
      ],
    ],
    after:
      'This code is only read, not run. A custom dialog that fills in every responsibility can be built, but it rebuilds what the browser already does, so the examples in this chapter use dialog and showModal().',
  },
};

export const ResponsibilitiesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.responsibilities.id}>
      <DocH2 {...toc.responsibilities} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <CodeBlock label={c.label} code={code[locale]} tone="bad" />
      <DocTable caption={c.caption2} head={c.head2} rows={c.rows2} />
      <p>{c.after}</p>
    </section>
  );
};
