import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: [
      '시작 상태: 가상의 행사 서비스는 행사 신청을 외부 공급자의 신청 위젯으로 받습니다. 위젯은 프레임으로 우리 화면에 들어오고, 신청이 끝나면 공급자가 한글 확인서 PDF를 보냅니다. 프레임 안팎의 책임 범위는 ',
      '에서 다뤘습니다. 여기서는 그 범위를 구매와 계약, 문서까지 넓힙니다.',
    ],
    predict:
      '먼저 예상해 보세요. 구매 전에 공급자의 데모가 잘 동작했다면 연동한 뒤의 확인은 생략해도 될까요?',
    caption: '외부 서비스 검토의 다섯 단계 (가상의 예시 정책)',
    head: ['단계', '확인하는 것', '근거', '이 단계가 보장하지 못하는 것'],
    rows: [
      [
        '구매 전 요구',
        '우리가 필요한 과업, 목표 기준과 수준, 지원 조합, 문서 형식을 요구사항으로 적음',
        '구매 요건서',
        '공급자가 요구를 실제로 충족하는지',
      ],
      [
        '공급자 자료 · 데모',
        '공급자의 보고서, 지원 명세, 데모 환경',
        '공급자가 낸 문서와 데모 관찰',
        '우리 화면에 붙였을 때의 동작. 보고서 뒤에 나온 버전',
      ],
      [
        '실제 연동 인수',
        '우리 빌드에 붙인 위젯과 실제로 발송되는 확인서에서 핵심 과업을 직접 확인',
        '우리 쪽 검증 기록',
        '인수 뒤에 공급자가 바꾸는 것',
      ],
      [
        '계약상 개선 · 통지 · 재검증',
        '알려진 문제의 개선 기한, 업데이트 사전 통지, 통지를 받으면 다시 확인하는 절차',
        '계약 조항과 통지 기록',
        '공급자가 기한을 지키는지',
      ],
      [
        '대체 경로와 종료 기준',
        '위젯을 쓸 수 없는 사용자의 신청 경로, 어떤 조건이면 공급자를 바꾸는지',
        '대체 경로의 검증 기록, 종료 조건 문서',
        '—',
      ],
    ],
    answer:
      '생략할 수 없습니다. 데모는 공급자의 환경에서 공급자의 설정으로 본 것입니다. 우리 화면에 프레임으로 들어오면 제목, 초점의 드나듦, 오류 처리가 달라질 수 있습니다. 다섯 단계는 앞 단계가 뒤 단계를 대신하지 못하도록 나눈 것입니다.',
    after:
      '마지막 단계를 구매할 때 함께 정합니다. 문제가 생긴 뒤에 대체 경로를 만들려면 늦습니다. 대체 경로는 같은 과업을 끝낼 수 있어야 하고, 위젯 경로와 마찬가지로 직접 확인한 기록이 있어야 합니다.',
  },
  en: {
    intro: [
      'Starting state: the fictional event service takes event registration through an external supplier’s registration widget. The widget comes into our screen as a frame, and when registration finishes the supplier sends a confirmation PDF in Korean. The scope of responsibility inside and outside the frame was covered in ',
      '. Here that scope widens to purchase, contract, and documents.',
    ],
    predict:
      'Predict first. If the supplier’s demo worked well before purchase, may the check after integration be skipped?',
    caption: 'Five stages of reviewing an external service (fictional example policy)',
    head: ['Stage', 'What is checked', 'Evidence', 'What this stage cannot guarantee'],
    rows: [
      [
        'Pre-purchase requirements',
        'Write the tasks we need, target criteria and level, supported combinations, and document formats as requirements',
        'Purchase requirements document',
        'Whether the supplier actually meets the requirements',
      ],
      [
        'Supplier material, demo',
        'The supplier’s report, support specification, and demo environment',
        'Documents the supplier issued and observation of the demo',
        'Behavior once attached to our screen. Versions released after the report',
      ],
      [
        'Acceptance of the real integration',
        'Check the core tasks directly on the widget attached to our build and on the confirmation actually sent',
        'Our own verification records',
        'What the supplier changes after acceptance',
      ],
      [
        'Contractual improvement, notice, retest',
        'Deadlines for known problems, advance notice of updates, and the procedure to check again on notice',
        'Contract clauses and notice records',
        'Whether the supplier keeps the deadline',
      ],
      [
        'Alternative path and exit criteria',
        'The registration path for users who cannot use the widget, and under what conditions the supplier is replaced',
        'Verification record of the alternative path; exit condition document',
        '—',
      ],
    ],
    answer:
      'It may not. The demo was seen in the supplier’s environment with the supplier’s settings. Once it comes into our screen as a frame, the title, focus moving in and out, and error handling can differ. The five stages are separated so an earlier stage cannot stand in for a later one.',
    after:
      'Decide the last stage at purchase time. Building an alternative path after a problem arises is too late. The alternative path must let the same task be finished, and like the widget path it needs a record of direct checking.',
  },
};

export const StagesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.stages.id}>
      <DocH2 {...toc.stages} />
      <p>
        {c.intro[0]}
        <PageLink locale={locale} id="embedded-frames" hash="responsibility" />
        {c.intro[1]}
      </p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.after}</p>
    </section>
  );
};
