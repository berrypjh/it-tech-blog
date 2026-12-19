import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro: [
      '시작 상태: 발견 F-01은 회차 목록의 음소거 버튼에 이름이 없다는 가상의 발견이고, 수정안은 보이는 회차를 버튼의 이름에 넣는 것입니다. ',
      '에서는 부품과 소비 화면의 책임을 나눴습니다. 여기서는 이 수정 한 건이 기획에서 배포까지 넘어가는 동안 누가 무엇을 확인하는지를 적습니다.',
    ],
    predict:
      '먼저 예상해 보세요. 한 행에 결정권자를 “디자인팀과 개발팀”처럼 둘로 적으면 어떤 일이 생길까요?',
    caption: 'F-01 수정의 제품 단위 인수표 (가상의 예시 정책)',
    head: [
      '단계',
      '결정권자 (1명)',
      '실행자 · 검토자',
      '들어오는 근거',
      '완료 조건',
      '보류 시 조치',
      '다음 인계처',
    ],
    rows: [
      [
        '기획',
        '제품 책임자',
        '기획 담당 · 접근성 담당',
        '제보와 감사 보고서의 발견 F-01',
        '대상 과업과 사용자, 실패했을 때의 회복 경로가 요구사항에 적혀 있음',
        '요구사항이 정해질 때까지 디자인으로 넘기지 않음',
        '디자인',
      ],
      [
        '디자인',
        '디자인 책임자',
        '디자이너 · 접근성 담당',
        '기획의 요구사항',
        '회차 텍스트, 눌림 · 대기 · 실패 상태, 초점 표시가 시안과 명세에 있음',
        '빠진 상태를 채울 때까지 개발로 넘기지 않음',
        '개발',
      ],
      [
        '개발',
        '개발 책임자',
        '개발자 · 동료 검토자',
        '디자인 명세와 부품 계약',
        '이름과 눌림 상태, 저장 실패 처리, 중복 요청 방지가 구현되고 자동 검사가 실행됨',
        '실패한 검사가 있으면 검증으로 넘기지 않음',
        '검증',
      ],
      [
        '검증',
        '접근성 담당',
        '검증 담당 · 제품 책임자',
        '빌드와 자동 검사 결과',
        '소비 화면 두 곳과 정한 지원 조합에서 확인했고, 미실행 항목이 목록으로 적혀 있음',
        '미실행 항목을 숨기지 않고 배포 판단으로 올림',
        '배포',
      ],
      [
        '배포',
        '배포 책임자',
        '배포 담당 · 접근성 담당',
        '검증 결과와 미실행 목록',
        '중단 · 완화 · 롤백 방법과 재확인 일정이 정해져 있음',
        '아래 두 시나리오의 정책에 따라 멈추거나 조건을 붙임',
        '운영 (도움 채널과 변경 관리)',
      ],
    ],
    answer:
      '아무도 정하지 않게 됩니다. 둘이 서로 상대가 확인했다고 여기거나, 의견이 갈릴 때 정할 사람이 없습니다. 결정권자는 한 역할이고, 실행하는 사람과 검토하는 사람은 그 옆 칸에 따로 적습니다.',
    after:
      '각 행의 완료 조건은 다음 단계의 “들어오는 근거”가 됩니다. 디자인의 완료 조건이 “상태가 명세에 있음”이면 개발은 그 명세를 받아 시작합니다. 받은 근거가 완료 조건에 못 미치면 받지 않고 돌려보냅니다. 표의 역할 이름은 예시이고, 실제 조직의 직함에 맞춰 바꿉니다. 사람 이름 대신 역할을 적어 담당자가 바뀌어도 표가 유효하게 둡니다.',
  },
  en: {
    intro: [
      'Starting state: finding F-01 is a fictional finding that the mute buttons in the session list have no name, and the proposed fix is to put the visible session in the button name. ',
      ' divided the responsibilities of the part and the consumer screens. Here we write who checks what while this one fix passes from planning to release.',
    ],
    predict:
      'Predict first. What happens if a row names two decision owners, as in “the design team and the development team”?',
    caption: 'Product handover table for the F-01 fix (fictional example policy)',
    head: [
      'Stage',
      'Decision owner (one)',
      'Doer, reviewer',
      'Incoming evidence',
      'Completion condition',
      'Action on hold',
      'Handed to',
    ],
    rows: [
      [
        'Planning',
        'Product owner',
        'Planner, accessibility lead',
        'The report and finding F-01 of the audit report',
        'The target task and users, and the recovery path on failure, are written in the requirements',
        'Not handed to design until the requirements are set',
        'Design',
      ],
      [
        'Design',
        'Design lead',
        'Designer, accessibility lead',
        'The requirements from planning',
        'Session text, pressed, waiting, and failed states, and the focus indicator are in the mockup and spec',
        'Not handed to development until missing states are filled in',
        'Development',
      ],
      [
        'Development',
        'Development lead',
        'Developer, peer reviewer',
        'The design spec and the part contract',
        'Name and pressed state, save failure handling, and duplicate request prevention are implemented and automated checks have run',
        'Not handed to verification while a check fails',
        'Verification',
      ],
      [
        'Verification',
        'Accessibility lead',
        'Verifier, product owner',
        'The build and automated check results',
        'Confirmed on both consumer screens and the chosen supported combinations, with not-run items written as a list',
        'Not-run items are raised to the release decision, not hidden',
        'Release',
      ],
      [
        'Release',
        'Release owner',
        'Release engineer, accessibility lead',
        'Verification results and the not-run list',
        'The ways to stop, mitigate, and roll back, and the recheck schedule, are set',
        'Stop or attach conditions per the policy of the two scenarios below',
        'Operations (help channels and change management)',
      ],
    ],
    answer:
      'Nobody decides. Each assumes the other checked, or when views differ there is no one to decide. The decision owner is one role, and the people who do and who review are written separately in the next cell.',
    after:
      'The completion condition of each row becomes the “incoming evidence” of the next stage. If design’s completion condition is “states are in the spec”, development starts from that spec. If the evidence received falls short of the completion condition, it is not accepted and is sent back. The role names in the table are examples; change them to match the titles of the real organization. Writing roles in place of names keeps the table valid when the person changes.',
  },
};

export const HandoverSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.table.id}>
      <DocH2 {...toc.table} />
      <p>
        {c.intro[0]}
        <PageLink locale={locale} id="ownership-and-regression" hash="who-owns-what" />
        {c.intro[1]}
      </p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.after}</p>
    </section>
  );
};
