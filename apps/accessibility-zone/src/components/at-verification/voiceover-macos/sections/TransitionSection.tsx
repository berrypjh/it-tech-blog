import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { Kbd } from '@/components/shared/Kbd';
import { Steps } from '@/components/shared/Steps';

import { TaskLink } from '../../shared/tasks';
import { getToc } from '../toc';

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        마지막으로 경계를 넘는 과업을 한 번 합니다. <TaskLink locale={locale} task="T6" />의
        프레임은 부모 문서 안에 든 별도의 문서입니다. 들어가서 조작하고, 다음 본문으로 나오는 세
        구간을 따로 기록합니다.
      </>
    ),
    orderTitle: '전이 과업의 순서',
    order: [
      <>
        프레임 앞의 건너뛰기 링크에서 시작합니다. <Kbd>VO</Kbd>-<Kbd>→</Kbd>로 다음 항목으로 가서
        프레임에 닿았다는 것과 프레임의 목적을 알 수 있는지 적습니다.
      </>,
      <>
        프레임 안으로 들어갑니다. 한 번에 들어가지지 않고 그룹으로 읽히면 <Kbd>VO</Kbd>-
        <Kbd>Shift</Kbd>-<Kbd>↓</Kbd>로 진입합니다. 진입에 어떤 조작이 필요했는지 적습니다.
      </>,
      <>
        안에서 경로를 여는 항목을 찾아 <Kbd>VO</Kbd>-<Kbd>Space</Kbd>로 펼치고, 세 단계를 읽습니다.
      </>,
      <>
        프레임에서 나옵니다. 그룹에 진입했었다면 <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>↑</Kbd>로 나온
        뒤 <Kbd>VO</Kbd>-<Kbd>→</Kbd>로 프레임 뒤의 버튼과 상태 글을 읽습니다.
      </>,
      <>
        같은 구간을 <Kbd>Tab</Kbd>만으로 한 번 더 합니다. 읽는 위치로 지난 순서와 초점으로 지난
        순서를 견줍니다.
      </>,
      '나오지 못하면 멈추고, 본문의 글로 된 같은 경로로 과업을 끝낸 뒤 그 사실을 기록합니다.',
    ],
    caption: '따로 재현할 두 상황 (고정 사례이며 실측이 아님)',
    head: ['상황', '재현하는 법', '기록할 것', '읽는 법'],
    rows: [
      [
        '읽는 위치는 바뀌었지만 초점은 바뀌지 않음',
        'VO-→로 입력란까지 읽어 간 뒤 글자를 하나 쳐서 어디에 들어가는지 봄',
        '읽은 항목, 글자가 들어간 곳, 동기화 설정 값',
        '설정과 조작에 따라 생길 수 있는 상태. VO-Command-F4나 Tab으로 초점을 맞춘 뒤 입력되면 과업은 가능',
      ],
      [
        '실제로 입력할 수 없음',
        'Tab으로 입력란에 초점을 두고, VO-Shift-F4로 읽는 위치도 맞춘 뒤 글자를 침',
        '초점이 입력란에 있었다는 근거(화면의 포커스 표시), 그래도 입력되지 않았다는 것, Quick Nav와 VO 잠금 상태',
        'Quick Nav와 VO 잠금이 꺼져 있는데도 입력되지 않으면 과업 실패. 키보드만으로 한 기록과 견줌',
      ],
    ],
    calloutTitle: '읽는 위치가 움직였다고 초점이 움직인 것은 아닙니다',
    callout:
      'VoiceOver 커서로 프레임 안이나 후보 목록을 읽을 수 있었다는 것은 내용이 노출됐다는 근거입니다. 그곳에서 조작할 수 있다는 근거는 아닙니다. 조작은 키보드 초점이나 VO-Space의 기본 동작으로 일어나므로, 읽을 수 있었는지와 조작할 수 있었는지를 다른 줄에 적습니다.',
    close:
      '이 페이지의 절차로 얻은 기록은 macOS의 Safari와 VoiceOver 한 조합의 것입니다. iPhone의 VoiceOver는 제스처와 로터가 다르므로 다음 페이지에서 따로 다룹니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        Last, do one task that crosses a boundary. The frame in{' '}
        <TaskLink locale={locale} task="T6" /> is a separate document inside the parent document.
        Record three stretches apart: entering, operating, and leaving to the following body.
      </>
    ),
    orderTitle: 'The order of the transition task',
    order: [
      <>
        Start at the skip link before the frame. Go to the next item with <Kbd>VO</Kbd>-<Kbd>→</Kbd>{' '}
        and write whether you can tell that you reached a frame and what it is for.
      </>,
      <>
        Go into the frame. If it does not enter in one step and is read as a group, enter with{' '}
        <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-<Kbd>↓</Kbd>. Write which operation entering took.
      </>,
      <>
        Inside, find the item that opens the route, expand it with <Kbd>VO</Kbd>-<Kbd>Space</Kbd>,
        and read the three steps.
      </>,
      <>
        Leave the frame. If you entered a group, leave with <Kbd>VO</Kbd>-<Kbd>Shift</Kbd>-
        <Kbd>↑</Kbd>, then read the button and state text after the frame with <Kbd>VO</Kbd>-
        <Kbd>→</Kbd>.
      </>,
      <>
        Do the same stretch once more with <Kbd>Tab</Kbd> only. Compare the order passed by reading
        position with the order passed by focus.
      </>,
      'If you cannot leave, stop, finish the task with the same route in text in the body, and record that fact.',
    ],
    caption: 'Two situations to reproduce separately (fixed cases, not measurements)',
    head: ['Situation', 'How to reproduce', 'What to record', 'How to read it'],
    rows: [
      [
        'The reading position moved but focus did not',
        'Read on to a text field with VO-→, then type one letter and see where it goes',
        'The item read, where the letter went, the synchronization setting',
        'A state that settings and operation can produce. If typing works after aligning focus with VO-Command-F4 or Tab, the task is possible',
      ],
      [
        'Input is really impossible',
        'Put focus in the field with Tab, align the reading position with VO-Shift-F4, then type',
        'Evidence that focus was in the field (the visible focus indicator), that typing still failed, and the Quick Nav and VO lock states',
        'If typing fails with Quick Nav and the VO lock off, the task fails. Compare with the keyboard-only record',
      ],
    ],
    calloutTitle: 'A reading position that moved does not mean focus moved',
    callout:
      'Being able to read inside the frame or the suggestion list with the VoiceOver cursor is evidence that the content is exposed. It is not evidence that you can operate there. Operation happens through keyboard focus or the default action of VO-Space, so write whether you could read and whether you could operate on different lines.',
    close:
      'A record from this page’s steps belongs to one combination, Safari and VoiceOver on macOS. VoiceOver on iPhone has different gestures and rotor, so the next page covers it separately.',
  },
};

export const TransitionSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.transition.id}>
      <DocH2 {...toc.transition} />
      <p>{c.intro(locale)}</p>
      <p>
        <strong className="text-text-default">{c.orderTitle}</strong>
      </p>
      <Steps items={c.order} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>{c.close}</p>
    </section>
  );
};
