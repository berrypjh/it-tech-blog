import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '실제 서드파티 위젯은 이 글에 싣지 않았습니다. 대신 넣는 쪽(통합자)과 만드는 쪽(공급자)이 각각 무엇을 할 수 있는지를 표로 나눕니다. 가상의 지도 위젯을 넣는 경우를 예로 듭니다.',
    caption: '통합자와 공급자의 조치 (가상의 지도 위젯)',
    head: ['항목', '통합자가 하는 일', '공급자가 하는 일'],
    rows: [
      ['프레임의 목적', 'iframe에 title을 적음', '없음'],
      [
        '안쪽 문서의 제목 · 언어 · 이름 · 키보드',
        '선정과 계약 때 요구하고, 넣은 뒤 직접 확인함',
        '안쪽 문서를 고침',
      ],
      [
        '대체 경로',
        '같은 정보를 본문의 글과 링크로 처음부터 제공함',
        '위젯 밖에서 쓸 수 있는 자료(주소, 좌표 등)를 제공함',
      ],
      [
        '결함이 발견됐을 때',
        '재현 기록을 보내고, 기한 안에 고쳐지지 않으면 교체나 제거를 결정함',
        '고친 판을 내고 무엇이 바뀌었는지 알림',
      ],
      [
        '고친 뒤',
        '같은 과업으로 다시 시험하고 기록을 닫음',
        '재시험에 필요한 판 번호와 조건을 알림',
      ],
    ],
    after:
      '어느 쪽도 혼자 끝낼 수 없는 칸이 있습니다. 결함을 받아들일지, 바꿀지, 언제 다시 시험할지는 함께 정하고 계약이나 기록에 남깁니다.',
    conformIntro:
      '“서드파티가 만든 부분이라서”는 통과의 이유도, 검사에서 빼는 이유도 되지 않습니다. WCAG 2.2의 적합성 요구 사항은 이렇게 적습니다.',
    conformCaption: 'WCAG 2.2 적합성 요구 사항에서 읽을 것',
    conformHead: ['조건', '내용', '프레임에서 뜻하는 것'],
    conform: [
      [
        '전체 페이지',
        '적합성은 전체 웹 페이지에 대한 것이고, 페이지의 일부를 빼면 달성할 수 없음. 페이지에서 바로 얻을 수 있는 대안은 페이지의 일부로 봄',
        '프레임을 뺀 나머지만으로 적합하다고 말하지 않음. 본문의 대체 경로는 페이지의 일부로 셈',
      ],
      [
        '전체 절차',
        '절차의 한 단계인 페이지라면 절차의 모든 페이지가 적합해야 함',
        '결제 프레임이 절차의 한 단계라면 그 단계도 포함됨',
      ],
      [
        '부분 적합성 진술 (서드파티 콘텐츠)',
        '저자의 통제 아래에 있지 않은 콘텐츠이고, 사용자가 알아볼 수 있게 설명되어 있을 때, 그 부분을 빼면 적합할 수 있다고 진술할 수 있음. 또는 감시하다가 영업일 이틀 안에 고치는 방식으로 적합성을 주장할 수 있음',
        '적합하다는 말이 아니라 조건이 붙은 진술. 우리가 쓴 srcdoc 문서는 통제 아래에 있으므로 해당하지 않음',
      ],
    ],
    calloutTitle: '계약상의 조치와 적합성 진술은 다른 문서입니다',
    callout:
      '공급자와 정한 기한 · 교체 조건은 운영과 계약의 문제이고, 적합성 진술은 페이지가 기준을 만족하는지에 대한 말입니다. 한쪽이 있다고 다른 쪽이 채워지지 않습니다. 이 글의 표는 규범 원문의 요약이므로 진술을 쓸 때는 원문을 직접 읽습니다.',
  },
  en: {
    intro:
      'This page does not embed a real third-party widget. Instead, a table splits what the one who embeds (the integrator) and the one who builds (the supplier) can each do. The example is embedding a fictional map widget.',
    caption: 'Actions of the integrator and the supplier (fictional map widget)',
    head: ['Item', 'What the integrator does', 'What the supplier does'],
    rows: [
      ['The frame’s purpose', 'Writes the title on the iframe', 'Nothing'],
      [
        'Inner document title, language, names, keyboard',
        'Requires them at selection and in the contract, and checks after embedding',
        'Fixes the inner document',
      ],
      [
        'Fallback path',
        'Provides the same information as text and links in the page from the start',
        'Provides material usable outside the widget (address, coordinates, and so on)',
      ],
      [
        'When a defect is found',
        'Sends a reproduction record, and decides on replacement or removal if it is not fixed in time',
        'Ships a fixed version and says what changed',
      ],
      [
        'After the fix',
        'Tests again with the same task and closes the record',
        'States the version and conditions needed for the retest',
      ],
    ],
    after:
      'Some cells cannot be finished by either side alone. Whether to accept a defect, replace the widget, and when to retest are decided together and kept in the contract or the record.',
    conformIntro:
      '“That part is made by a third party” is neither a reason to pass nor a reason to leave it out of testing. The WCAG 2.2 conformance requirements say this.',
    conformCaption: 'What to read in the WCAG 2.2 conformance requirements',
    conformHead: ['Condition', 'What it says', 'What it means for a frame'],
    conform: [
      [
        'Full pages',
        'Conformance is for full web pages and cannot be achieved if part of a page is excluded. Alternatives that can be obtained directly from the page count as part of the page',
        'Do not say the rest conforms without the frame. The fallback path in the page body counts as part of the page',
      ],
      [
        'Complete processes',
        'When a page is one step of a process, all pages in the process must conform',
        'If a payment frame is a step of the process, that step is included',
      ],
      [
        'Statement of partial conformance (third-party content)',
        'For content that is not under the author’s control and is described so users can identify it, a statement can say the page could conform if those parts were removed. Or conformance can be claimed on the basis of monitoring and repairing within two business days',
        'A conditioned statement, not a claim of conformance. A srcdoc document we wrote is under our control, so it does not apply',
      ],
    ],
    calloutTitle: 'Contractual actions and a conformance statement are different documents',
    callout:
      'Deadlines and replacement terms agreed with a supplier are matters of operation and contract; a conformance statement is about whether the page meets the criteria. Having one does not fill in the other. The table here summarizes the normative text, so read the original when you write a statement.',
  },
};

export const DutySection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.duty.id}>
      <DocH2 {...toc.duty} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <p>{c.conformIntro}</p>
      <DocTable caption={c.conformCaption} head={c.conformHead} rows={c.conform} />
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
