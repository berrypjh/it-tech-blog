import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { SeatSaveDemo } from '../demos/SeatSaveDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '아래 폼은 실제 React 폼이고, 서버만 모의입니다. 단계마다 확정값 · 표시 중인 값 · 초안 · 오류 · 다음 초점을 먼저 적은 뒤 누르고, 관찰 값과 견주어 보세요.',
    steps: [
      '좌석을 18로 고쳐 저장합니다(요청 A). 이어서 20으로 고쳐 저장합니다(요청 B).',
      '응답 제어에서 “요청 B 성공”을 누릅니다. 확정값이 20이 되고 확정 안내가 한 번 나오는지 봅니다.',
      '“요청 A 실패”를 누릅니다. 좌석이 20 그대로이고 오류가 뜨지 않는지 확인합니다.',
      '좌석을 22로 고쳐 저장하고(요청 C) “요청 C 실패”를 누릅니다. 표시가 20으로 돌아오고, 입력에는 22가 남고, 오류와 “좌석 22 다시 시도”가 보이는지 봅니다.',
      '“좌석 22 다시 시도”를 누르고(요청 D) “요청 D 성공”을 누릅니다. 확정값이 22가 되고 오류가 사라지는지 확인합니다.',
      '입력을 비우고 저장합니다. 요청이 늘지 않고 입력 오류만 뜨는지 봅니다.',
      '좌석을 25로 저장한 뒤(요청 E) 같은 값으로 한 번 더 저장합니다. 요청이 하나뿐인지 확인합니다.',
      '“기다리는 요청 취소”를 누른 뒤 “요청 E 성공”을 누릅니다. 확정값이 22 그대로인지 봅니다.',
    ],
    record:
      '기록은 단계마다 같은 칸으로 적습니다: 확정값, 표시 중인 값, 초안, 요청이 화면에 반영됐는지, 오류, 다음 초점, 그리고 실제 보조기술로는 확인하지 못한 것.',
    vary: '바꿔 볼 조건: “요청 A 성공”을 B보다 먼저 눌러 오래된 성공이 무시되는지 보세요. 실패가 온 뒤 입력을 30으로 고치고 나서 재시도해, 고친 초안이 남는지 확인합니다. “처음 상태로”를 누른 뒤 남아 있던 요청에 응답해 봅니다.',
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '확정값', '표시 중인 값', '초안', '오류와 안내', '누른 뒤 초점'],
    rows: [
      ['1. A(18), B(20) 저장', '15', '20', '20', '없음', '저장 버튼 또는 입력'],
      ['2. B 성공', '20', '20', '20', '“좌석 20(으)로 확정했습니다.” 한 번', '“요청 A 성공” 버튼'],
      ['3. A 실패', '20', '20', '20', '없음 (무시함)', '응답 제어 영역'],
      [
        '4. C(22) 저장, C 실패',
        '20',
        '20',
        '22',
        '좌석 22 저장 실패, 재시도 버튼',
        '응답 제어 영역',
      ],
      [
        '5. 다시 시도, D 성공',
        '22',
        '22',
        '22',
        '“좌석 22(으)로 확정했습니다.” 한 번',
        '다시 시도 뒤 좌석 입력, 응답 뒤 응답 제어 영역',
      ],
      ['6. 빈 값 저장', '22', '22', '빈 값', '입력 오류. 요청 세대 그대로 4', '그대로'],
      [
        '7. E(25) 저장, 다시 저장',
        '22',
        '25',
        '25',
        '이미 기다리는 중이라는 안내. 요청 세대 5',
        '그대로',
      ],
      [
        '8. 취소, E 성공',
        '22',
        '22',
        '25',
        '무효로 했다는 안내, 그 뒤 없음 (무시함)',
        '취소 뒤 좌석 입력, 응답 뒤 응답 제어 영역',
      ],
    ],
  },
  en: {
    intro:
      'The form below is a real React form; only the server is a mock. At each step, write down confirmed value, displayed value, draft, error, and next focus first, then press and compare with the observed values.',
    steps: [
      'Change the seats to 18 and save (request A). Then change to 20 and save (request B).',
      'In the response control, press “Request B succeeds”. See the confirmed value become 20 with one confirmation notice.',
      'Press “Request A fails”. Check that the seats stay 20 and no error appears.',
      'Change the seats to 22, save (request C), and press “Request C fails”. See the display go back to 20, 22 stay in the field, and the error with “Try 22 seats again”.',
      'Press “Try 22 seats again” (request D), then “Request D succeeds”. Check that the confirmed value becomes 22 and the error goes away.',
      'Clear the field and save. See that no request is added and only the field error appears.',
      'Save the seats as 25 (request E), then save the same value once more. Check that there is only one request.',
      'Press “Cancel the awaited request”, then “Request E succeeds”. See the confirmed value stay 22.',
    ],
    record:
      'Record the same cells at each step: confirmed value, displayed value, draft, whether the request was applied to the screen, error, next focus, and what you could not check with real assistive technology.',
    vary: 'Conditions to change: press “Request A succeeds” before B and see the old success ignored. After a failure, change the field to 30 and then retry, and check that the edited draft stays. Press “Reset”, then respond to the requests that remained.',
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Confirmed', 'Displayed', 'Draft', 'Error and notice', 'Focus after pressing'],
    rows: [
      ['1. Save A (18), B (20)', '15', '20', '20', 'None', 'The save button or the field'],
      [
        '2. B succeeds',
        '20',
        '20',
        '20',
        '“Confirmed 20 seats.” once',
        'The “Request A succeeds” button',
      ],
      ['3. A fails', '20', '20', '20', 'None (ignored)', 'The response control region'],
      [
        '4. Save C (22), C fails',
        '20',
        '20',
        '22',
        'Saving 22 seats failed, retry button',
        'The response control region',
      ],
      [
        '5. Retry, D succeeds',
        '22',
        '22',
        '22',
        '“Confirmed 22 seats.” once',
        'The seat field after retry; the response control region after the response',
      ],
      [
        '6. Save empty',
        '22',
        '22',
        'Empty',
        'Field error. Request generation still 4',
        'Unchanged',
      ],
      [
        '7. Save E (25), save again',
        '22',
        '25',
        '25',
        'Notice that it is already awaited. Request generation 5',
        'Unchanged',
      ],
      [
        '8. Cancel, E succeeds',
        '22',
        '22',
        '25',
        'Notice of invalidation, then none (ignored)',
        'The seat field after cancel; the response control region after the response',
      ],
    ],
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <p>{c.record}</p>
      <SeatSaveDemo />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
