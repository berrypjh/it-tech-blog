import type { DocReference } from '@it-tech-blog/ui';
import { same } from '@it-tech-blog/ui';

/** 18장 근거를 공식 원문에서 확인한 날. */
const CHECKED = { ko: '2026-12-20 확인', en: 'checked 2026-12-20' };

const ref = (
  href: string,
  source: string,
  title: string,
  ko: string,
  en: string,
): DocReference => ({
  href,
  source: same(source),
  title: same(title),
  note: { ko: `${ko} (${CHECKED.ko})`, en: `${en} (${CHECKED.en})` },
});

const APPLE_MAC_KO = 'Apple 지원 문서. 판 선택 목록의 최신은 macOS 27이고 날짜는 적혀 있지 않음';
const APPLE_MAC_EN =
  'Apple Support guide; the newest entry in its version selector is macOS 27, and no date is given';
const APPLE_IOS_KO =
  'Apple 지원 문서. 판 선택 목록의 최신은 iOS 27이고 날짜는 적혀 있지 않음. 긴 페이지라 일부는 요약으로 확인';
const APPLE_IOS_EN =
  'Apple Support guide; the newest entry in its version selector is iOS 27, and no date is given. A long page, partly checked through a summary';
const GOOGLE_KO = 'Google 도움말. 날짜와 대상 버전은 적혀 있지 않음';
const GOOGLE_EN = 'Google Help; no date or target version is given';

/**
 * 18장이 참고한 공식 문서. 저자가 단계를 확인한 출처이고, 본문의 중요한 단계는 이 문서를 열지 않아도 따라 할 수 있게 적는다.
 * 이 글은 어느 조합도 직접 실행하지 않았다. note에는 문서의 판과 확인한 범위를 적는다.
 */
