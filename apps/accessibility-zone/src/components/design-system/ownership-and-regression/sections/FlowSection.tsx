import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '계약은 변경이 있을 때 쓰입니다. 아래는 공용 토글을 바꿀 때의 순서를 고정 사례로 적은 것입니다. 이 페이지는 실제로 배포하거나 꼬리표를 만들지 않습니다.',
    caption: '변경의 여섯 단계 (고정 사례, 예시 정책)',
    head: ['단계', '하는 일', '남기는 것', '담당'],
    rows: [
      [
        '1. 변경 전 재현',
        '지금 화면에서 계약의 행을 그대로 따라 해 현재 상태를 기록',
        '수정 전 근거 (19.6의 묶음)',
        '공용 컴포넌트 개발',
      ],
      [
        '2. 계약 검토',
        '변경이 계약의 어느 행을 바꾸는지, 금지 조합을 만드는지 확인',
        '바뀌는 행의 목록',
        '디자인 · 콘텐츠 · 개발',
      ],
      [
        '3. 실제 소비 화면 검증',
        '변형 스토리만이 아니라 그것을 쓰는 화면에서 과업을 수행',
        '소비 화면별 결과와 미실행',
        '소비 화면 개발, QA',
      ],
      [
        '4. 변경 안내와 이관',
        '바뀌는 행과 소비자가 할 일을 알림. 이 저장소의 검사가 닿지 않는 소비자에게는 재현과 함께 전달',
        '변경 안내, 필요하면 이관 방법',
        '공용 컴포넌트 개발',
      ],
      [
        '5. 배포 뒤 확인',
        '배포된 버전을 쓰는 화면에서 같은 과업을 다시 수행',
        '배포 뒤 근거',
        'QA, 소비 화면 개발',
      ],
      [
        '6. 복구 기준',
        '무엇이 관찰되면 되돌릴지를 미리 정함',
        '복구 조건과 되돌릴 버전',
        '공용 컴포넌트 개발',
      ],
    ],
    after:
      '복구 기준의 예: “목록 화면에서 키보드만으로 S17과 S18의 토글을 구별해 누를 수 없으면 이전 버전으로 되돌린다.” 기준은 관찰할 수 있는 문장으로 적습니다.',
    calloutTitle: '컴포넌트 검사의 통과가 말하지 않는 것',
    callout:
      '공용 컴포넌트의 스토리와 단위 검사는 그 컴포넌트가 받은 값으로 계약을 지키는지를 봅니다. 소비 화면이 어떤 값을 넘겼는지, 같은 버튼이 여럿일 때 구분되는지는 보지 않습니다. 그래서 세 번째 단계가 따로 있습니다.',
  },
  en: {
    intro:
      'A contract is used when something changes. Below is the order for changing the shared toggle, written as a fixed case. This page does not actually release anything or create a tag.',
    caption: 'Six steps of a change (fixed case, example policy)',
    head: ['Step', 'What is done', 'What is left', 'Owner'],
    rows: [
      [
        '1. Reproduce before the change',
        'Follow the rows of the contract on the current screen and record the current state',
        'Before-fix evidence (the bundle of 19.6)',
        'Shared component development',
      ],
      [
        '2. Review the contract',
        'Confirm which rows the change alters and whether it creates a forbidden combination',
        'List of altered rows',
        'Design, content, development',
      ],
      [
        '3. Verify on real consumer screens',
        'Perform the task on the screens that use it, not only in variant stories',
        'Result per consumer screen, and not-run',
        'Consumer screen development, QA',
      ],
      [
        '4. Announce the change and hand over',
        'Announce the altered rows and what consumers must do. For consumers this repository’s checks do not reach, deliver it with a reproduction',
        'Change notice; a migration path if needed',
        'Shared component development',
      ],
      [
        '5. Confirm after release',
        'Perform the same task again on screens using the released version',
        'After-release evidence',
        'QA, consumer screen development',
      ],
      [
        '6. Recovery criterion',
        'Decide in advance what observation triggers a rollback',
        'Rollback condition and the version to return to',
        'Shared component development',
      ],
    ],
    after:
      'An example recovery criterion: “If on the list screen the S17 and S18 toggles cannot be told apart and pressed by keyboard alone, roll back to the previous version.” Write the criterion as a sentence that can be observed.',
    calloutTitle: 'What passing component checks does not say',
    callout:
      'Stories and unit checks of a shared component look at whether it keeps the contract with the values it received. They do not look at which values a consumer screen passed or whether several identical buttons can be told apart. That is why the third step exists separately.',
  },
};

export const FlowSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.flow.id}>
      <DocH2 {...toc.flow} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
