import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: (
      <>
        <PageLink locale="ko" id="screen-reader-start" />
        에서는 화면 낭독기 하나를 켜고 일곱 과업을 해 봤습니다. 18장은 같은 과업을 실제 조합마다
        반복하고, 결과가 달라진 단계를 기록합니다. 조합은 끝이 없으므로 먼저 어디까지 볼지를
        정합니다.
      </>
    ),
    predict:
      '먼저 예상해 보세요. 팀이 가진 기기가 Mac 한 대뿐이라면 “VoiceOver와 Safari”를 필수 지원이라고 적어도 될까요?',
    answer:
      '가진 기기는 근거가 아닙니다. 필수 지원은 서비스가 사용자에게 한 약속, 사용자가 해야 하는 과업, 실패했을 때의 위험으로 정합니다. Mac 한 대로 볼 수 있는 것은 그 조합 하나이고, 나머지는 미확인으로 남습니다.',
    caption: '조합의 세 등급 (예시 정책)',
    head: ['등급', '뜻', '정하는 근거', '기록에 남는 것'],
    rows: [
      [
        '필수 지원',
        '이 조합에서 정한 과업을 끝낼 수 있어야 하고, 실패하면 고침',
        '서비스가 공개한 지원 범위나 계약, 실제 사용자 과업, 실패의 위험',
        '과업마다 통과 · 실패와 환경표',
      ],
      [
        '탐색적 확인',
        '차이를 찾으려고 보되, 결과를 지원 약속으로 쓰지 않음',
        '사용자 제보, 새 버전, 필수 조합과 한 조건만 다른 조합',
        '관찰한 차이와 환경표. 판정은 참고로만',
      ],
      ['미확인', '실행하지 않았고 결과를 모름', '기기 · 설치 · 시간이 없음', '“미실행”과 그 이유'],
    ],
    after:
      '등급은 조합의 품질이 아니라 이 서비스가 그 조합을 어떻게 다루는지를 말합니다. 위 표는 예시 정책이고, 어떤 조합을 필수로 둘지는 서비스마다 다릅니다.',
    calloutTitle: '후보 조합을 공식 지원이라고 부르지 않습니다',
    callout:
      '이 장이 다루는 조합(NVDA와 Windows 브라우저, VoiceOver와 Safari, TalkBack과 Chrome)은 연습할 후보입니다. 이 사이트가 그 조합을 검증했다거나 지원한다는 뜻이 아닙니다. 이 글의 표와 사례는 계획과 예시이고, 실제 조합에서 얻은 결과가 아닙니다.',
    limits:
      'W3C WAI의 안내는 사용자를 평가에 참여시키면 적합성 평가만으로는 찾지 못하는 문제를 찾을 수 있다고 하면서, 한정된 평가에서 결론을 내릴 때 조심하라고 적습니다. 한 사람, 한 조합의 결과를 모든 사용자에게 넓히지 않습니다. 문제가 생기면 원인이 페이지의 마크업인지, 브라우저인지, 보조기술인지, 조작법을 몰라서인지도 나눠 봅니다.',
  },
  en: {
    intro: (
      <>
        In <PageLink locale="en" id="screen-reader-start" /> you turned on one screen reader and
        tried seven tasks. Chapter 18 repeats the same tasks in each real combination and records
        the step where the result differed. Combinations are endless, so first decide how far to
        look.
      </>
    ),
    predict:
      'Predict first. If the only device the team has is one Mac, can you write “VoiceOver and Safari” as required support?',
    answer:
      'The device you own is not a basis. Required support comes from what the service promised its users, the tasks users must do, and the risk when they fail. One Mac lets you look at that one combination; the rest stays not checked.',
    caption: 'Three tiers of combinations (example policy)',
    head: ['Tier', 'Meaning', 'Basis for deciding', 'What stays in the record'],
    rows: [
      [
        'Required',
        'The set tasks must be completable in this combination, and failures get fixed',
        'The support scope the service published or contracted, real user tasks, the risk of failure',
        'Pass or fail per task, with the environment table',
      ],
      [
        'Exploratory',
        'Looked at to find differences; the result is not used as a support promise',
        'A user report, a new version, a combination one condition away from a required one',
        'Observed differences with the environment table. Verdicts are for reference only',
      ],
      [
        'Not checked',
        'Not run, result unknown',
        'No device, installation, or time',
        '“Not run” and the reason',
      ],
    ],
    after:
      'A tier does not rate the combination; it says how this service treats it. The table above is an example policy, and which combinations are required differs by service.',
    calloutTitle: 'Do not call a candidate combination officially supported',
    callout:
      'The combinations in this chapter (NVDA with Windows browsers, VoiceOver with Safari, TalkBack with Chrome) are candidates to practice with. That does not mean this site verified or supports them. The tables and cases on this page are plans and examples, not results from a real combination.',
    limits:
      'The W3C WAI resource says involving users finds issues that conformance evaluation alone does not, and also says to be careful drawing conclusions from limited evaluations. Do not stretch one person’s or one combination’s result to all users. When a problem appears, also separate whether the cause is the page’s markup, the browser, the assistive technology, or not knowing how to operate it.',
  },
};

export const TiersSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.tiers.id}>
      <DocH2 {...toc.tiers} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <p>{c.limits}</p>
    </section>
  );
};
