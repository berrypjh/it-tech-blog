import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '21장 · 2 / 6',
    title: 'HTML · CSS · ARIA · 포커스 · 상태 · 플랫폼 중 원인 계층 찾기',
    lead: (
      <>
        두 버튼의 이름이 같다는 것을 확인했다면 원인을 찾은 것일까요? 아직 아닙니다. 이름이 같아도
        구별되는 화면이 있고, 이름이 달라도 구별되지 않는 화면이 있습니다. 이 페이지는 EVT-17의 원인
        후보를 <strong className="text-text-default">여섯 계층의 반증할 수 있는 가설</strong>로
        나누고 하나씩 줄여 갑니다. 결함이 있는 버전은 코드로만 싣습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    learnItems: [
      '원인 후보를 여섯 계층으로 나누기',
      '가설마다 관찰할 값과 반증 검사 정하기',
      '한 번에 변수 하나만 바꿔 줄이기',
      '사실 · 가설 · 미확인을 따로 적기',
    ],
  },
  en: {
    eyebrow: 'Chapter 21 · 2 of 6',
    title: 'Finding the cause layer among HTML, CSS, ARIA, focus, state, and platform',
    lead: (
      <>
        If you confirmed that two buttons have the same name, have you found the cause? Not yet.
        Some screens are distinguishable with identical names, and some are not with different
        names. This page splits the cause candidates of EVT-17 into{' '}
        <strong className="text-text-default">refutable hypotheses in six layers</strong> and
        narrows them one at a time. Defective versions appear as code only.
      </>
    ),
    readingTime: 'About 14 min read',
    learnItems: [
      'Splitting cause candidates into six layers',
      'Setting a value to observe and a refuting check per hypothesis',
      'Narrowing by changing one variable at a time',
      'Writing facts, hypotheses, and unknowns apart',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
