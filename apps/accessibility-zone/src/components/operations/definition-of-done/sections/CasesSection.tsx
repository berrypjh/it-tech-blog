import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '인수표와 조건부 기록이 있어도 판단이 어려운 경우가 있습니다. 세 가지를 풀어 봅니다. 먼저 각 경우에 지금 상태가 무엇이고 누가 다음 조치를 해야 하는지 직접 적어 보세요.',
    caption: '세 가지 경우 (가상)',
    head: ['경우', '상황'],
    rows: [
      [
        '기한만 넘긴 상태',
        '시나리오 2의 만료일이 지났음. 고치지 않았고, 유예를 연장한다는 기록도 없음. 서비스는 그대로 운영 중',
      ],
      [
        '담당 부재',
        '재검증 담당이던 접근성 담당이 조직을 떠났음. 조건부 기록의 담당 칸에는 그 역할이 그대로 적혀 있음',
      ],
      [
        '엇갈린 평가',
        '검토자는 대안(오류 요약)이 충분하다고 봄. 사용자 참여 평가에서는 참여자 3명 중 2명이 오류 요약을 찾지 못했다는 가상의 관찰이 있음',
      ],
    ],
    solutionTitle: '풀이',
    solutionCaption: '세 경우의 상태와 다음 조치',
    solutionHead: ['경우', '지금 상태', '누가 무엇을 하는가'],
    solution: [
      [
        '기한만 넘긴 상태',
        '차단. “조건부”가 아님. 만료 후 조치가 이미 정해져 있었음',
        '배포 책임자가 다음 배포를 멈추거나, 여섯 항목을 다시 채워 새로 승인함. 조용히 연장하지 않음',
      ],
      [
        '담당 부재',
        '소유자 없는 위험. 재검증이 일어나지 않을 상태',
        '그 행의 결정권자(배포 책임자)가 새 담당을 지정하고 기록을 고침. 지정할 때까지 결정권자가 담당임',
      ],
      [
        '엇갈린 평가',
        '대안의 유효성이 미확인으로 돌아감. 검토자의 판단과 사용자 관찰은 다른 근거임',
        '조건부 기록의 “대안의 유효성”을 고쳐 쓰고, 승인 역할이 다시 판단함. 관찰한 수를 그대로 적음',
      ],
    ],
    after:
      '세 경우의 공통점은 기록이 현실과 어긋났다는 것입니다. 기한이 지났는데 “조건부”로 남아 있고, 사람이 없는데 담당이 적혀 있고, 대안이 통하지 않는데 “유효”로 적혀 있습니다. 인수표는 한 번 쓰고 끝나는 문서가 아니고, 만료일과 담당이 바뀔 때마다 다시 읽는 문서입니다.',
    disagree:
      '엇갈린 평가에서 한쪽을 버리지 않습니다. 검토자가 코드와 화면에서 확인한 것도 사실이고, 참여자 2명이 찾지 못한 것도 사실입니다. 참여자 3명의 결과로 모든 사용자를 말할 수는 없지만, 대안이 “검증됐다”는 말은 더 이상 쓸 수 없습니다.',
    change:
      '바꿔 볼 조건: 시나리오 2에서 만료일이 “다음 정기 배포일”이 아니라 비어 있었다면 첫 번째 경우의 풀이가 어떻게 달라지는지 적어 보세요.',
  },
  en: {
    intro:
      'Even with a handover table and a conditional record, some cases are hard to judge. Work through three. First write for yourself what the current state is in each case and who must take the next action.',
    caption: 'Three cases (fictional)',
    head: ['Case', 'Situation'],
    rows: [
      [
        'Simply overdue',
        'The expiry date of scenario 2 has passed. It was not fixed, and there is no record extending the deferral. The service is running as before',
      ],
      [
        'No owner',
        'The accessibility lead who was the retest owner has left the organization. The owner cell of the conditional record still names that role',
      ],
      [
        'Diverging assessments',
        'The reviewer considers the alternative (the error summary) sufficient. In an evaluation with users there is a fictional observation that 2 of 3 participants did not find the error summary',
      ],
    ],
    solutionTitle: 'Solution',
    solutionCaption: 'State and next action for the three cases',
    solutionHead: ['Case', 'Current state', 'Who does what'],
    solution: [
      [
        'Simply overdue',
        'Blocking. Not “conditional”. The action after expiry was already set',
        'The release owner stops the next release, or fills in the six items again and approves anew. No silent extension',
      ],
      [
        'No owner',
        'A risk without an owner. A state in which the retest will not happen',
        'The decision owner of that row (the release owner) names a new owner and corrects the record. Until then the decision owner is the owner',
      ],
      [
        'Diverging assessments',
        'The validity of the alternative returns to unknown. The reviewer’s judgment and the user observation are different evidence',
        'Rewrite “validity of the alternative” in the conditional record, and the approving role judges again. Write the observed counts as they are',
      ],
    ],
    after:
      'What the three cases share is that the record drifted from reality. The deadline passed but it still says “conditional”; the person is gone but an owner is named; the alternative does not work but it says “valid”. A handover table is not a document written once; it is read again whenever an expiry date or an owner changes.',
    disagree:
      'In diverging assessments neither side is thrown out. What the reviewer confirmed in code and on screen is a fact, and that 2 participants did not find it is a fact. Three participants cannot speak for all users, but the alternative can no longer be called “verified”.',
    change:
      'A condition to change: write how the solution to the first case differs if the expiry date in scenario 2 had been empty and not “the date of the next regular release”.',
  },
};

export const CasesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.cases.id}>
      <DocH2 {...toc.cases} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <DocH3>{c.solutionTitle}</DocH3>
      <DocTable caption={c.solutionCaption} head={c.solutionHead} rows={c.solution} />
      <p>{c.after}</p>
      <p>{c.disagree}</p>
      <p>{c.change}</p>
    </section>
  );
};
