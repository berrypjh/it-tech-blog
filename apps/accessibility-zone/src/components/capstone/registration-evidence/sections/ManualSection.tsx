import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `증거 ID:
조합: OS · 판본 / 브라우저 · 판본 / 보조기술 · 판본
모드와 설정: (예: 탐색 모드 · 폼 모드, 말하기 속도, 터치 탐색)
확인한 대상: 내 수정본 / 참조 화면
직접 실행한 사람과 날짜:

| 지점 | 대상을 알 수 있었나 | 할 동작을 알 수 있었나 | 결과를 알 수 있었나 | 복구할 수 있었나 | 메모 |
| --- | --- | --- | --- | --- | --- |
| 회차 고르기 | | | | | |
| 교육용 본인 확인 | | | | | |
| 신청 방식 오류 | | | | | |
| 거절과 다시 제출 | | | | | |
| 신청 확인 | | | | | |
| 취소 창 닫기와 확정 | | | | | |

실행하지 못한 조합과 이유:`,
  en: `Evidence ID:
Combination: OS · version / browser · version / assistive technology · version
Mode and settings: (for example, browse mode · forms mode, speech rate, explore by touch)
Target checked: my fix / reference screen
Who ran it directly, and the date:

| Point | Could tell the target | Could tell what to do | Could tell the result | Could recover | Notes |
| --- | --- | --- | --- | --- | --- |
| Choosing a session | | | | | |
| Teaching identity check | | | | | |
| Registration method error | | | | | |
| Rejection and submitting again | | | | | |
| Registration confirmation | | | | | |
| Closing and confirming the cancel window | | | | | |

Combinations not run, and why:`,
};

