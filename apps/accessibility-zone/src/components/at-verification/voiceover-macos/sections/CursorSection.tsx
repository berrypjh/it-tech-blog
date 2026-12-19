import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Kbd } from '@/components/shared/Kbd';
import { PageLink } from '@/components/shared/PageLink';
import { Steps } from '@/components/shared/Steps';

import { getToc } from '../toc';

const content = {
  ko: {
    predict: (
      <>
        먼저 예상해 보세요. <Kbd>VO</Kbd>-<Kbd>→</Kbd>로 입력란까지 읽어 간 뒤 글자를 치면, 그
        입력란에 들어갈까요?
      </>
    ),
    answer: (
      <>
        읽는 위치와 키보드 초점이 같은 곳에 있을 때만 그렇습니다.{' '}
        <PageLink locale="ko" id="focus-and-cursor" />
        에서 본 것처럼 화면 낭독기의 읽는 위치와 키보드 초점은 다른 것입니다. VoiceOver에서는 여기에
        “지금 어느 그룹 안에 있는가”가 하나 더 있습니다.
      </>
    ),
    caption: 'VoiceOver에서 구분할 세 가지',
    head: ['이름', '뜻', '움직이는 키', '기록할 때 묻는 것'],
    rows: [
      [
        'VoiceOver 커서',
        'VoiceOver가 지금 읽는 항목',
        <>
          <Kbd>VO</Kbd>-<Kbd>←</Kbd> · <Kbd>VO</Kbd>-<Kbd>→</Kbd>
        </>,
        '지금 읽은 항목이 무엇인가',
      ],
      [
        '키보드 초점',
        '키 입력을 받는 요소',
        <>
          <Kbd>Tab</Kbd> · <Kbd>Shift</Kbd>-<Kbd>Tab</Kbd>
        </>,
        '글자를 치면 어디에 들어가는가',
      ],
      [
        '현재 그룹',
        '상호작용으로 들어가 있는 영역이나 그룹. 들어가면 탐색이 그 안으로 한정됨',
        <>
          진입 <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>↓</Kbd>, 이탈 <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-
          <Kbd>↑</Kbd>
        </>,
        '지금 어느 그룹 안인가, 나왔는가',
      ],
    ],
    after: (
      <>
        가이드는 기본으로 VoiceOver 커서와 키보드 초점이 서로 따라가도록 동기화돼 있다고 적습니다.
        그래도 둘이 어긋나는 순간이 있으므로 직접 맞추는 키를 알아 둡니다. <Kbd>VO</Kbd>-
        <Kbd>Shift</Kbd>-<Kbd>F4</Kbd>는 VoiceOver 커서를 키보드 초점으로, <Kbd>VO</Kbd>-
        <Kbd>Command</Kbd>-<Kbd>F4</Kbd>는 키보드 초점을 VoiceOver 커서로 옮깁니다. <Kbd>VO</Kbd>-
        <Kbd>Shift</Kbd>-<Kbd>F3</Kbd>은 동기화를 잠시 끄고 켭니다. 항목의 기본 동작은 <Kbd>VO</Kbd>
        -<Kbd>Space</Kbd>로 실행합니다.
      </>
    ),
    orderTitle: '입력이 다른 곳에 들어갈 때 확인하는 순서',
    order: [
      <>
        <Kbd>Control</Kbd>로 말을 멈춥니다.
      </>,
      <>
        글자를 하나 쳐 보고 어디에 들어갔는지 화면의 글자로 확인합니다. 그곳이 키보드 초점입니다.
      </>,
      <>
        <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>F4</Kbd>로 VoiceOver 커서를 초점으로 가져와, 읽는 항목이
        방금 그 입력란인지 듣습니다.
      </>,
      <>
        그룹 안에 들어가 있었다면 <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>↑</Kbd>로 나온 뒤 다시
        찾습니다.
      </>,
      '어긋난 것이 어느 조작 뒤였는지를 기록합니다. 그 조작이 차이가 생긴 단계입니다.',
    ],
  },
  en: {
    predict: (
      <>
        Predict first. After reading your way to a text field with <Kbd>VO</Kbd>-<Kbd>→</Kbd>, do
        typed letters go into that field?
      </>
    ),
    answer: (
      <>
        Only when the reading position and keyboard focus are in the same place. As in{' '}
        <PageLink locale="en" id="focus-and-cursor" />, a screen reader’s reading position and
        keyboard focus are different things. VoiceOver adds one more: which group you are currently
        inside.
      </>
    ),
    caption: 'Three things to tell apart in VoiceOver',
    head: ['Name', 'Meaning', 'Keys that move it', 'What to ask when recording'],
    rows: [
      [
        'VoiceOver cursor',
        'The item VoiceOver is reading now',
        <>
          <Kbd>VO</Kbd>-<Kbd>←</Kbd> / <Kbd>VO</Kbd>-<Kbd>→</Kbd>
        </>,
        'What is the item just read',
      ],
      [
        'Keyboard focus',
        'The element that receives key input',
        <>
          <Kbd>Tab</Kbd> / <Kbd>Shift</Kbd>-<Kbd>Tab</Kbd>
        </>,
        'Where do typed letters go',
      ],
      [
        'Current group',
        'The area or group you are interacting with. Once inside, navigation is limited to it',
        <>
          Enter with <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>↓</Kbd>, leave with <Kbd>VO</Kbd>-
          <Kbd>Shift</Kbd>-<Kbd>↑</Kbd>
        </>,
        'Which group am I in now, and did I leave',
      ],
    ],
    after: (
      <>
        The guide says the VoiceOver cursor and keyboard focus are synchronized by default, set to
        follow each other. They still come apart at moments, so know the keys that align them.{' '}
        <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>F4</Kbd> moves the VoiceOver cursor to keyboard focus,
        and <Kbd>VO</Kbd>-<Kbd>Command</Kbd>-<Kbd>F4</Kbd> moves keyboard focus to the VoiceOver
        cursor. <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>F3</Kbd> toggles the synchronization
        temporarily. An item’s default action runs with <Kbd>VO</Kbd>-<Kbd>Space</Kbd>.
      </>
    ),
    orderTitle: 'The order to check when input lands elsewhere',
    order: [
      <>
        Silence speech with <Kbd>Control</Kbd>.
      </>,
      <>Type one letter and see on screen where it went. That place is keyboard focus.</>,
      <>
        Bring the VoiceOver cursor to focus with <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>F4</Kbd> and
        hear whether the item read is that same field.
      </>,
      <>
        If you were inside a group, leave with <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>↑</Kbd> and find
        it again.
      </>,
      'Record after which operation they came apart. That operation is the step where the difference arose.',
    ],
  },
};

export const CursorSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.cursor.id}>
      <DocH2 {...toc.cursor} />
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <p>
        <strong className="text-text-default">{c.orderTitle}</strong>
      </p>
      <Steps items={c.order} />
    </section>
  );
};
