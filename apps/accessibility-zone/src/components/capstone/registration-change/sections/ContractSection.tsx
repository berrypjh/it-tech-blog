import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `변경 이름:
바뀌는 계약 항목:
영향받는 화면 (회차 목록 / 확인 · 수정 / 그 밖):
필요한 증거와 맡는 사람:
| 역할 | 확인할 것 | 증거 ID | 상태 |
| --- | --- | --- | --- |
| 기획 | | | |
| 디자인 | | | |
| 콘텐츠 | | | |
| 개발 | | | |
| QA | | | |
| 출시 결정 | | | |
되돌리는 방법과 조건:
중단한 뒤 다시 시작하는 지점:
보조기술 사용자의 확인 (누가, 언제, 무엇을):`,
  en: `Change name:
Contract items that change:
Screens affected (session list / confirm · edit / other):
Evidence needed, and who takes it:
| Role | What to check | Evidence ID | Status |
| --- | --- | --- | --- |
| Planning | | | |
| Design | | | |
| Content | | | |
| Development | | | |
| QA | | | |
| Release decision | | | |
How to roll back, and under what condition:
Where to resume after stopping:
Check by assistive technology users (who, when, what):`,
};

const content = {
  ko: {
    intro:
      '고친 것은 다음 변경에서 다시 깨질 수 있습니다. 무엇이 지켜져야 하는지를 부품의 계약으로 적어 두면, 바꾸는 사람이 무엇을 다시 확인할지 알 수 있습니다. 여기서 부품은 BK-23의 회차 선택과 신청 확인 화면입니다. 공용 패키지로 옮기자는 뜻이 아닙니다.',
    contractCaption: '회차 선택과 신청 확인의 계약 (BK-23, 가상)',
    contractHead: ['항목', '지켜져야 하는 것'],
    contract: [
      [
        '입력 데이터',
        '회차는 번호 · 이름 · 시각을 가짐. 이름이 같을 수 있으므로 번호로 구별하고 선택도 번호로 기억',
      ],
      [
        '이름 · 설명 · 역할',
        '모든 조작 요소에 보이는 글자로 된 이름. 선택지는 묶음의 이름 아래. 오류는 해당 묶음의 설명으로 연결',
      ],
      [
        '키와 초점',
        '단계가 바뀌면 그 단계의 제목으로. 목록이 바뀔 때는 그대로. 창을 닫으면 연 버튼으로, 그 버튼이 없어졌으면 남은 제목으로',
      ],
      [
        '상태',
        '대기 · 빈 결과 · 오류 · 거절 · 확정 · 취소를 글로 알림. 마지막 요청의 응답만 반영. 기다리는 동안의 제출은 요청을 늘리지 않음',
      ],
      ['보존', '거절 · 재인증 · 이전으로 돌아와도 고른 회차와 신청 방식이 남음'],
      [
        '문구 · 테마 · 좁은 폭',
        '색이나 아이콘만으로 알리지 않음. 두 테마와 좁은 폭에서 글자가 잘리지 않고 가로 스크롤이 없음',
      ],
    ],
    dutyCaption: '두 화면의 책임과 반례',
    dutyHead: ['화면', '책임', '계약을 어긴 예'],
    duty: [
      [
        '회차 목록',
        '지금 고른 시간대의 결과만 보여 주고, 두 회차를 구별하게 함',
        '오후를 골랐는데 오전 목록이 보임. 이름이 같은 선택지가 둘',
      ],
      [
        '확인 · 수정',
        '무엇을 신청하거나 취소하는지 보여 주고, 돌아왔을 때 넣은 내용을 유지',
        '거절 뒤 신청 방식이 비어 있음. 취소 창에 어느 신청인지 없음',
      ],
    ],
    roles:
      '계약이 바뀌는 변경은 한 사람의 확인으로 끝나지 않습니다. 기획은 과업과 예외를, 디자인은 상태별 화면과 초점 자리를, 콘텐츠는 이름과 오류 문구를, 개발은 상태와 응답 순서를, QA는 기록과 재검증을, 출시 결정자는 남은 문제와 되돌릴 조건을 봅니다.',
    blankLabel: '변경 영향 기록 (복사해서 쓰기)',
    link: '소유자와 회귀 범위를 정하는 법은 ',
    linkMid: '에, 변경을 운영 기록으로 잇는 법은 ',
    linkTail: '에 있습니다.',
  },
  en: {
    intro:
      'What you fixed can break again at the next change. Writing down what must hold as the contract of the component tells whoever changes it what to check again. The component here is the session choice and the registration confirmation screens of BK-23. It does not mean moving them into a shared package.',
    contractCaption:
      'The contract of session choice and registration confirmation (BK-23, fictional)',
    contractHead: ['Item', 'What must hold'],
    contract: [
      [
        'Input data',
        'A session has a number, a name, and a time. Names can be the same, so sessions are told apart by number and the choice is remembered by number',
      ],
      [
        'Name, description, role',
        'A name in visible text for every control. Options sit under the name of their group. An error is connected as the description of its group',
      ],
      [
        'Keys and focus',
        'To the heading of the step when the step changes. Unmoved when the list changes. To the opening button when a window closes, and to a remaining heading if that button is gone',
      ],
      [
        'States',
        'Waiting, empty, error, rejection, confirmation, and cancellation are told in text. Only the response of the last request is applied. Submitting while waiting does not add a request',
      ],
      [
        'Keeping',
        'The chosen session and registration method stay after a rejection, re-authentication, or coming back',
      ],
      [
        'Wording, theme, narrow width',
        'Nothing is told by color or icon alone. In both themes and at a narrow width, text is not cut off and there is no horizontal scrolling',
      ],
    ],
    dutyCaption: 'Responsibilities of the two screens, and counterexamples',
    dutyHead: ['Screen', 'Responsibility', 'Example of breaking the contract'],
    duty: [
      [
        'Session list',
        'Show only the result of the time of day chosen now, and let the two sessions be told apart',
        'Afternoon was chosen but the morning list is shown. Two options have the same name',
      ],
      [
        'Confirm · edit',
        'Show what is being registered or cancelled, and keep what was entered on coming back',
        'The registration method is empty after a rejection. The cancel window does not say which registration',
      ],
    ],
    roles:
      'A change that alters the contract does not end with one person’s check. Planning looks at the task and exceptions, design at the screen and focus position of each state, content at names and error wording, development at state and response order, QA at records and re-verification, and the release decision maker at remaining problems and the rollback condition.',
    blankLabel: 'Change impact record (copy and use)',
    link: 'How to set owners and the regression scope is in ',
    linkMid: ', and how to carry a change into operating records is in ',
    linkTail: '.',
  },
};

export const ContractSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.contract.id}>
      <DocH2 {...toc.contract} />
      <p>{c.intro}</p>
      <DocTable caption={c.contractCaption} head={c.contractHead} rows={c.contract} />
      <DocTable caption={c.dutyCaption} head={c.dutyHead} rows={c.duty} />
      <p>{c.roles}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <p>
        {c.link}
        <PageLink locale={locale} id="ownership-and-regression" hash="final-task" />
        {c.linkMid}
        <PageLink locale={locale} id="feedback-and-change-management" hash="final-task" />
        {c.linkTail}
      </p>
    </section>
  );
};