export const SOURCES = {
  involvingUsers: ref(
    'https://www.w3.org/WAI/test-evaluate/involving-users/',
    'W3C WAI',
    'Involving Users in Evaluating Web Accessibility',
    'WAI 안내 문서. 2021-06-01 갱신, 링크는 2024-04-30 갱신',
    'WAI resource; updated 2021-06-01, links updated 2024-04-30',
  ),
  nvdaGuide: ref(
    'https://download.nvaccess.org/documentation/userGuide.html',
    'NV Access',
    'NVDA 2026.3.2 User Guide',
    'NVDA 2026.3.2용 공식 사용자 가이드. 키보드 · 탐색 모드 · 설정 부분을 확인',
    'Official user guide for NVDA 2026.3.2; the keyboard, browse mode, and settings parts were checked',
  ),
  voMacWelcome: ref(
    'https://support.apple.com/guide/voiceover/welcome/mac',
    'Apple',
    'VoiceOver User Guide for Mac',
    `${APPLE_MAC_KO}. “for macOS 27”로 표시됨`,
    `${APPLE_MAC_EN}. Shown as “for macOS 27”`,
  ),
  voMacOnOff: ref(
    'https://support.apple.com/guide/voiceover/turn-voiceover-on-or-off-vo2682/mac',
    'Apple',
    'Turn VoiceOver on or off on Mac',
    APPLE_MAC_KO,
    APPLE_MAC_EN,
  ),
  voMacRotor: ref(
    'https://support.apple.com/guide/voiceover/mchlp2719/mac',
    'Apple',
    'Use the VoiceOver rotor on Mac',
    APPLE_MAC_KO,
    APPLE_MAC_EN,
  ),
  voMacCommands: ref(
    'https://support.apple.com/guide/voiceover/control-your-mac-with-keyboard-commands-vo2681/mac',
    'Apple',
    'Control your Mac using keyboard commands with VoiceOver',
    APPLE_MAC_KO,
    APPLE_MAC_EN,
  ),
  voMacTracking: ref(
    'https://support.apple.com/guide/voiceover/cursor-tracking-and-wrapping-vo15534/mac',
    'Apple',
    'Cursor tracking and wrapping in VoiceOver on Mac',
    APPLE_MAC_KO,
    APPLE_MAC_EN,
  ),
  voMacTab: ref(
    'https://support.apple.com/guide/voiceover/tab-key-vo2753/mac',
    'Apple',
    'Use VoiceOver and the Tab key to navigate on Mac',
    APPLE_MAC_KO,
    APPLE_MAC_EN,
  ),
  voIosStart: ref(
    'https://support.apple.com/guide/iphone/turn-on-and-practice-voiceover-iph3e2e415f/ios',
    'Apple',
    'Turn on and practice VoiceOver on iPhone',
    APPLE_IOS_KO,
    APPLE_IOS_EN,
  ),
  voIosGestures: ref(
    'https://support.apple.com/guide/iphone/use-voiceover-gestures-iph3e2e2281/ios',
    'Apple',
    'Use VoiceOver gestures on iPhone',
    APPLE_IOS_KO,
    APPLE_IOS_EN,
  ),
  voIosApps: ref(
    'https://support.apple.com/guide/iphone/iphe4ee74be8/ios',
    'Apple',
    'Use VoiceOver in apps on iPhone',
    APPLE_IOS_KO,
    APPLE_IOS_EN,
  ),
  talkBackOn: ref(
    'https://support.google.com/accessibility/android/answer/6007100?hl=en',
    'Google',
    'Turn on TalkBack',
    GOOGLE_KO,
    GOOGLE_EN,
  ),
  talkBackGestures: ref(
    'https://support.google.com/accessibility/android/answer/6151827?hl=en',
    'Google',
    'Use TalkBack gestures',
    'Google 도움말. 날짜는 없고 제스처 표가 TalkBack 9.1 이상과 8.2 이하로 나뉨',
    'Google Help; no date, and its gesture tables are split into TalkBack 9.1 and up and 8.2 and lower',
  ),
  talkBackChrome: ref(
    'https://support.google.com/accessibility/android/answer/2633135?hl=en',
    'Google',
    'Use TalkBack to browse the web with Chrome',
    GOOGLE_KO,
    GOOGLE_EN,
  ),
  magnifier: ref(
    'https://support.microsoft.com/en-us/accessibility/windows/magnifier/chapter-1-introducing-magnifier',
    'Microsoft',
    'Magnifier guide — Chapter 1: Introducing Magnifier',
    'Microsoft 지원 문서. Windows 11 탭 기준으로 1~3장(소개 · 보기 · 확대와 이동)을 확인. 날짜는 적혀 있지 않음',
    'Microsoft Support; chapters 1 to 3 (introduction, views, zooming and panning) checked on the Windows 11 tab. No date is given',
  ),
  voiceControlIos: ref(
    'https://support.apple.com/guide/iphone/use-voice-control-iph2c21a3c88/27/ios/27',
    'Apple',
    'Use Voice Control to interact with iPhone',
    'Apple 지원 문서(iOS 27 경로). 긴 페이지라 대부분을 요약으로 확인했고 끝부분은 읽지 못함',
    'Apple Support guide (iOS 27 path); a long page, mostly checked through a summary, and the end was not read',
  ),
  switchControlIos: ref(
    'https://support.apple.com/guide/iphone/select-items-perform-actions-and-more-iph8de250c54/27/ios/27',
    'Apple',
    'Use Switch Control on iPhone to select items, perform actions, and more',
    'Apple 지원 문서(iOS 27 경로). 설정 페이지(Set up and turn on Switch Control on iPhone)와 함께 요약으로 확인',
    'Apple Support guide (iOS 27 path); checked through a summary together with the setup page (Set up and turn on Switch Control on iPhone)',
  ),
  switchAccess: ref(
    'https://support.google.com/accessibility/android/answer/6395627?hl=en',
    'Google',
    'Tips for using Switch Access',
    `${GOOGLE_KO}. 설정(answer 6301490)과 끄기(answer 6301498) 문서를 함께 확인`,
    `${GOOGLE_EN}. Checked together with the setup (answer 6301490) and turn-off (answer 6301498) pages`,
  ),
  brailleAndroid: ref(
    'https://support.google.com/accessibility/android/answer/3535226?hl=en',
    'Google',
    'Connect to a braille display',
    'Google 도움말. TalkBack 13.0 이상을 요구한다고 적혀 있음. 날짜는 적혀 있지 않음',
    'Google Help; states that TalkBack 13.0 or higher is required. No date is given',
  ),
  jawsForms: {
    href: 'https://support.freedomscientific.com/SurfsUp/9-Forms.htm',
    source: same('Freedom Scientific'),
    title: same('Surf’s Up: Forms'),
    note: {
      ko: 'JAWS 교육 자료. 2026-12-20에 접근이 거부되어 열지 못함. 이 글은 내용을 확인하지 못했고, 그래서 본문에 JAWS의 키를 적지 않음',
      en: 'JAWS training material; access was refused on 2026-12-20, so it could not be opened. This page did not check its content and therefore gives no JAWS keys in the body',
    },
  } satisfies DocReference,
};
