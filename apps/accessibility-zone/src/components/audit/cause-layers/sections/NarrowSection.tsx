import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '가설을 지우는 방법은 대조입니다. 같은 빌드, 같은 환경, 같은 입력 방식에서 한 번에 하나만 바꿉니다. 두 가지를 함께 바꾸면 결과가 달라져도 어느 쪽 때문인지 알 수 없습니다.',
    caption: '한 번에 하나씩 줄이는 순서 (예시 계획, 결과 칸은 직접 채움)',
    head: ['단계', '바꾸는 것 하나', '그대로 두는 것', '이 단계가 지우는 가설', '결과'],
    rows: [
      ['0', '바꾸지 않음. B 그대로', '—', '기준 관찰', '(직접 적기)'],
      [
        '1',
        '이름에 회차를 넣음 (C와 같은 이름)',
        '아이콘, 목록 구조, 순서',
        'ARIA: 이름이 같아서',
        '(직접 적기)',
      ],
      [
        '2',
        '이름은 B 그대로, 행의 회차 글을 버튼 앞 같은 항목에 둠',
        '이름, 아이콘',
        'CSS · HTML: 행 문맥이 전달되지 않아서',
        '(직접 적기)',
      ],
      [
        '3',
        '입력 방식만 바꿈. 버튼만 훑기 대신 순서대로 읽기',
        '빌드 전체',
        '탐색 전략: 버튼만 훑을 때만 생김',
        '(직접 적기)',
      ],
      [
        '4',
        '환경만 바꿈. 다른 브라우저 · 보조기술 조합',
        '빌드, 입력 방식',
        '플랫폼: 특정 조합에서만 생김',
        '(직접 적기)',
      ],
      [
        '5',
        '네이티브 대조군. 글자 라벨이 있는 button 두 개만 둔 문서',
        '환경, 입력 방식',
        '위 단계에서 남은 플랫폼 가설',
        '(직접 적기)',
      ],
    ],
    after:
      '결과 칸은 비어 있습니다. 이 페이지는 어떤 단계도 실행하지 않았습니다. 1단계에서 문제가 사라지면 이름이 원인의 일부라는 근거가 생기고, 1단계 뒤에도 남으면 다른 계층으로 넘어갑니다. 5단계의 네이티브 대조군에서도 같은 문제가 남을 때에만 플랫폼 결함을 의심합니다.',
    where: [
      '기준 구현을 직접 조작해 보려면 ',
      '의 예제를 씁니다. 그 예제를 고쳐 결함 버전을 만들지 않습니다. 결함 버전의 실행은 ',
      '처럼 격리된 고정 문서에서만 합니다.',
    ],
    calloutTitle: '증거의 종류를 섞지 않기',
    callout:
      '“이름을 확인했다”, “키로 눌렀다”, “저장 응답이 왔다”, “초점이 남았다”, “화면 낭독기에서 들었다”는 다섯 개의 다른 증거입니다. 이름을 확인했다고 해서 화면 낭독기에서 구별된다는 증거가 되지 않습니다. 단계마다 무엇으로 확인했는지를 결과 옆에 적습니다.',
  },
  en: {
    intro:
      'The way to cross off a hypothesis is comparison. On the same build, environment, and input method, change only one thing at a time. Change two together and even if the result differs you cannot tell which caused it.',
    caption: 'Order for narrowing one at a time (example plan; fill in the result column yourself)',
    head: [
      'Step',
      'The one thing changed',
      'Kept the same',
      'Hypothesis this step crosses off',
      'Result',
    ],
    rows: [
      ['0', 'Nothing. B as is', '—', 'Baseline observation', '(write it yourself)'],
      [
        '1',
        'Put the session in the name (same name as C)',
        'Icon, list structure, order',
        'ARIA: because the names are identical',
        '(write it yourself)',
      ],
      [
        '2',
        'Keep B’s name, put the row’s session text in the same item before the button',
        'Name, icon',
        'CSS, HTML: because row context is not conveyed',
        '(write it yourself)',
      ],
      [
        '3',
        'Change only the input method. Read in order instead of skimming buttons',
        'The whole build',
        'Navigation strategy: arises only when skimming buttons',
        '(write it yourself)',
      ],
      [
        '4',
        'Change only the environment. Another browser and assistive technology combination',
        'Build, input method',
        'Platform: arises only in a specific combination',
        '(write it yourself)',
      ],
      [
        '5',
        'Native control. A document with only two buttons that have text labels',
        'Environment, input method',
        'The platform hypothesis left from the steps above',
        '(write it yourself)',
      ],
    ],
    after:
      'The result column is empty. This page ran none of the steps. If the problem disappears at step 1, there is evidence the name is part of the cause; if it remains after step 1, move to another layer. Suspect a platform defect only when the same problem remains even with the native control of step 5.',
    where: [
      'To operate the reference implementation yourself, use the example in ',
      '. Do not modify that example to make a defective version. Defective versions run only in isolated fixed documents, as in ',
      '.',
    ],
    calloutTitle: 'Do not mix kinds of evidence',
    callout:
      '“Checked the name”, “pressed by key”, “the save response came”, “focus stayed”, and “heard it in a screen reader” are five different pieces of evidence. Having checked the name is not evidence that it is distinguishable in a screen reader. At each step write beside the result what it was confirmed with.',
  },
};

export const NarrowSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.narrow.id}>
      <DocH2 {...toc.narrow} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <p>
        {c.where[0]}
        <PageLink locale={locale} id="component-api-defaults" hash="api-practice" />
        {c.where[1]}
        <PageLink locale={locale} id="axe-playwright-checks" />
        {c.where[2]}
      </p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
