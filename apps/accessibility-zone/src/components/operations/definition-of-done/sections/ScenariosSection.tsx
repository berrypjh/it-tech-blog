import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '배포 직전에 같은 수정이 두 가지 상태로 올라올 수 있습니다. 아래 판단은 가상의 팀이 정한 예시 정책입니다. 어떤 조직에나 맞는 규칙이 아니고, 법적 요구를 대신하지도 않습니다.',
    predict:
      '먼저 예상해 보세요. 두 시나리오 모두 자동 검사 한 건이 실패한 상태입니다. 둘 다 같은 판단을 받을까요?',
    caption: '같은 수정, 두 시나리오 (가상의 예시 정책)',
    head: [
      '항목',
      '시나리오 1: 필수 경로 차단 · 우회 없음',
      '시나리오 2: 검증된 임시 대안 · 남은 위험 있음',
    ],
    rows: [
      [
        '상태',
        '수정이 회차 목록에만 들어가고 회차 상세에는 빠짐. 다음 배포에서 회차 상세의 음소거가 없어져 목록이 유일한 경로가 됨. 목록의 이름 검사는 실패',
        '수정이 두 화면에 들어감. 이름 검사는 통과. 저장 실패 때 오류가 버튼의 설명으로 이어지는지 보는 검사 한 건이 실패',
      ],
      [
        '사용자에게 일어나는 일',
        '한 회차만 음소거하는 과업을 끝낼 방법이 없음',
        '저장이 실패했을 때 오류를 찾기 어려움. 화면의 알림 영역에서는 오류를 읽을 수 있음',
      ],
      ['대안', '없음', '화면 상단의 오류 요약. 접근성 담당이 두 화면에서 직접 확인함'],
      ['판단', '출시 중단', '조건부 출시'],
      [
        '근거',
        '필수 과업이 막히고 돌아갈 길이 없음',
        '과업은 끝낼 수 있고 대안이 확인됨. 실패한 검사는 그대로 실패로 남김',
      ],
      [
        '다음 조치',
        '수정을 두 화면에 넣거나, 회차 상세의 음소거를 없애는 변경을 미룸',
        '아래 여섯 항목을 모두 채운 조건부 기록을 남김',
      ],
    ],
    answer:
      '같지 않습니다. 실패한 검사의 수는 같지만 사용자에게 일어나는 일이 다릅니다. 시나리오 1은 멈추고, 시나리오 2는 조건을 붙입니다.',
    condCaption: '시나리오 2의 조건부 기록 (가상의 채운 예)',
    condHead: ['항목', '내용'],
    cond: [
      ['승인 역할', '배포 책임자. 접근성 담당의 의견을 함께 적음'],
      [
        '남는 영향',
        '저장 실패 때 오류가 버튼과 이어지지 않아, 어느 회차의 오류인지 찾는 데 시간이 걸림',
      ],
      [
        '대안의 유효성',
        '화면 상단의 오류 요약에 회차 이름이 있음. 두 소비 화면에서 직접 확인함. 보조기술 조합에서의 확인은 미실행',
      ],
      ['만료일', '다음 정기 배포일'],
      ['재검증 담당', '접근성 담당'],
      ['만료 후 조치', '만료일까지 고치지 못하면 이 항목은 차단으로 바뀌고, 다음 배포를 멈춤'],
    ],
    six: '조건부 처리에는 여섯 항목이 모두 있어야 합니다. 하나라도 비면 조건부가 아니라 그냥 미룬 것입니다. 특히 만료일과 만료 후 조치가 없으면 유예는 끝나지 않습니다.',
    keepTitle: '유예는 실패를 지우지 않습니다',
    keep: '조건부로 출시했어도 실패한 검사는 실패로 남습니다. 검사를 끄거나 기대값을 바꿔 통과로 만들지 않습니다. 기록에는 “실패, 조건부 승인, 만료일”이 함께 보여야 하고, 다음에 보는 사람이 실패 사실을 그대로 볼 수 있어야 합니다.',
  },
  en: {
    intro:
      'Just before release, the same fix can come up in two states. The judgments below are an example policy set by a fictional team. They are not a rule that fits every organization, and they do not replace legal requirements.',
    predict:
      'Predict first. In both scenarios one automated check is failing. Do both get the same judgment?',
    caption: 'The same fix, two scenarios (fictional example policy)',
    head: [
      'Item',
      'Scenario 1: essential path blocked, no way around',
      'Scenario 2: verified temporary alternative, remaining risk',
    ],
    rows: [
      [
        'State',
        'The fix went into the session list only and is missing from session detail. The next release removes muting from session detail, making the list the only path. The name check on the list fails',
        'The fix went into both screens. The name check passes. One check fails: whether the error is tied to the button as its description when saving fails',
      ],
      [
        'What happens to the user',
        'There is no way to finish the task of muting one session only',
        'When saving fails, the error is hard to find. The error can be read in the notification region of the screen',
      ],
      [
        'Alternative',
        'None',
        'The error summary at the top of the screen. The accessibility lead confirmed it on both screens directly',
      ],
      ['Judgment', 'Stop the release', 'Conditional release'],
      [
        'Grounds',
        'An essential task is blocked with no way around',
        'The task can be finished and the alternative is confirmed. The failed check stays failed',
      ],
      [
        'Next action',
        'Put the fix into both screens, or postpone the change that removes muting from session detail',
        'Leave a conditional record with all six items below filled in',
      ],
    ],
    answer:
      'Not the same. The number of failed checks is the same, but what happens to the user differs. Scenario 1 stops, and scenario 2 attaches conditions.',
    condCaption: 'Conditional record for scenario 2 (fictional filled-in example)',
    condHead: ['Item', 'Content'],
    cond: [
      ['Approving role', 'Release owner. The accessibility lead’s opinion is written alongside'],
      [
        'Remaining impact',
        'On a save failure the error is not tied to the button, so finding which session the error belongs to takes time',
      ],
      [
        'Validity of the alternative',
        'The error summary at the top of the screen includes the session name. Confirmed directly on both consumer screens. The check in assistive technology combinations is not run',
      ],
      ['Expiry date', 'The date of the next regular release'],
      ['Retest owner', 'Accessibility lead'],
      [
        'Action after expiry',
        'If not fixed by the expiry date, this item turns into blocking and the next release stops',
      ],
    ],
    six: 'Conditional handling must have all six items. If even one is empty, it is not conditional, just postponed. Without an expiry date and an action after expiry in particular, the deferral never ends.',
    keepTitle: 'A deferral does not erase the failure',
    keep: 'Even after a conditional release, the failed check stays failed. Do not turn the check off or change its expectation to make it pass. The record must show “failed, conditionally approved, expiry date” together, and the next person to look must be able to see the failure as it is.',
  },
};

export const ScenariosSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.scenarios.id}>
      <DocH2 {...toc.scenarios} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <DocTable caption={c.condCaption} head={c.condHead} rows={c.cond} />
      <p>{c.six}</p>
      <Callout variant="pitfall" title={c.keepTitle}>
        {c.keep}
      </Callout>
    </section>
  );
};
