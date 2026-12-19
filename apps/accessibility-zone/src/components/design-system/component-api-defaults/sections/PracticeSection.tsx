import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';
import { Steps } from '@/components/shared/Steps';

import { SessionMuteDemo } from '../demos/SessionMuteDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro: [
      '같은 토글이 두 문맥에 있습니다. 위는 개인 설정 하나이고, 아래는 회차 목록입니다. 이름과 행동의 검사는 ',
      '에서 다뤘습니다. 여기서는 표의 여섯 단계를 직접 따라갑니다.',
    ],
    steps: [
      '“S17 알림 음소거”를 Enter나 Space로 누릅니다.',
      '저장 중인 채로 한 번 더 누르고 보낸 요청 수를 봅니다.',
      '“S17 요청에 실패로 응답”을 누릅니다.',
      '“S17 저장 다시 시도”를 누르고, “S17 요청에 성공으로 응답”을 누릅니다.',
      '단계마다 S18의 상태와 설명을 함께 봅니다.',
    ],
    instructions:
      '위 순서대로 조작하며 S17의 눌림 상태 · 설명 · 초점과 S18이 그대로인지를 상태 전이 표와 견주세요.',
    solution: [
      '2단계에서 요청 수는 1에 머뭅니다. 저장 중에는 토글이 초점에 남아 있지만 누름을 무시합니다.',
      '실패 뒤 S17은 음소거 해제 그대로이고, 오류 설명이 S17 버튼에만 이어집니다. S18의 이름과 설명, 눌림 상태는 바뀌지 않습니다.',
      '재시도가 성공하면 S17만 음소거 적용이 됩니다. 응답 버튼을 키보드로 눌렀다면 초점은 S17 토글로 옵니다.',
      '바꿔 볼 조건: 저장 중에 “두 회차의 순서 바꾸기”를 누른 뒤 응답해 보세요. 상태가 순서가 아니라 회차를 따라가야 합니다. 언어를 영어로 바꾸고 화면 폭을 320픽셀로 줄여 긴 이름이 줄바꿈되는지도 확인합니다.',
    ],
    after:
      '이 실습이 맞게 움직여도 화면 낭독기가 대기와 오류를 어떻게 전하는지는 알 수 없습니다. 그것은 실제 보조기술로 확인하고, 하지 않았다면 미실행으로 남깁니다.',
  },
  en: {
    intro: [
      'The same toggle sits in two contexts: a single personal setting above and a session list below. Checks of name and behavior were covered in ',
      '. Here you follow the six steps of the table yourself.',
    ],
    steps: [
      'Press “Mute S17 notifications” with Enter or Space.',
      'Press it once more while it is saving and look at the number of requests sent.',
      'Press “Respond to the S17 request with a failure”.',
      'Press “Retry saving S17”, then “Respond to the S17 request with a success”.',
      'At each step look at the state and description of S18 as well.',
    ],
    instructions:
      'Operate in the order above and compare the pressed state, description, and focus of S17, and whether S18 is unchanged, with the state transition table.',
    solution: [
      'At step 2 the request count stays at 1. While saving, the toggle stays focusable but ignores the press.',
      'After the failure S17 stays not muted, and the error description is wired only to the S17 button. The name, description, and pressed state of S18 do not change.',
      'When the retry succeeds, only S17 becomes muted. If you pressed the response button by keyboard, focus comes to the S17 toggle.',
      'Conditions to change: while saving, press “Swap the order of the two sessions” and then respond. State must follow the session, not the order. Switch the language and narrow the screen to 320 pixels to confirm long names wrap.',
    ],
    after:
      'Even if this exercise behaves correctly, you cannot tell how a screen reader conveys waiting and error. Confirm that with real assistive technology, and if it was not done, leave it as not run.',
  },
};

export const PracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.practice.id}>
      <DocH2 {...toc.practice} />
      <p>
        {c.intro[0]}
        <PageLink locale={locale} id="behavior-tests" />
        {c.intro[1]}
      </p>
      <Steps items={c.steps} />
      <SessionMuteDemo instructions={c.instructions}>
        {c.solution.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </SessionMuteDemo>
      <p>{c.after}</p>
    </section>
  );
};
