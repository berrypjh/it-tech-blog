import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      'F-01의 순서는 “회차 상세 V03에서 음소거할 수 있다”는 대안에 기대고 있습니다. 대안은 고정된 사실이 아닙니다. 다음 배포에서 바뀔 수 있습니다.',
    predict:
      '먼저 예상해 보세요. 다음 배포에서 회차 상세의 음소거 버튼이 없어진다면 F-01의 순서는 그대로일까요?',
    firstTitle: '풀이 1: 대안이 남아 있을 때',
    first: [
      'F-02가 가장 앞섭니다. 대안이 없고, 제한 시간 안에 응답하지 못하면 입력한 내용을 잃습니다.',
      'F-01이 그다음입니다. 목록에서는 과업이 막히지만 회차 상세에서 끝낼 수 있습니다. 다만 그 대안은 단계가 늘고 사용자가 알아야 하므로 동등하지 않습니다. 그래서 유예하지 않고 같은 배포 안에서 고칩니다.',
      'F-03이 마지막입니다. 과업을 막지 않습니다.',
    ],
    secondTitle: '풀이 2: 대안이 사라질 때',
    second: [
      '회차 상세의 음소거가 없어지면 F-01은 “동등하지 않은 대안이 있음”에서 “대안 없음”으로 바뀝니다. 한 회차만 음소거하는 과업이 완전히 막힙니다.',
      'F-01은 F-02와 같은 “배포 전에 반드시 조치”가 됩니다. 둘 사이에서는 복구할 수 없는 손실과 시간 제약이 있는 F-02가 여전히 앞서지만, F-01을 다음 배포로 미루는 선택지는 없어집니다.',
      '또는 대안을 없애는 그 변경을 F-01을 고칠 때까지 미룹니다. 어느 쪽이든 순서를 다시 정했다는 사실과 이유를 기록합니다.',
    ],
    caption: '두 풀이의 비교',
    head: ['발견', '대안이 남아 있을 때', '대안이 사라질 때'],
    rows: [
      ['F-01', '2번째. 같은 배포 안에서 조치', '배포 전 반드시 조치. 미룰 수 없음'],
      ['F-02', '1번째. 배포 전 반드시 조치', '1번째. 배포 전 반드시 조치'],
      ['F-03', '3번째. 유예할 수 있음', '3번째. 유예할 수 있음'],
    ],
    answer:
      '그대로가 아닙니다. 발견 자체는 바뀌지 않았는데 주변 조건이 바뀌어 순서가 달라졌습니다. 순서의 근거를 문장으로 적어 두면 어떤 조건이 바뀔 때 다시 봐야 하는지 알 수 있습니다.',
    change:
      '바꿔 볼 조건: F-02의 재인증 창에 “시간 연장”이 생겨 제한 시간이 없어진다면 F-02의 심각도 칸과 순서의 근거가 어떻게 바뀌는지 적어 보세요. 키보드로 버튼에 이를 수 없다는 사실은 그대로입니다.',
  },
  en: {
    intro:
      'The order of F-01 leans on the alternative “muting is possible on session detail V03”. An alternative is not a fixed fact. It can change in the next release.',
    predict:
      'Predict first. If the mute button on session detail is removed in the next release, does the order of F-01 stay?',
    firstTitle: 'Solution 1: while the alternative remains',
    first: [
      'F-02 comes first. There is no alternative, and input is lost if no response is made within the time limit.',
      'F-01 is next. The task is blocked in the list but can be finished on session detail. That alternative has more steps and the user must know of it, so it is not equivalent. So it is not deferred and is fixed within the same release.',
      'F-03 is last. It does not block a task.',
    ],
    secondTitle: 'Solution 2: when the alternative disappears',
    second: [
      'With muting on session detail gone, F-01 changes from “a non-equivalent alternative exists” to “no alternative”. The task of muting one session only is completely blocked.',
      'F-01 becomes “must be acted on before release”, the same as F-02. Between the two, F-02 with its unrecoverable loss and time constraint still comes first, but the option of postponing F-01 to the next release is gone.',
      'Or postpone the change that removes the alternative until F-01 is fixed. Either way, record that the order was set again and why.',
    ],
    caption: 'Comparing the two solutions',
    head: ['Finding', 'While the alternative remains', 'When the alternative disappears'],
    rows: [
      [
        'F-01',
        'Second. Acted on within the same release',
        'Must be acted on before release. Cannot be postponed',
      ],
      ['F-02', 'First. Must be acted on before release', 'First. Must be acted on before release'],
      ['F-03', 'Third. May be deferred', 'Third. May be deferred'],
    ],
    answer:
      'It does not stay. The finding itself did not change, but a surrounding condition did, and the order changed. Writing the grounds for the order as sentences shows which condition, when changed, calls for another look.',
    change:
      'A condition to change: write how the severity cell and the grounds for the order of F-02 change if the re-authentication window gains “extend time” and the time limit goes away. The fact that the button cannot be reached by keyboard stays.',
  },
};

export const AlternativeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.alt.id}>
      <DocH2 {...toc.alt} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocH3>{c.firstTitle}</DocH3>
      <ol>
        {c.first.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
      <DocH3>{c.secondTitle}</DocH3>
      <ol>
        {c.second.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.change}</p>
    </section>
  );
};