const content = {
  ko: {
    intro:
      '자동 검사 다음은 직접 조작입니다. 키보드만으로 한 과정을 끝까지 가고, 그다음 실제 보조기술로 같은 과정을 갑니다.',
    keyboardTitle: '키보드 경로',
    keyboardCaption: '키보드로 확인할 지점과 기대 (BK-23)',
    keyboardHead: ['지점', '조작', '기대'],
    keyboard: [
      [
        '들어가기',
        'Tab으로 참조 화면에 들어가고, Shift+Tab으로 되돌아 나옴',
        '보이는 순서와 같은 순서로 초점이 움직이고, 갇히는 곳이 없음',
      ],
      ['회차', '방향키로 R18을 고르고 “다음”을 Enter로 누름', '초점이 2단계 제목으로 감'],
      [
        '교육용 본인 확인',
        '“코드 없이 확인”을 누름',
        '고른 회차가 그대로이고 초점이 3단계 제목으로 감',
      ],
      [
        '고르지 않고 진행',
        '신청 방식을 고르지 않고 “검토로”를 누름',
        '초점이 오류 요약으로 가고, 요약의 링크가 첫 선택지로 보냄',
      ],
      ['수정', 'Space로 ‘현장’을 고름', '오류 요약과 필드 옆 오류 글이 사라짐'],
      [
        '거절과 다시 제출',
        '제출하고 응답을 전달한 뒤, 같은 내용으로 다시 제출',
        '거절 뒤 3단계에 ‘현장’이 남아 있고, 다시 제출하면 확정: R18 1건, R17 0건',
      ],
      [
        '취소 창 닫기',
        '“신청 취소”를 연 뒤 Escape',
        '1건이 남고 초점이 “신청 취소” 버튼으로 돌아옴',
      ],
      [
        '취소 확정',
        '다시 열어 “신청 취소 확정”을 누름',
        '0건이 되고, 버튼이 사라진 자리 대신 ‘신청 내역’ 제목으로 초점이 감',
      ],
    ],
    keyboardLink: '키보드 경로를 기록하는 양식은 ',
    keyboardMid: '에, 닫은 뒤 초점이 돌아갈 곳을 정하는 법은 ',
    keyboardTail: '에 있습니다.',
    atTitle: '실제 보조기술',
    atIntro:
      '아래 조합은 예시입니다. 실제로 가진 기기 가운데 데스크톱 하나와 모바일 하나를 골라, 그 기기에서 직접 확인합니다.',
    atCaption: '조합의 예와 확인할 것',
    atHead: ['조합 (예시)', '확인할 것'],
    at: [
      [
        '데스크톱: Windows + Firefox + NVDA',
        '읽는 위치가 단계 제목으로 오는지, 폼에서 선택지를 오갈 수 있는지, 오류와 확정을 알 수 있는지',
      ],
      [
        '모바일: iOS + Safari + VoiceOver, 또는 Android + Chrome + TalkBack',
        '터치 탐색과 쓸기로 선택지에 닿는지, 두 번 탭으로 활성화되는지, 상태와 창을 닫은 뒤의 위치를 알 수 있는지',
      ],
    ],
    atRule:
      '읽어 주는 문장이 화면의 글자와 똑같은지를 맞추지 않습니다. 대상이 무엇인지, 무엇을 할 수 있는지, 결과가 어땠는지, 잘못됐을 때 되돌릴 수 있었는지를 기록합니다. 조합마다 판본 · 모드 · 설정과 증거를 따로 둡니다.',
    notCaption: '직접 실행한 기록이 아닌 것',
    notHead: ['자료', '쓸 수 있는 곳', '쓸 수 없는 곳'],
    not: [
      ['다른 사람의 녹화', '무엇을 볼지 정하는 참고', '내가 실행했다는 기록'],
      ['Playwright의 WebKit', 'WebKit 엔진에서의 DOM 동작', 'Safari와 VoiceOver의 결과'],
      ['접근성 트리 스냅샷', '이름과 역할의 구조', '실제로 들리는 것과 조작'],
      ['가상으로 적은 음성', '교육용 설명', '어느 조합의 결과도 아님'],
      ['당사자의 제보', '무엇을 다시 볼지 정하는 출발점', '내 환경에서의 재현 기록'],
    ],
    blankLabel: '보조기술 기록 (조합마다 한 장. 복사해서 쓰기)',
    atLink: '조합을 비교하는 법은 ',
    atTail: '에 있습니다.',
    calloutTitle: '기기가 없으면 그 조합만 보류합니다',
    callout:
      '기기가 없는 조합은 “미실행”으로 적고 이유를 남깁니다. 그 칸을 다른 조합의 결과로 채우지 않습니다. 나머지 기록은 그대로 유효합니다.',
  },
  en: {
    intro:
      'After the automated checks comes operating it yourself. Go through the whole process with the keyboard alone, and then go through the same process with real assistive technology.',
    keyboardTitle: 'The keyboard path',
    keyboardCaption: 'Points to check by keyboard, and what to expect (BK-23)',
    keyboardHead: ['Point', 'Operation', 'Expectation'],
    keyboard: [
      [
        'Entering',
        'Enter the reference screen with Tab, and go back out with Shift+Tab',
        'Focus moves in the same order as what is shown, and is trapped nowhere',
      ],
      [
        'Session',
        'Choose R18 with the arrow keys and press “Next” with Enter',
        'Focus goes to the step 2 heading',
      ],
      [
        'Teaching identity check',
        'Press “Check without a code”',
        'The chosen session is kept and focus goes to the step 3 heading',
      ],
      [
        'Going on without choosing',
        'Press “To review” without choosing a registration method',
        'Focus goes to the error summary, and its link sends you to the first option',
      ],
      [
        'Fixing',
        'Choose “On site” with Space',
        'The error summary and the error text by the field disappear',
      ],
      [
        'Rejection and submitting again',
        'Submit and deliver the response, then submit again with the same content',
        '“On site” is still in step 3 after the rejection, and submitting again gives Confirmed: R18 1, R17 0',
      ],
      [
        'Closing the cancel window',
        'Open “Cancel registration”, then Escape',
        '1 remains and focus returns to the “Cancel registration” button',
      ],
      [
        'Confirming the cancellation',
        'Open it again and press “Confirm cancelling the registration”',
        '0 remain, and focus goes to the “Registrations” heading instead of where the button was',
      ],
    ],
    keyboardLink: 'A form for recording a keyboard path is in ',
    keyboardMid: ', and how to decide where focus returns after closing is in ',
    keyboardTail: '.',
    atTitle: 'Real assistive technology',
    atIntro:
      'The combinations below are examples. Of the devices you really have, pick one desktop and one mobile, and check directly on those devices.',
    atCaption: 'Example combinations and what to check',
    atHead: ['Combination (example)', 'What to check'],
    at: [
      [
        'Desktop: Windows + Firefox + NVDA',
        'Whether the reading position comes to the step heading, whether you can move between options in the form, and whether you can tell the error and the confirmation',
      ],
      [
        'Mobile: iOS + Safari + VoiceOver, or Android + Chrome + TalkBack',
        'Whether explore by touch and swiping reach the options, whether a double tap activates, and whether you can tell the status and the position after closing the window',
      ],
    ],
    atRule:
      'Do not match whether the spoken sentence equals the text on the screen. Record whether you could tell what the target is, what you can do, what the result was, and whether you could recover when it went wrong. Keep versions, modes, settings, and evidence separately for each combination.',
    notCaption: 'What is not a record of running it directly',
    notHead: ['Material', 'Where it can be used', 'Where it cannot'],
    not: [
      ['Someone else’s recording', 'A reference for what to look at', 'A record that I ran it'],
      [
        'Playwright’s WebKit',
        'DOM behavior in the WebKit engine',
        'Results of Safari and VoiceOver',
      ],
      [
        'An accessibility tree snapshot',
        'The structure of names and roles',
        'What is really heard, and operating',
      ],
      ['Speech written as fiction', 'A teaching explanation', 'Not a result of any combination'],
      [
        'A report from a person affected',
        'The starting point for what to look at again',
        'A reproduction record in my environment',
      ],
    ],
    blankLabel: 'Assistive technology record (one sheet per combination; copy and use)',
    atLink: 'How to compare combinations is in ',
    atTail: '.',
    calloutTitle: 'Without the device, hold only that combination',
    callout:
      'Write a combination you have no device for as “not run”, with the reason. Do not fill that cell with the result of another combination. The other records stay valid.',
  },
};

export const ManualSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.manual.id}>
      <DocH2 {...toc.manual} />
      <p>{c.intro}</p>
      <DocH3>{c.keyboardTitle}</DocH3>
      <DocTable caption={c.keyboardCaption} head={c.keyboardHead} rows={c.keyboard} />
      <p>
        {c.keyboardLink}
        <PageLink locale={locale} id="keyboard-path-check" hash="final-task" />
        {c.keyboardMid}
        <PageLink locale={locale} id="focus-return-paths" hash="final-task" />
        {c.keyboardTail}
      </p>
      <DocH3>{c.atTitle}</DocH3>
      <p>{c.atIntro}</p>
      <DocTable caption={c.atCaption} head={c.atHead} rows={c.at} />
      <p>{c.atRule}</p>
      <DocTable caption={c.notCaption} head={c.notHead} rows={c.not} />
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <p>
        {c.atLink}
        <PageLink locale={locale} id="evidence-comparison" hash="final-task" />
        {c.atTail}
      </p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
