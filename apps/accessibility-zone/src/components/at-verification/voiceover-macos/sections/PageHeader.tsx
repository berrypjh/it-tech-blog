import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '18장 · 3 / 6',
    title: 'VoiceOver와 macOS Safari에서 커서 · Rotor · 상호작용 검증하기',
    lead: (
      <>
        VoiceOver로 입력란까지 읽어 갔는데 글자를 치면 다른 곳에 입력됩니다. 읽는 위치와 키보드
        초점이 서로 다른 곳에 있었기 때문입니다. 이 페이지는 macOS Safari에서{' '}
        <strong className="text-text-default">
          VoiceOver 커서 · 키보드 초점 · 현재 그룹을 구분
        </strong>
        하고, Rotor로 제목과 폼 컨트롤을 찾아 같은 과업을 한 뒤, 프레임 안팎을 드나드는 전이 과업을
        한 번 합니다. 이 글의 절차는 Apple의 사용자 가이드에서 확인한 것이고, 저자가 이 조합을 직접
        실행한 결과가 아닙니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    learnItems: [
      'VoiceOver의 시작 · 말 멈추기 · 종료와 VO 보조키 확인하기',
      'VoiceOver 커서와 키보드 초점, 그룹 상호작용의 진입과 이탈 구분하기',
      'Rotor로 제목 · 폼 컨트롤을 찾고 없는 항목은 순차 탐색으로 대조하기',
      '읽는 위치만 바뀐 경우와 실제로 입력할 수 없는 경우 따로 재현하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 18 · 3 of 6',
    title: 'Verifying cursor, rotor, and interaction with VoiceOver and macOS Safari',
    lead: (
      <>
        You read your way to a text field with VoiceOver, type, and the letters land somewhere else.
        The reading position and keyboard focus were in different places. This page works in macOS
        Safari to{' '}
        <strong className="text-text-default">
          tell the VoiceOver cursor, keyboard focus, and the current group apart
        </strong>
        , finds headings and form controls with the rotor to do the same tasks, then does one
        transition task in and out of a frame. The steps here were checked in Apple’s user guide;
        they are not results of the author running this combination.
      </>
    ),
    readingTime: 'About 15 min read',
    learnItems: [
      'Checking how to start VoiceOver, silence speech, and turn it off, plus the VO modifier',
      'Telling the VoiceOver cursor from keyboard focus, and entering and leaving group interaction',
      'Finding headings and form controls with the rotor, and cross-checking missing items by sequential navigation',
      'Reproducing separately a reading position that moved alone and input that is really impossible',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
