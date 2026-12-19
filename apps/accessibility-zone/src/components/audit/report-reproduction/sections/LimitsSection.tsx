import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '재현은 작을수록 좋다고 배웁니다. 그런데 줄이는 방향을 잘못 잡으면 문제가 함께 사라집니다.',
    predict: '먼저 예상해 보세요. 목록의 행을 하나로 줄여도 EVT-17이 재현될까요?',
    caption: '줄여도 되는 것과 줄이면 안 되는 것',
    head: ['재현 구성', '구별 문제가 남는가', '이유'],
    rows: [
      [
        '행 하나 (S17만)',
        '사라짐',
        '버튼이 하나뿐이라 고를 것이 없음. 이름이 없는 문제만 남고 “구별”은 관찰할 수 없음',
      ],
      ['행 둘 (S17 · S18)', '남음', '같은 모양의 버튼이 둘이어야 어느 것인지 고르는 일이 생김'],
      [
        '행 둘 + 저장 실패',
        '남음. 다른 문제가 더해짐',
        '오류가 어느 행의 것인지도 함께 확인하게 됨. 처음 재현에는 넣지 않음',
      ],
    ],
    answer:
      '재현되지 않습니다. 최소 재현은 “문제가 남아 있는 가장 작은 구성”입니다. EVT-17에서는 두 행이 최소입니다.',
    existing: [
      '이미 있는 자료가 어디까지 다루는지도 확인합니다. ',
      '의 고정 문서 A와 B는 버튼 하나짜리입니다. 이름 규칙의 위반과 통과를 보여 주지만 두 버튼의 구별은 다루지 않습니다. ',
      '의 예제는 단일 설정 하나와 S17 · S18 목록을 함께 두고 있어, 구별이 되는 기준 구현을 직접 조작해 볼 수 있습니다.',
    ],
    notReproTitle: '“재현 안 됨”은 기각이 아닙니다',
    notRepro:
      '같은 단계를 따라 했는데 문제가 보이지 않을 수 있습니다. 그 결과는 “이 환경, 이 빌드, 이 입력 방식에서는 관찰되지 않았다”는 기록입니다. 제보가 틀렸다는 뜻이 아닙니다. 기록에 시도한 조건을 적고, 시도하지 않은 조건을 확인 못 한 조건으로 남깁니다.',
    change:
      '바꿔 볼 조건: 입력 방식 칸을 “키보드로 Tab 이동, 화면을 봄”으로 바꾸면 처음 실패하는 단계가 달라지는지 생각해 보세요. 화면을 보는 사용자는 행의 글로 구별할 수 있을 수도 있고, 그렇다면 같은 빌드에서도 재현되지 않습니다.',
  },
  en: {
    intro:
      'We learn that the smaller the reproduction the better. But minimize in the wrong direction and the problem disappears with it.',
    predict: 'Predict first. If the list is cut to one row, does EVT-17 still reproduce?',
    caption: 'What may be cut and what may not',
    head: ['Reproduction setup', 'Does the distinction problem remain?', 'Why'],
    rows: [
      [
        'One row (S17 only)',
        'Gone',
        'There is only one button, so nothing to choose. Only the missing-name problem remains and “telling apart” cannot be observed',
      ],
      [
        'Two rows (S17, S18)',
        'Remains',
        'Two identical-looking buttons are needed for choosing between them to arise',
      ],
      [
        'Two rows + save failure',
        'Remains, with another problem added',
        'You would also be checking which row the error belongs to. Leave it out of the first reproduction',
      ],
    ],
    answer:
      'It does not. A minimal reproduction is “the smallest setup in which the problem remains”. For EVT-17, two rows is the minimum.',
    existing: [
      'Also check how far existing material goes. The fixed documents A and B of ',
      ' have a single button. They show the name rule failing and passing but do not cover telling two buttons apart. The example in ',
      ' has a single setting and the S17 and S18 list together, so you can operate a reference implementation where they are distinguishable.',
    ],
    notReproTitle: '“Could not reproduce” is not a dismissal',
    notRepro:
      'You may follow the same steps and not see the problem. That result is a record saying “not observed in this environment, this build, this input method”. It does not mean the report is wrong. Write the conditions tried in the record, and leave the conditions not tried as unconfirmed.',
    change:
      'A condition to change: think about whether the first failing step changes if the input method cell becomes “moves by Tab on the keyboard, looking at the screen”. A sighted user may be able to tell them apart by the row text, and if so, it does not reproduce even on the same build.',
  },
};

export const LimitsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.limits.id}>
      <DocH2 {...toc.limits} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>
        {c.existing[0]}
        <PageLink locale={locale} id="axe-playwright-checks" />
        {c.existing[1]}
        <PageLink locale={locale} id="component-api-defaults" hash="api-practice" />
        {c.existing[2]}
      </p>
      <Callout variant="pitfall" title={c.notReproTitle}>
        {c.notRepro}
      </Callout>
      <p>{c.change}</p>
    </section>
  );
};
