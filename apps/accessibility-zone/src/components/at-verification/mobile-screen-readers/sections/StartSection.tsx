import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 휴대전화의 브라우저에서 화면 낭독기로 순서를 바꾸고, 오류를 고쳐 제출하고, 프레임에서 나오는 것입니다. iOS의 Safari와 VoiceOver, Android의 Chrome과 TalkBack은 제스처도 설정도 다른 별개의 조합이므로 환경표를 따로 씁니다.',
    predict:
      '먼저 예상해 보세요. 화면 낭독기를 켠 뒤 끄는 방법을 모른다면, 설정 화면의 스위치를 한 번 탭해서 끌 수 있을까요?',
    answer:
      '한 번 탭으로는 꺼지지 않습니다. 켜져 있는 동안에는 탭이 “읽기”이고 두 번 탭이 “실행”이기 때문입니다. 그래서 켜기 전에 끄는 길부터 확인합니다.',
    caption: '두 플랫폼의 시작 · 정지 · 도움말',
    head: ['목적', 'iOS · VoiceOver', 'Android · TalkBack'],
    rows: [
      [
        '켜고 끄기',
        '설정 > 손쉬운 사용 > VoiceOver. Siri에게 VoiceOver를 켜거나 꺼 달라고 말할 수 있고, 손쉬운 사용 단축키나 제어 센터에 넣어 두었다면 그것으로도 됩니다',
        '설정 > 접근성 > TalkBack > TalkBack 사용. 단축키를 설정해 두었다면 음량 버튼 두 개를 몇 초 동안 함께 누릅니다. Google 어시스턴트에게 TalkBack을 켜거나 꺼 달라고 말할 수도 있습니다',
      ],
      [
        '말 멈추기',
        '두 손가락으로 한 번 탭하면 멈추고, 다시 탭하면 이어 말합니다',
        '두 손가락으로 한 번 탭하면 멈추거나 이어 말합니다 (TalkBack 9.1 이상의 제스처 표 기준)',
      ],
      [
        '제스처 연습',
        '설정 > 손쉬운 사용 > VoiceOver에서 VoiceOver를 켠 뒤 “VoiceOver 연습”을 엽니다. 끝나면 “완료”를 고르고 두 번 탭합니다',
        'TalkBack을 처음 켜면 튜토리얼이 열립니다. 다시 보려면 TalkBack 설정 > 튜토리얼 및 도움말로 갑니다',
      ],
      [
        '설정 확인',
        '로터에 넣을 항목은 설정 > 손쉬운 사용 > VoiceOver > 로터에서 고릅니다',
        '제스처는 TalkBack 설정 > 제스처, 읽기 제어 항목은 TalkBack 설정 > 메뉴 맞춤설정 > 읽기 제어 맞춤설정에서 봅니다',
      ],
    ],
    after:
      '메뉴 이름은 영어 도움말의 경로를 우리말로 옮긴 것이라, 기기의 언어와 버전에 따라 글자가 조금 다를 수 있습니다. Google의 도움말은 TalkBack을 켜는 방법이 휴대전화와 Android 버전에 따라 조금 다를 수 있다고 적습니다. 자신의 기기에서 실제 경로를 확인해 환경표에 적습니다.',
    calloutTitle: '켜기 전에 끄는 길을 한 번 해 봅니다',
    callout:
      '음성으로 끄기(Siri, Google 어시스턴트)나 단축키가 준비돼 있는지 먼저 확인합니다. 준비되지 않았다면 설정 화면까지 가서, 스위치를 만져 선택한 뒤 두 번 탭하는 순서로 끕니다. 다른 사람의 기기라면 단축키를 새로 만들거나 설정을 바꾸지 않고, 주인에게 끄는 방법을 먼저 묻습니다.',
  },
  en: {
    intro:
      'The task is to reorder items, fix errors and submit, and leave a frame with a screen reader in a phone browser. Safari with VoiceOver on iOS and Chrome with TalkBack on Android are separate combinations with different gestures and settings, so each gets its own environment table.',
    predict:
      'Predict first. If you turn on a screen reader without knowing how to turn it off, can you turn it off with one tap on the switch in Settings?',
    answer:
      'One tap does not turn it off. While it is on, a tap means “read” and a double-tap means “activate”. So check the way off before turning it on.',
    caption: 'Start, stop, and help on the two platforms',
    head: ['Purpose', 'iOS with VoiceOver', 'Android with TalkBack'],
    rows: [
      [
        'Turn on and off',
        'Settings > Accessibility > VoiceOver. You can ask Siri to turn VoiceOver on or off, and if you added it to the Accessibility Shortcut or Control Center, those work too',
        'Settings > Accessibility > TalkBack > Use TalkBack. If the shortcut is set up, hold both volume buttons for a few seconds. You can also ask Google Assistant to turn TalkBack on or off',
      ],
      [
        'Silence speech',
        'A two-finger tap pauses, and another continues',
        'A two-finger tap pauses or resumes speech (per the gesture table for TalkBack 9.1 and up)',
      ],
      [
        'Practice gestures',
        'In Settings > Accessibility > VoiceOver, turn VoiceOver on, then open VoiceOver Practice. When finished, choose Done and double-tap',
        'The tutorial opens the first time you turn TalkBack on. To see it again, go to TalkBack settings > Tutorial and Help',
      ],
      [
        'Check settings',
        'Choose rotor items in Settings > Accessibility > VoiceOver > Rotor',
        'Gestures are in TalkBack settings > Gestures, and reading control items in TalkBack settings > Customize menus > Customize reading controls',
      ],
    ],
    after:
      'Menu wording can differ a little by device language and version. Google’s help says how you turn on TalkBack can be a little different depending on your phone and its version of Android. Confirm the actual path on your own device and write it in the environment table.',
    calloutTitle: 'Try the way off once before turning it on',
    callout:
      'First check that turning it off by voice (Siri, Google Assistant) or a shortcut is ready. If not, go to the Settings screen, touch the switch to select it, then double-tap, in that order. On someone else’s device, do not create shortcuts or change settings; ask the owner how to turn it off first.',
  },
};

export const StartSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.start.id}>
      <DocH2 {...toc.start} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
