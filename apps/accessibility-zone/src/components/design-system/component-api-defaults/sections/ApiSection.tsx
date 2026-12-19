import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const apiCode = `// 예시 API (이 페이지의 신규 제안). 공용 패키지에 있는 컴포넌트가 아니다
type MuteControlProps = {
  id: string;
  label: string; // 보이는 글자이자 이름. 필수
  pressed: boolean;
  onPressedChange: (next: boolean) => void;
  unavailable?: boolean; // 잠시 쓸 수 없음
  description: string; // 버튼 옆에 보이는 설명
  invalid?: boolean; // 설명이 오류일 때
};`;

const iconCode = `// 아이콘만 보이는 변형을 둔다면: 이름이 필요한 조합을 타입으로 묶는다 (정적 예)
type Named =
  | { label: string; icon?: ReactNode } // 보이는 글자가 이름
  | { icon: ReactNode; accessibleName: string }; // 글자가 없으면 이름을 따로 요구

// 타입은 통과하지만 이름이 없는 경우. 실행 중이나 콘텐츠 검수에서 잡아야 한다
<MuteControl label="" … />
<MuteControl label={t('mute.s17')} … /> // 번역 키가 비어 있으면 빈 이름`;

const wrongCode = `// 잘못된 조합 (설명용 코드, 실행하지 않음)
<button {...rest} type="button" aria-pressed={pressed}>   // rest가 뒤에 오면 덮인다
<button type="button" aria-pressed={pressed} {...rest}>   // role · aria-label · onClick이 덮임
<MuteControl pressed defaultPressed … />                  // 제어형과 비제어형을 섞음
<MuteControl label={pressed ? '음소거 해제' : '음소거'} … /> // 이름이 상태에 따라 바뀜`;

