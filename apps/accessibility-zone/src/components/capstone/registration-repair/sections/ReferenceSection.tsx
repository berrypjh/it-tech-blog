import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Booking } from '../../shared/booking-entry';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '참조 화면은 BK-23의 한 과정을 처음부터 끝까지 수행합니다. 설치 없이 이 페이지에서 바로 조작할 수 있고, 내 화면이 같은 결과를 내는지 견주는 기준으로 씁니다. 직접 고쳐 본 뒤에 여는 것을 권합니다.',
    controller:
      '가상 서버의 응답은 저절로 오지 않습니다. 화면 아래의 “교육용 응답 조절기”에서 요청마다 성공이나 실패를 직접 전달합니다. 그래서 응답이 보낸 순서와 다르게 도착하는 상황도 같은 순서로 다시 만들 수 있습니다.',
    stepsCaption: '한 과정의 단계와 보이는 결과 (참조 화면을 열지 않아도 읽을 수 있는 글)',
    stepsHead: ['단계', '하는 일', '보이는 결과'],
    steps: [
      [
        '소개',
        '신청 가능 시간과 접수 조건을 읽음',
        '제목 하나와 세 줄의 목록. 두 회차의 번호와 시각이 글로 적혀 있음',
      ],
      [
        '1단계: 회차 고르기',
        '시간대를 고르고, 응답을 전달하고, 회차 하나를 고름',
        '회차마다 번호와 시각이 든 라벨. 빈 결과와 오류는 글로 알림. 목록이 바뀌어도 초점은 그대로',
      ],
      [
        '2단계: 교육용 본인 확인',
        '화면에 적힌 교육용 코드를 넣거나, 코드 없이 확인',
        '고른 회차가 그대로임. 코드는 붙여 넣을 수 있음',
      ],
      [
        '3단계: 신청 방식',
        '고르지 않고 “검토로”를 누른 뒤, 오류 요약에서 선택지로 가서 고름',
        '오류 요약으로 초점이 가고, 요약의 링크가 첫 선택지로 보냄. 고르면 오류가 사라짐',
      ],
      [
        '4단계: 검토와 제출',
        '제출하고 응답을 전달. 첫 제출은 거절되고 두 번째는 받아들여짐',
        '거절되면 3단계로 돌아가고 넣은 내용은 그대로. 기다리는 동안의 제출은 요청을 늘리지 않음',
      ],
      [
        '5단계: 신청 확인',
        '신청 내역을 보고, 신청 취소를 닫거나 확정',
        '확정: R18 1건, R17 0건. 취소 창은 무엇을 취소하는지 보여 줌',
      ],
    ],
    open: '참조 화면 열기',
    refresh:
      '이 화면의 상태는 페이지 안에만 있습니다. 새로 고치면 처음으로 돌아가고, “처음부터 다시”는 확인 창에서 그대로 두기를 고르면 진행한 내용을 지우지 않습니다.',
  },
  en: {
    intro:
      'The reference screen carries out the BK-23 process from start to finish. You can operate it right on this page without installing anything, and it is the baseline for checking whether your screen gives the same results. Opening it after trying your own fix is recommended.',
    controller:
      'The fictional server’s responses do not arrive on their own. In the “Teaching response controller” below the screen, you deliver success or failure for each request yourself. So a situation where responses arrive out of the order they were sent can be recreated in the same order.',
    stepsCaption:
      'The steps of the process and the results shown (text you can read without opening the reference screen)',
    stepsHead: ['Step', 'What you do', 'The result shown'],
    steps: [
      [
        'Introduction',
        'Read the registration hours and the condition',
        'One heading and a three-line list. The numbers and times of the two sessions are written as text',
      ],
      [
        'Step 1: Choose a session',
        'Choose a time of day, deliver responses, and choose one session',
        'A label with number and time for each session. Empty results and errors are told in text. Focus stays when the list changes',
      ],
      [
        'Step 2: Teaching identity check',
        'Enter the teaching code written on the screen, or check without a code',
        'The chosen session is kept. The code can be pasted',
      ],
      [
        'Step 3: Registration method',
        'Press “To review” without choosing, then go from the error summary to the option and choose',
        'Focus goes to the error summary, and its link sends you to the first option. Choosing clears the error',
      ],
      [
        'Step 4: Review and submit',
        'Submit and deliver the response. The first submission is rejected and the second accepted',
        'On rejection you return to step 3 with what you entered kept. Submitting while waiting does not add a request',
      ],
      [
        'Step 5: Registration confirmation',
        'See the registrations, and close or confirm cancelling',
        'Confirmed: R18 1, R17 0. The cancel window shows what is being cancelled',
      ],
    ],
    open: 'Open the reference screen',
    refresh:
      'The state of this screen lives only in the page. Reloading returns it to the start, and “Start over” does not clear your progress if you choose to keep it in the confirmation window.',
  },
};

export const ReferenceSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.reference.id}>
      <DocH2 {...toc.reference} />
      <p>{c.intro}</p>
      <p>{c.controller}</p>
      <DocTable caption={c.stepsCaption} head={c.stepsHead} rows={c.steps} />
      <details className="rounded-sm border border-stroke-light p-md">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.open}</summary>
        <Booking />
      </details>
      <p>{c.refresh}</p>
    </section>
  );
};
