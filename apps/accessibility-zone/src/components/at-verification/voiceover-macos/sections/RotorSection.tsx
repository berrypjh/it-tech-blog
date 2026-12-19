import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Kbd } from '@/components/shared/Kbd';
import { Steps } from '@/components/shared/Steps';

import { ReturnNote, TaskLink } from '../../shared/tasks';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      'Rotor는 페이지의 항목을 종류별 목록으로 보여 주는 VoiceOver의 창입니다. 제목만, 링크만, 폼 컨트롤만 모아 볼 수 있어 긴 페이지에서 과업의 시작 지점을 찾을 때 씁니다.',
    orderTitle: 'Rotor를 쓰는 순서',
    order: [
      <>
        <Kbd>VO</Kbd>-<Kbd>U</Kbd>로 Rotor를 엽니다.
      </>,
      <>
        <Kbd>←</Kbd> · <Kbd>→</Kbd>로 원하는 목록(예: 제목, 폼 컨트롤)이 들릴 때까지 넘깁니다.
      </>,
      <>
        <Kbd>↑</Kbd> · <Kbd>↓</Kbd>로 목록 안의 항목을 찾습니다.
      </>,
      <>
        <Kbd>Return</Kbd>이나 <Kbd>Space</Kbd>로 그 항목으로 갑니다. 고르지 않고 닫으려면{' '}
        <Kbd>Esc</Kbd>를 누릅니다.
      </>,
    ],
    missing:
      'Rotor에 어떤 목록이 나오는지는 페이지의 내용과 VoiceOver 유틸리티의 Web Rotor 설정에 따라 다릅니다. 찾는 항목이 Rotor에 없다고 곧바로 페이지의 결함으로 적지 않습니다. 먼저 그 범주가 설정에서 켜져 있는지 보고, VO-→로 순서대로 읽어 가며 그 항목이 실제로 무엇으로 읽히는지 대조합니다.',
    caption: 'VoiceOver로 하는 세 과업 (절차 안내이며 실측 결과가 아님)',
    head: ['과업', '순서', '기록할 것'],
    rows: (locale: Locale) => [
      [
        <TaskLink key="t" locale={locale} task="T1" />,
        <>
          Rotor의 제목 목록에서 “예제: 배송 메모”를 찾아 갑니다. <Kbd>VO</Kbd>-<Kbd>→</Kbd>로
          체크박스까지 읽어 가서 <Kbd>VO</Kbd>-<Kbd>Space</Kbd>로 켜고, 바뀐 상태를 다시 듣습니다
        </>,
        '제목이 Rotor의 제목 목록에 있었는지. 체크박스의 이름과 켜짐 · 꺼짐을 조작 전후에 알 수 있었는지',
      ],
      [
        <TaskLink key="t" locale={locale} task="T2" />,
        <>
          <Kbd>Tab</Kbd>으로 입력란에 가서 값을 넣고 제출합니다. 제출 뒤 읽는 위치와 초점이 어디
          있는지 확인합니다. Rotor의 링크 목록이나 <Kbd>VO</Kbd>-<Kbd>→</Kbd>로 요약의 링크를 세고,
          이메일 링크를 실행한 뒤 바로 입력해 봅니다
        </>,
        '오류가 몇 개인지 알 수 있었는지. 링크를 실행한 뒤 키보드 초점이 입력란에 있어 바로 고칠 수 있었는지. 다시 제출한 뒤 수가 1로 줄었는지',
      ],
      [
        <TaskLink key="t" locale={locale} task="T3" />,
        <>
          <Kbd>Tab</Kbd>으로 “행사 도시” 칸에 가서 입력합니다. <Kbd>Tab</Kbd> · <Kbd>Shift</Kbd>-
          <Kbd>Tab</Kbd>으로 가상 서버의 버튼에 다녀옵니다. <Kbd>↓</Kbd>로 후보를 가리키고{' '}
          <Kbd>Esc</Kbd> 취소와 <Kbd>Return</Kbd> 확정을 각각 해 봅니다
        </>,
        '돌아왔을 때 키보드 초점과 읽는 위치. ↓를 누른 뒤 가리키는 후보를 알 수 있었는지. 후보를 읽으려고 VO 커서를 목록으로 옮겼다면 그 뒤에도 입력란에서 계속 입력할 수 있었는지',
      ],
    ],
    vary: '바꿔 볼 조건: T1을 Rotor로 한 번, VO-→ 순차 탐색으로 한 번 해 보고 닿는 순서를 견주어 보세요. 그다음 Web Rotor 설정에서 범주 하나를 끄고 같은 항목을 찾아보고, 끝나면 되돌립니다.',
  },
  en: {
    intro:
      'The rotor is a VoiceOver panel that shows the page’s items as lists by type. It can gather only headings, only links, or only form controls, so it is used to find where a task starts on a long page.',
    orderTitle: 'The order for using the rotor',
    order: [
      <>
        Open the rotor with <Kbd>VO</Kbd>-<Kbd>U</Kbd>.
      </>,
      <>
        Press <Kbd>←</Kbd> or <Kbd>→</Kbd> until you hear the list you want (for example headings or
        form controls).
      </>,
      <>
        Find the item in the list with <Kbd>↑</Kbd> or <Kbd>↓</Kbd>.
      </>,
      <>
        Jump to it with <Kbd>Return</Kbd> or <Kbd>Space</Kbd>. To close without choosing, press{' '}
        <Kbd>Esc</Kbd>.
      </>,
    ],
    missing:
      'Which lists the rotor offers depends on the page’s content and the Web Rotor settings in VoiceOver Utility. An item missing from the rotor is not written down as a page defect right away. First see whether that category is turned on in settings, then read in order with VO-→ and cross-check what the item is actually read as.',
    caption: 'Three tasks with VoiceOver (a procedure guide, not measured results)',
    head: ['Task', 'Order', 'What to record'],
    rows: (locale: Locale) => [
      [
        <TaskLink key="t" locale={locale} task="T1" />,
        <>
          Find “Example: Delivery note” in the rotor’s headings list and go there. Read on to the
          checkbox with <Kbd>VO</Kbd>-<Kbd>→</Kbd>, turn it on with <Kbd>VO</Kbd>-<Kbd>Space</Kbd>,
          and hear the new state again
        </>,
        'Whether the heading was in the rotor’s headings list. Whether the checkbox’s name and on or off state could be known before and after',
      ],
      [
        <TaskLink key="t" locale={locale} task="T2" />,
        <>
          Go to the fields with <Kbd>Tab</Kbd>, enter the values, and submit. After submitting,
          check where the reading position and focus are. Count the summary links with the rotor’s
          links list or <Kbd>VO</Kbd>-<Kbd>→</Kbd>, activate the email link, and try typing right
          away
        </>,
        'Whether the number of errors could be known. Whether keyboard focus was in the field after activating the link, so you could fix it at once. Whether the count dropped to 1 after resubmitting',
      ],
      [
        <TaskLink key="t" locale={locale} task="T3" />,
        <>
          Go to the “Event city” field with <Kbd>Tab</Kbd> and type. Visit the simulated server’s
          buttons with <Kbd>Tab</Kbd> and <Kbd>Shift</Kbd>-<Kbd>Tab</Kbd> and come back. Move to a
          suggestion with <Kbd>↓</Kbd>, then try <Kbd>Esc</Kbd> to cancel and <Kbd>Return</Kbd> to
          commit, each in turn
        </>,
        'Keyboard focus and reading position on return. Whether the active suggestion could be known after ↓. If you moved the VO cursor into the list to read suggestions, whether you could still keep typing in the field afterwards',
      ],
    ],
    vary: 'Conditions to change: do T1 once with the rotor and once by reading in order with VO-→, and compare the order of what you reach. Then turn off one category in the Web Rotor settings, look for the same item, and put it back afterwards.',
  },
};

export const RotorSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.rotor.id}>
      <DocH2 {...toc.rotor} />
      <p>{c.intro}</p>
      <p>
        <strong className="text-text-default">{c.orderTitle}</strong>
      </p>
      <Steps items={c.order} />
      <p>{c.missing}</p>
      <ReturnNote locale={locale} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <p>{c.vary}</p>
    </section>
  );
};
