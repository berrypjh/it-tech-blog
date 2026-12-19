import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '15장 · 4 / 5',
    title: '화면 방향 · 동작 감지 · 확대 · 가상 키보드에 대응하기',
    lead: (
      <>
        휴대전화를 휠체어 거치대에 가로로 고정해 쓰는 사람이 있고, 손이 떨려 기기를 흔드는 동작이
        저절로 일어나는 사람이 있습니다. 화면을 키우면 보이는 영역이 줄고, 키보드가 올라오면 더
        줄어듭니다. 이 페이지는{' '}
        <strong className="text-text-default">기기의 상태가 바뀌어도 과업이 이어지는지</strong>를
        확인합니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '화면 방향을 묶지 않고 필수 예외 판정하기',
      '동작 입력에 일반 컨트롤 대안과 끄기 두기',
      '확대를 막지 않고 보이는 영역의 값 읽기',
      '좁은 폼에서 회전 · 확대 뒤에도 값과 오류 지키기',
    ],
  },
  en: {
    eyebrow: 'Chapter 15 · 4 of 5',
    title: 'Responding to orientation, motion actuation, zoom, and virtual keyboards',
    lead: (
      <>
        Some people use a phone fixed in landscape on a wheelchair mount, and some have tremors that
        shake the device unintentionally. Zooming shrinks the visible area, and a keyboard shrinks
        it further. This page checks{' '}
        <strong className="text-text-default">
          whether the task carries on when the device’s state changes
        </strong>
        .
      </>
    ),
    readingTime: 'About 13 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Not locking orientation, and judging the essential exception',
      'Giving motion input an ordinary control alternative and a way to turn it off',
      'Not blocking zoom, and reading the values of the visible area',
      'Keeping values and errors in a narrow form after rotating and zooming',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
