import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '20장 · 1 / 5',
    title: '의미 · 이름 · 상태 · 키보드 · 포커스 · 알림 계약 정의하기',
    lead: (
      <>
        “접근 가능한 버튼”이라고 적으면 다음 사람이 같은 버튼을 만들 수 있을까요? 만들 수 없습니다.
        무엇을 지켜야 하는지가 적혀 있지 않기 때문입니다. 이 페이지는 12.1의 “알림음 음소거”와
        19장의 S17 버튼을 이어,{' '}
        <strong className="text-text-default">검사할 수 있는 문장으로 된 계약</strong>을 표로
        적습니다. 조작해 볼 실물은 19장과 20.3에 있고, 이 페이지는 표로 읽습니다.
      </>
    ),
    readingTime: '읽는 시간 약 12분',
    learnItems: [
      '계약의 한 행에 들어갈 여섯 가지 적기',
      '의미 · 이름 · 상태 · 키보드 · 포커스 · 알림을 나눠 정하기',
      '토글과 이름이 바뀌는 명령 버튼 구분하기',
      '비활성 · 대기 · 오류 · 제거에서 초점이 갈 곳 정하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 20 · 1 of 5',
    title: 'Defining contracts for meaning, name, state, keyboard, focus, and notifications',
    lead: (
      <>
        If you write “an accessible button”, can the next person build the same button? They cannot,
        because what must hold is not written. This page connects “Mute notification sound” from
        12.1 with the S17 button from chapter 19 and writes{' '}
        <strong className="text-text-default">
          a contract made of sentences that can be checked
        </strong>{' '}
        as tables. The real controls to operate are in chapter 19 and 20.3; this page is read as
        tables.
      </>
    ),
    readingTime: 'About 12 min read',
    learnItems: [
      'Writing the six things that go into one row of a contract',
      'Defining meaning, name, state, keyboard, focus, and notifications separately',
      'Telling a toggle from a command button whose name changes',
      'Deciding where focus goes for unavailable, waiting, error, and removal',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
