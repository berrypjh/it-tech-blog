import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '15장 · 5 / 5',
    title: '음성 입력 · 외부 키보드 · 스위치와 입력 방식 전환 지원하기',
    lead: (
      <>
        태블릿을 손가락으로 쓰다가 키보드를 연결하고, 손이 바쁠 때는 말로 버튼을 누릅니다. 한 사람이
        한 화면에서 입력 방식을 여러 번 바꿉니다. 이 페이지는{' '}
        <strong className="text-text-default">어느 방식으로 넘어가도 같은 과업이 이어지는지</strong>
        를 확인하고, 최종 과업으로 15장을 마칩니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 2개',
    learnItems: [
      '보이는 글자를 접근 가능한 이름에 담아 음성으로 부를 수 있게 하기',
      '터치 · 마우스 · 키보드를 어느 순간에도 배제하지 않기',
      '최종 과업: 끌기 취소 → 탭으로 이동 → 키보드로 되돌리기',
      '입력 방식별 기록과 실제 기기에서 확인할 것 나누기',
    ],
  },
  en: {
    eyebrow: 'Chapter 15 · 5 of 5',
    title: 'Supporting speech input, external keyboards, switches, and switching input methods',
    lead: (
      <>
        You use a tablet by finger, connect a keyboard, and press buttons by voice when your hands
        are busy. One person changes input methods many times on one screen. This page checks{' '}
        <strong className="text-text-default">
          whether the same task carries on whichever method you move to
        </strong>
        , and closes chapter 15 with a final task.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '2 in-browser exercises',
    learnItems: [
      'Putting visible text into the accessible name so it can be called by voice',
      'Never excluding touch, mouse, or keyboard at any moment',
      'Final task: cancel a drag → move by tap → move back by keyboard',
      'Splitting a record per input method from what to check on real devices',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
