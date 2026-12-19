import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '19장 · 5 / 6',
    title: '확대 · Reflow · 대비 · 모션 · 터치 · 콘텐츠를 수동 검사하기',
    lead: (
      <>
        창을 320픽셀로 좁혀서 확인했습니다. 400% 확대를 점검한 걸까요? 폭은 같지만 같은 점검이
        아닙니다. 이 페이지는 자동 검사가 답하지 못하는 것을{' '}
        <strong className="text-text-default">사람이 직접 보고 적는 점검표</strong>로 정리합니다.
        대상은 19.3의 음소거 버튼입니다. 이 페이지는 색이나 배율, 보조기술의 결과를 계산해 보여 주지
        않습니다. 값은 여러분이 실제 화면에서 보고 적습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    learnItems: [
      '글자 200% 확대와 320 CSS 픽셀 리플로 구분하기',
      '확대와 창 줄이기의 차이, 리플로의 예외 알기',
      '대비 · 포커스 · 강제 색 · 모션 · 터치 · 콘텐츠를 점검표로 보기',
      '본 것과 하지 않은 것을 나눠 기록하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 19 · 5 of 6',
    title: 'Manually checking zoom, reflow, contrast, motion, touch, and content',
    lead: (
      <>
        You narrowed the window to 320 pixels and confirmed it. Did you check 400% zoom? The width
        is the same, but it is not the same check. This page arranges what automated checks cannot
        answer into{' '}
        <strong className="text-text-default">
          a checklist a person looks through and writes down
        </strong>
        . The target is the mute button from 19.3. This page does not compute or show colors, zoom
        levels, or assistive technology results. You write the values from what you see on a real
        screen.
      </>
    ),
    readingTime: 'About 14 min read',
    learnItems: [
      'Telling 200% text resize from reflow at 320 CSS pixels',
      'Knowing how zoom differs from shrinking the window, and the exception to reflow',
      'Looking at contrast, focus, forced colors, motion, touch, and content with a checklist',
      'Recording what was seen apart from what was not done',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
