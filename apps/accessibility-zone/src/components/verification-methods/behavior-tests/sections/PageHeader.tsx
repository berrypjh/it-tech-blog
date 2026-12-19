import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '19장 · 3 / 6',
    title: '역할 · 이름 · 상태 · 키보드 · 포커스를 행동으로 검증하기',
    lead: (
      <>
        클릭 검사가 통과했습니다. 키보드로도 될까요? 클릭 검사는 그것을 말해 주지 않습니다. 이
        페이지는 음소거 버튼을{' '}
        <strong className="text-text-default">역할과 이름으로 찾고, 키와 클릭으로 구동해</strong>{' '}
        상태와 횟수, 초점 위치를 단언하는 검사를 씁니다. 그리고 같은 경로를 직접 따라가며 눈으로
        확인합니다. 이 페이지는 여러분의 조작을 채점하지 않습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '역할 · 이름 · 현재 상태를 locator와 단언으로 읽기',
      'Enter · Space · 클릭마다 한 번씩만 바뀌는지 검사하기',
      'Tab으로 도달하고 떠나는 경로와 초점 위치 확인하기',
      '검사가 증명하지 않는 것을 기록에 구분해 적기',
    ],
  },
  en: {
    eyebrow: 'Chapter 19 · 3 of 6',
    title: 'Verifying role, name, state, keyboard, and focus through behavior',
    lead: (
      <>
        The click check passed. Does it work with a keyboard too? A click check does not tell you.
        This page writes a check that{' '}
        <strong className="text-text-default">
          finds the mute button by role and name and drives it with keys and clicks
        </strong>
        , asserting state, count, and where focus is. Then you follow the same path yourself and
        confirm it with your own eyes. This page does not grade what you do.
      </>
    ),
    readingTime: 'About 14 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Reading role, name, and current state with locators and assertions',
      'Checking that Enter, Space, and click each change the state exactly once',
      'Confirming the path that reaches and leaves by Tab and where focus is',
      'Writing apart in the record what the check does not prove',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
