import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const first = {
  ko: `| 먼저 적을 것 | 내 답 |
| --- | --- |
| 이 과업에서 무엇이 보이면 성공인가 | |
| 제보 1이 사실이라면 어느 단계에서 무엇이 보여야 하는가 | |
| 제보 2가 사실이라면 어느 단계에서 무엇이 보여야 하는가 | |
| 무엇이 보이면 지금 내 생각을 버릴 것인가 | |`,
  en: `| Write first | My answer |
| --- | --- |
| What must be seen for this task to count as success | |
| If report 1 is true, what should be seen, and at which step | |
| If report 2 is true, what should be seen, and at which step | |
| What would I have to see to drop my current idea | |`,
};

const content = {
  ko: {
    intro:
      'BK-23은 이 장 네 페이지가 함께 쓰는 가상 과제입니다. 20~22장의 EVT-17과는 다른 사건이고, 앞 장에서 적은 내용이 이 페이지로 넘어오지 않습니다. 필요한 자료는 모두 이 페이지에 있습니다.',
    serviceCaption: 'BK-23의 서비스와 데이터 (가상)',
    serviceHead: ['항목', '내용'],
    service: [
      ['서비스', '문화센터 프로그램 신청'],
      [
        '한 과정',
        '프로그램 소개 → 회차 검색 · 한 개 선택 → 교육용 인증 또는 다른 방법 → 다단계 신청 · 수정 → 검토 · 제출 → 확인 · 신청 취소',
      ],
      ['회차', '이름이 같은 ‘기록 워크숍’ 두 개. R17은 오전 10시, R18은 오후 2시'],
      ['신청자', '가상 신청자 P03'],
      ['신청 방식', '‘현장’'],
    ],
    goalTitle: '사용자의 목표',
    goal: 'P03은 오후 2시의 ‘기록 워크숍’ 한 건만 ‘현장’ 방식으로 신청하고, 신청된 내용을 확인하려 합니다. 오전 회차는 신청하지 않습니다.',
    reportsTitle: '들어온 제보',
    reportsCaption: 'BK-23에 접수된 제보 (가상)',
    reportsHead: ['번호', '제보 원문', '제보한 사람이 하려던 일'],
    reports: [
      ['제보 1', '“오후를 골랐는데 다른 시간이 보여요.”', '오후 회차를 찾아 고르기'],
      [
        '제보 2',
        '“다시 신청하니 처음에 넣은 정보가 사라졌어요.”',
        '신청이 되지 않아 한 번 더 신청하기',
      ],
    ],
    startTitle: '시작 조건',
    start:
      '회차 찾기 화면을 처음 연 상태에서 시작합니다. 아무 회차도 고르지 않았고, 신청 내용은 비어 있습니다. 제보한 사람이 쓴 기기, 브라우저, 보조기술은 제보에 적혀 있지 않습니다.',
    firstTitle: '기록을 열기 전에 먼저 적기',
    firstNote:
      '다음 섹션의 상황 기록을 열기 전에, 아래 네 칸을 먼저 채워 보세요. 채점하지 않고, 적지 않아도 다음으로 갈 수 있습니다. 먼저 적어 두면 기록을 읽은 뒤 생각이 어떻게 바뀌었는지 볼 수 있습니다.',
    firstLabel: '먼저 적는 네 칸 (복사해서 쓰기)',
    calloutTitle: '제보는 관찰이고, 원인이 아닙니다',
    callout:
      '제보 두 건은 제보한 사람이 겪은 일입니다. 어디가 왜 그런지는 제보에 없습니다. 원인을 먼저 정하면 그 원인에 맞는 것만 찾게 됩니다.',
  },
  en: {
    intro:
      'BK-23 is the fictional task the four pages of this chapter share. It is a different case from EVT-17 in chapters 20 to 22, and nothing you wrote in earlier chapters carries over to this page. Everything you need is on this page.',
    serviceCaption: 'The service and data of BK-23 (fictional)',
    serviceHead: ['Item', 'Content'],
    service: [
      ['Service', 'Culture center program registration'],
      [
        'One process',
        'Program introduction → session search and choosing one → teaching sign-in or another method → multi-step registration and editing → review and submission → confirmation and cancelling the registration',
      ],
      [
        'Sessions',
        'Two with the same name, “Records Workshop”. R17 is at 10 a.m. and R18 is at 2 p.m.',
      ],
      ['Applicant', 'Fictional applicant P03'],
      ['Registration method', '“On site”'],
    ],
    goalTitle: 'The user’s goal',
    goal: 'P03 wants to register for only the 2 p.m. “Records Workshop”, by the “On site” method, and to confirm what was registered. P03 does not register for the morning session.',
    reportsTitle: 'The reports that came in',
    reportsCaption: 'Reports received for BK-23 (fictional)',
    reportsHead: ['Number', 'Report as written', 'What the reporter was trying to do'],
    reports: [
      [
        'Report 1',
        '“I chose the afternoon, but a different time is showing.”',
        'Finding and choosing the afternoon session',
      ],
      [
        'Report 2',
        '“When I registered again, the information I entered at first was gone.”',
        'Registering once more because the registration did not go through',
      ],
    ],
    startTitle: 'Starting conditions',
    start:
      'Start with the session search screen just opened. No session is chosen, and the registration is empty. The reports do not say which device, browser, or assistive technology the reporters used.',
    firstTitle: 'Write first, before opening the records',
    firstNote:
      'Before opening the situation records in the next section, fill in the four cells below. Nothing is graded, and you can go on without writing. Writing first lets you see how your thinking changed after reading the records.',
    firstLabel: 'The four cells to write first (copy to use)',
    calloutTitle: 'A report is an observation, not a cause',
    callout:
      'The two reports are what the reporters went through. Where and why is not in the reports. If you decide on a cause first, you only look for what fits that cause.',
  },
};

export const BriefSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.brief.id}>
      <DocH2 {...toc.brief} />
      <p>{c.intro}</p>
      <DocTable caption={c.serviceCaption} head={c.serviceHead} rows={c.service} />
      <DocH3>{c.goalTitle}</DocH3>
      <p>{c.goal}</p>
      <DocH3>{c.reportsTitle}</DocH3>
      <DocTable caption={c.reportsCaption} head={c.reportsHead} rows={c.reports} />
      <DocH3>{c.startTitle}</DocH3>
      <p>{c.start}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
      <DocH3>{c.firstTitle}</DocH3>
      <p>{c.firstNote}</p>
      <CodeBlock label={c.firstLabel} code={first[locale]} />
    </section>
  );
};
