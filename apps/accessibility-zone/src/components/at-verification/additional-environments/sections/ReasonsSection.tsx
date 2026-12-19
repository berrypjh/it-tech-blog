import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: (link: React.ReactNode) => (
      <>
        과업은 {link}에서 정한 조합표에 조합을 더할지 말지 정하는 것입니다. 조합을 더하면 준비와
        기록이 늘어납니다. 그래서 “많이 쓰니까”가 아니라, 서비스의 과업과 이어지는 이유를 적을 수
        있을 때 더합니다.
      </>
    ),
    predict:
      '먼저 예상해 보세요. NVDA에서 오류 복구 과업이 끝까지 됐다면, JAWS에서도 됐다고 적어도 될까요?',
    answer:
      '적을 수 없습니다. 제품이 다르면 모드와 설정, 브라우저에서 정보를 받는 방식이 다를 수 있습니다. NVDA의 결과는 NVDA 조합의 결과이고, JAWS 칸은 실행하기 전까지 미실행입니다.',
    caption: '조합을 더하는 네 가지 이유 (예시 정책)',
    head: ['이유', '묻는 것', '적는 예'],
    rows: [
      [
        '서비스 과업',
        '이 서비스에서 실패하면 안 되는 과업이 이 환경의 조작에 기대는가',
        '신청서의 오류 복구는 폼 입력과 읽기 사이를 오가야 한다',
      ],
      [
        '입력 수단',
        '지금까지 확인한 것과 다른 입력 수단인가',
        '음성으로 이름 부르기, 스위치 스캔은 키보드 Tab과 다른 경로다',
      ],
      [
        '지원 근거',
        '서비스가 지원을 약속했거나 사용자 문의 · 제보가 있는가',
        '고객 지원에 확대 사용자의 문의가 두 건 있었다 (가상의 예)',
      ],
      [
        '예상 위험',
        '이 환경에서만 드러날 실패가 예상되는가',
        '오류 요약 링크로 이동한 뒤 좁은 시야에서 해당 칸을 놓칠 수 있다',
      ],
    ],
    calloutTitle: '서로 다른 환경을 화면 낭독기 하나로 묶지 않습니다',
    callout:
      '확대는 보이는 범위가 좁아지는 환경이고, 음성 제어는 보이는 이름을 말로 부르는 환경이고, 스위치는 스캔이 지나갈 때 고르는 환경이고, 점자는 한 번에 읽는 양이 정해진 환경입니다. 화면 낭독기로 된 것이 이 환경들에서도 된다고 추정하지 않습니다.',
  },
  en: {
    intro: (link: React.ReactNode) => (
      <>
        The task is to decide whether to add a combination to the table set in {link}. Adding one
        adds preparation and records. So add it when you can write a reason that connects to the
        service’s tasks, not because “many people use it”.
      </>
    ),
    predict:
      'Predict first. If the error-recovery task went through to the end with NVDA, may you write that it also did with JAWS?',
    answer:
      'You may not. A different product can differ in modes, settings, and how it receives information from the browser. The NVDA result is the result for the NVDA combination, and the JAWS cell is not run until you run it.',
    caption: 'Four reasons to add a combination (example policy)',
    head: ['Reason', 'What it asks', 'Example to write'],
    rows: [
      [
        'Service task',
        'Does a task that must not fail in this service depend on how this environment operates',
        'Error recovery in the application form needs moving between typing and reading',
      ],
      [
        'Input means',
        'Is it an input means different from those checked so far',
        'Calling a name by voice and switch scanning are different paths from keyboard Tab',
      ],
      [
        'Support basis',
        'Has the service promised support, or are there user inquiries or reports',
        'Customer support received two inquiries from magnification users (a fictional example)',
      ],
      [
        'Expected risk',
        'Is a failure expected that would show only in this environment',
        'After following an error summary link, the field may be missed in a narrow view',
      ],
    ],
    calloutTitle: 'Different environments are not folded into one screen reader',
    callout:
      'Magnification narrows what is visible, voice control calls visible names by speech, a switch selects as the scan passes, and braille has a fixed amount read at once. Do not assume that what worked with a screen reader works in these environments.',
  },
};

export const ReasonsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.reasons.id}>
      <DocH2 {...toc.reasons} />
      <p>{c.intro(<PageLink locale={locale} id="support-matrix" />)}</p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