const content = {
  ko: {
    intro:
      '과업은 다른 팀의 개발자가 이 토글을 가져다 쓸 때, 설명서를 읽지 않아도 이름과 상태가 빠지지 않게 하는 것입니다. 그래서 잘못 쓰기 어려운 모양부터 정합니다.',
    predict: '먼저 예상해 보세요. label을 필수 문자열로 정하면 이름 없는 버튼은 사라질까요?',
    apiLabel: '예시 API: 음소거 토글',
    caption: 'prop마다 막으려는 실수',
    head: ['prop', '정한 것', '막으려는 실수'],
    rows: [
      ['label', '필수. 보이는 글자가 곧 이름', '아이콘만 넣고 이름을 빠뜨림'],
      [
        'pressed · onPressedChange',
        '제어형 하나. 다음 값을 인자로 넘김',
        '안과 밖의 상태가 어긋남, 한 번에 두 번 바뀜',
      ],
      [
        'unavailable',
        '잠시 쓸 수 없음을 한 가지 방식으로',
        '소비자마다 다른 속성으로 비활성을 표현',
      ],
      ['description', '버튼 옆에 보이고 버튼의 설명으로 이어짐', '대기 · 오류를 색으로만 알림'],
      [
        '(없음) 나머지 속성 전개',
        '받지 않음',
        '밖에서 넘긴 role · aria-label · onClick이 계약을 덮음',
      ],
    ],
    answer:
      '사라지지 않습니다. 타입은 값이 문자열인지만 봅니다. 빈 문자열과 번역 누락은 타입을 통과합니다. 그래서 타입으로 막는 것과 실행 중이나 콘텐츠 검수에서 확인할 것을 나눠 적습니다.',
    iconLabel: '타입이 막는 것과 막지 못하는 것',
    wrongLabel: '잘못된 조합 (설명용 코드)',
    disabledCaption: 'disabled와 aria-disabled',
    disabledHead: ['', '네이티브 disabled', 'aria-disabled="true"'],
    disabled: [
      ['Tab 순서', '빠집니다', '남습니다'],
      ['누름', '브라우저가 막습니다', '막지 않습니다. 처리기에서 직접 무시해야 합니다'],
      ['초점이 있는 채로 바뀌면', '초점을 잃을 수 있습니다', '초점이 그대로 남습니다'],
      ['이 예제의 정책', '쓰지 않음', '저장 대기 동안 사용. 누름은 무시하고 설명으로 이유를 알림'],
    ],
    policy:
      '이 예제는 저장을 기다리는 동안 aria-disabled를 씁니다. 키보드로 누른 직후에 버튼이 disabled가 되면 초점이 갈 곳을 잃기 때문입니다. 이것은 이 예제의 정책이고 유일한 답은 아닙니다. 어느 쪽을 고르든 고른 이유와 누름을 막는 책임이 누구에게 있는지를 문서에 적습니다.',
    calloutTitle: '타입 검사의 통과가 보장하지 않는 것',
    callout:
      '타입 검사는 렌더된 이름이 무엇인지, 실패한 뒤 초점이 어디로 돌아가는지를 보지 않습니다. 그것은 19.3의 행동 검사와 실제 조작으로 확인합니다.',
  },
  en: {
    intro:
      'The task is that when a developer on another team picks up this toggle, the name and state do not go missing even without reading the manual. So start with a shape that is hard to misuse.',
    predict: 'Predict first. If label is a required string, do nameless buttons disappear?',
    apiLabel: 'Example API: mute toggle',
    caption: 'The mistake each prop tries to block',
    head: ['Prop', 'What it fixes', 'The mistake it tries to block'],
    rows: [
      [
        'label',
        'Required. The visible text is the name',
        'Putting in only an icon and leaving out the name',
      ],
      [
        'pressed, onPressedChange',
        'One controlled form. The next value is passed as the argument',
        'State inside and outside drifting apart, changing twice per press',
      ],
      [
        'unavailable',
        'One way to say temporarily unavailable',
        'Each consumer expressing disabled with a different attribute',
      ],
      [
        'description',
        'Visible beside the button and wired as its description',
        'Signalling waiting or error by color alone',
      ],
      [
        '(none) spreading other attributes',
        'Not accepted',
        'role, aria-label, or onClick passed from outside overriding the contract',
      ],
    ],
    answer:
      'They do not. Types only see that the value is a string. An empty string and a missing translation pass the types. So write apart what types block and what to confirm at run time or in content review.',
    iconLabel: 'What types block and what they cannot',
    wrongLabel: 'Wrong combinations (explanatory code)',
    disabledCaption: 'disabled and aria-disabled',
    disabledHead: ['', 'Native disabled', 'aria-disabled="true"'],
    disabled: [
      ['Tab order', 'Removed', 'Stays'],
      ['Press', 'Blocked by the browser', 'Not blocked. The handler must ignore it'],
      ['If it changes while focused', 'Focus can be lost', 'Focus stays'],
      [
        'Policy of this example',
        'Not used',
        'Used while a save is waiting. The press is ignored and the description gives the reason',
      ],
    ],
    policy:
      'This example uses aria-disabled while waiting for a save, because if the button becomes disabled right after a keyboard press, focus has nowhere to go. That is the policy of this example, not the only answer. Whichever you choose, write in the documentation why you chose it and who is responsible for blocking the press.',
    calloutTitle: 'What a passing type check does not guarantee',
    callout:
      'A type check does not look at what the rendered name is or where focus returns after a failure. Confirm those with the behavior checks of 19.3 and by real operation.',
  },
};

export const ApiSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.api.id}>
      <DocH2 {...toc.api} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <CodeBlock label={c.apiLabel} code={apiCode} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <CodeBlock label={c.iconLabel} code={iconCode} />
      <CodeBlock label={c.wrongLabel} code={wrongCode} tone="bad" />
      <DocTable caption={c.disabledCaption} head={c.disabledHead} rows={c.disabled} />
      <p>{c.policy}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
