import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 사용자가 가상 회차 S17의 알림을 음소거하는 것입니다. “S17 알림 음소거” 버튼을 누르면 음소거가 적용되고, 다시 누르면 해제되어야 합니다. 그런데 “음소거가 켜지지 않는다”는 제보가 들어왔습니다.',
    predict:
      '먼저 예상해 보세요. 이 제보를 확인하려면 어떤 검사를 돌려야 할까요? 그리고 그 검사가 통과하면 문제가 없다고 말할 수 있을까요?',
    answer:
      '검사 방법은 여섯 가지로 나눌 수 있고, 각각 다른 질문에 답합니다. 아래 표에서 같은 제보를 두고 방법마다 무엇을 찾고 무엇을 놓치는지 견줍니다.',
    caption: '한 제보를 보는 여섯 가지 방법',
    head: ['방법', '묻는 것', '찾을 수 있는 실패', '놓치는 실패', '남길 증거'],
    rows: [
      [
        '소스 정적 검사 (lint)',
        '코드에 알려진 잘못된 패턴이 있는가',
        '켜 둔 규칙이 다루는 패턴',
        '켜지 않은 규칙, 실행 중의 값, 눌렀을 때의 동작',
        '규칙 id, 파일과 행, 적용된 설정',
      ],
      [
        '렌더된 DOM · 의미 조회',
        '렌더된 결과에 역할 · 이름 · 상태가 있는가',
        '이름 없는 버튼, 잘못된 상태 값',
        '실제 브라우저가 아니면 레이아웃 · 대비 · 실제 키 처리',
        '조회한 역할 · 이름 · 속성값, 실행 환경',
      ],
      [
        '실제 브라우저의 행동 · axe 검사',
        '실제 엔진에서 누르면 바뀌는가, 규칙 위반이 있는가',
        '상태가 바뀌지 않음, 초점이 사라짐, 선택한 규칙의 위반',
        '선택하지 않은 규칙, 보조기술의 전달, 이해하기 쉬운지',
        '브라우저와 버전, 단계, 전후 값, 규칙 id',
      ],
      [
        '시각 · 키보드 수동 점검',
        '사람이 보고 키로 끝낼 수 있는가',
        '초점 표시가 안 보임, 확대하면 가려짐, 상태 문구가 어긋남',
        '보조기술의 전달, 점검하지 않은 환경',
        '환경, 단계, 본 것',
      ],
      [
        '실제 보조기술',
        '보조기술이 이름 · 역할 · 상태 변화를 전하는가',
        '전달 누락, 조합에 따른 차이',
        '실행하지 않은 조합, 사용자마다 다른 사용 방식',
        '조합과 버전, 단계, 직접 관찰한 것',
      ],
      [
        '장애 당사자 평가',
        '실제 사용자가 과업을 혼자 끝내는가',
        '찾기 · 이해하기 · 복구하기의 어려움',
        '참여하지 않은 사용자 집단, 규칙 전체의 점검',
        '과업, 결과, 도움 여부',
      ],
    ],
    after:
      '위에서 아래로 갈수록 사용자의 실제 경험에 가까워지고, 한 번에 볼 수 있는 범위는 좁아집니다. 그래서 한 방법만 쓰지 않고 결합합니다.',
    links: ['판정 기준은 ', '에서, 실제 보조기술의 기록은 ', '에서 다뤘습니다.'],
    calloutTitle: '통과는 질문 하나에 대한 답입니다',
    callout:
      '“자동 검사 통과”라고 적을 때는 어떤 규칙이 어느 범위를 검사했는지 함께 적습니다. 검사하지 않은 범위는 통과가 아니라 미확인입니다.',
  },
  en: {
    intro:
      'The task is for a user to mute notifications for S17, a fictional session. Pressing the “Mute S17 notifications” button should mute them, and pressing again should unmute. But a report comes in: “mute does not turn on.”',
    predict:
      'Predict first. Which check should you run to confirm this report? And if that check passes, can you say there is no problem?',
    answer:
      'Checks fall into six methods, and each answers a different question. The table below compares what each method finds and misses for the same report.',
    caption: 'Six ways to look at one report',
    head: [
      'Method',
      'What it asks',
      'Failures it can find',
      'Failures it misses',
      'Evidence to keep',
    ],
    rows: [
      [
        'Static source check (lint)',
        'Does the code contain a known bad pattern',
        'Patterns covered by the enabled rules',
        'Rules not enabled, values at run time, behavior when pressed',
        'Rule id, file and line, applied configuration',
      ],
      [
        'Rendered DOM and semantic queries',
        'Does the rendered result have role, name, and state',
        'A button with no name, a wrong state value',
        'Layout, contrast, and real key handling when not in a real browser',
        'Queried role, name, attribute values, run environment',
      ],
      [
        'Behavior and axe checks in a real browser',
        'Does it change when pressed in a real engine, is a rule violated',
        'State does not change, focus is lost, violations of the selected rules',
        'Rules not selected, what assistive technology conveys, ease of understanding',
        'Browser and version, steps, before and after values, rule id',
      ],
      [
        'Manual visual and keyboard review',
        'Can a person see it and finish with keys',
        'Invisible focus indicator, content covered when zoomed, mismatched state text',
        'What assistive technology conveys, environments not reviewed',
        'Environment, steps, what was seen',
      ],
      [
        'Real assistive technology',
        'Does the assistive technology convey name, role, and state changes',
        'Missing information, differences between combinations',
        'Combinations not run, different ways of use between users',
        'Combination and versions, steps, what was observed directly',
      ],
      [
        'Evaluation with disabled users',
        'Does a real user finish the task alone',
        'Difficulty finding, understanding, and recovering',
        'User groups that did not take part, review of every rule',
        'Task, outcome, whether help was given',
      ],
    ],
    after:
      'Going down the table gets closer to what users actually experience, and narrows what one run can cover. That is why methods are combined instead of using one.',
    links: [
      'Pass criteria were covered in ',
      ', and records from real assistive technology in ',
      '.',
    ],
    calloutTitle: 'A pass answers one question',
    callout:
      'When you write “automated checks passed”, also write which rules checked which range. A range that was not checked is unconfirmed, not passed.',
  },
};

export const ReportSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.report.id}>
      <DocH2 {...toc.report} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <p>
        {c.links[0]}
        <PageLink locale={locale} id="conformance" />
        {c.links[1]}
        <PageLink locale={locale} id="evidence-comparison" />
        {c.links[2]}
      </p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
