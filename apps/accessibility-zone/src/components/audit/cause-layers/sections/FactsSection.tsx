import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '조사 중간에 쓰는 기록은 세 칸으로 나눕니다. 사실은 누가 무엇으로 확인했는지가 있는 것, 가설은 아직 검사하지 않은 설명, 미확인은 확인할 방법을 알지만 하지 않은 것입니다. 아래는 A와 B를 코드로만 읽은 시점의 기록입니다.',
    caption: 'EVT-17 중간 기록: 코드만 읽은 시점',
    head: ['자료', '사실 (출처)', '가설', '미확인'],
    rows: [
      [
        'A',
        '버튼 안에 글자가 없고 SVG는 aria-hidden이다. aria-label도 없다 (출처: 고정 코드 판독)',
        '계산된 이름이 비어 있어 어떤 방식으로도 버튼만으로는 구별할 수 없다',
        '실제 브라우저에서 계산된 이름, 보조기술이 이름 없는 버튼을 어떻게 전하는지',
      ],
      [
        'B',
        '두 버튼의 aria-label이 같다. 회차 글은 같은 항목 안, 버튼 앞에 있다 (출처: 고정 코드 판독)',
        '버튼만 훑으면 구별되지 않고, 순서대로 읽으면 구별될 수 있다',
        '실제 탐색 방식별 결과, 음성 입력에서 보이는 회차로 지목할 수 있는지',
      ],
      [
        'C',
        '보이는 글자와 이름에 회차가 들어 있다 (출처: 20.3의 코드와 검사 정의)',
        '버튼만 훑어도 구별된다',
        '실제 보조기술 결과. 20.3의 검사는 아직 실행된 적이 없음',
      ],
    ],
    after:
      'A의 가설은 강합니다. 이름이 비어 있으면 버튼만으로는 구별할 근거가 없습니다. B의 가설은 조건이 붙어 있습니다. 그래서 B를 두고 “이름이 같으니 위반”이라고 바로 판정하지 않고, 탐색 방식별로 확인한 뒤에 판정합니다. 판정을 기준에 맞춰 적는 방법은 21.4에서 다룹니다.',
    change:
      '바꿔 볼 조건: B에서 회차 글을 버튼 뒤로 옮기면 가설 칸의 문장이 어떻게 바뀌는지 적어 보세요. 순서대로 읽는 사용자는 버튼을 지난 뒤에야 회차를 알게 됩니다.',
  },
  en: {
    intro:
      'Split the record you keep mid-investigation into three cells. A fact has who confirmed it with what; a hypothesis is an explanation not yet checked; an unknown is something you know how to confirm but have not. Below is the record at the point where A and B have only been read as code.',
    caption: 'EVT-17 interim record: after reading the code only',
    head: ['Material', 'Fact (source)', 'Hypothesis', 'Unknown'],
    rows: [
      [
        'A',
        'The button has no text and the SVG is aria-hidden. There is no aria-label either (source: reading fixed code)',
        'The computed name is empty, so the buttons cannot be told apart by themselves in any way',
        'The computed name in a real browser; how assistive technology conveys a nameless button',
      ],
      [
        'B',
        'The two buttons have the same aria-label. The session text is in the same item, before the button (source: reading fixed code)',
        'Skimming buttons does not tell them apart; reading in order may',
        'Results per real navigation style; whether voice input can address one by the visible session',
      ],
      [
        'C',
        'The visible text and the name contain the session (source: code and check definitions of 20.3)',
        'Distinguishable even when skimming buttons',
        'Real assistive technology results. The checks of 20.3 have never been run',
      ],
    ],
    after:
      'The hypothesis for A is strong. With an empty name there is no basis to tell the buttons apart by themselves. The hypothesis for B is conditional. So do not judge B at once as “identical names, therefore a violation”; judge after confirming per navigation style. How to write the judgment against criteria is covered in 21.4.',
    change:
      'A condition to change: write how the sentence in the hypothesis cell changes if the session text in B moves after the button. A user reading in order learns the session only after passing the button.',
  },
};

export const FactsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.facts.id}>
      <DocH2 {...toc.facts} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <p>{c.change}</p>
    </section>
  );
};
