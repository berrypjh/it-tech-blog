import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '18장 · 4 / 6',
    title: 'iOS VoiceOver와 Android TalkBack으로 모바일 웹 검증하기',
    lead: (
      <>
        화면 낭독기를 켠 휴대전화에서는 버튼을 만져도 눌리지 않습니다. 만지면 읽고, 두 번 탭해야
        실행됩니다. 이 페이지는 iOS의 Safari와 VoiceOver, Android의 Chrome과 TalkBack을{' '}
        <strong className="text-text-default">서로 다른 조합으로 구분</strong>해 시작과 정지, 대표
        제스처를 확인하고, 순서 바꾸기 · 오류 수정 · 프레임 이탈 과업을 직접 터치와 따로 기록합니다.
        이 글의 절차는 Apple과 Google의 도움말에서 확인한 것이고, 저자가 이 조합들을 직접 실행한
        결과가 아닙니다.
      </>
    ),
    readingTime: '읽는 시간 약 16분',
    learnItems: [
      '두 플랫폼의 시작 · 정지 · 도움말과 설정 확인하기',
      '터치 탐색 · 순차 이동 · 활성화와 접근성 초점 구분하기',
      '로터와 읽기 제어로 제목 · 컨트롤을 찾아 네 단계 과업 하기',
      '보조기술을 끈 직접 터치와 보조기술 경로를 따로 기록하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 18 · 4 of 6',
    title: 'Verifying the mobile web with iOS VoiceOver and Android TalkBack',
    lead: (
      <>
        On a phone with a screen reader on, touching a button does not press it. A touch reads it,
        and a double-tap activates it. This page treats Safari with VoiceOver on iOS and Chrome with
        TalkBack on Android{' '}
        <strong className="text-text-default">as two different combinations</strong>, checks start,
        stop, and representative gestures, and records the reorder, error-fixing, and frame-leaving
        tasks apart from direct touch. The steps here were checked in Apple’s and Google’s help;
        they are not results of the author running these combinations.
      </>
    ),
    readingTime: 'About 16 min read',
    learnItems: [
      'Checking start, stop, help, and settings on the two platforms',
      'Telling explore by touch, sequential moves, and activation apart, and what accessibility focus is',
      'Finding headings and controls with the rotor and reading controls to do the four-step task',
      'Recording direct touch with assistive technology off apart from the assistive technology path',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
