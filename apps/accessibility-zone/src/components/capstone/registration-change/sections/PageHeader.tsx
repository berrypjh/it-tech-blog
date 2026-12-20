import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '23장 · 4 / 4',
    title: '컴포넌트 계약 · 회귀 테스트 · 미지의 변경 요구까지 완성하기',
    lead: (
      <>
        고친 화면은 다음 변경에서도 그대로일까요? 이 페이지에서는 BK-23의 신청 부품에{' '}
        <strong className="text-text-default">
          계약을 적고, 검사가 결함을 실제로 잡는지 입증하고, 처음 보는 변경 요청을 근거로
          해결합니다.
        </strong>{' '}
        마지막에는 지금까지의 기록을 다른 사람이 다시 확인할 수 있게 인계합니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '신청 부품이 지켜야 할 것을 계약으로 적기',
      '회귀 검사가 결함을 잡는지 네 단계로 입증하기',
      '처음 보는 변경 요청을 근거로 해결하기',
      '여덟 제출물을 검토해 인계하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 23 · 4 of 4',
    title: 'Completing the component contract, regression tests, and an unknown change request',
    lead: (
      <>
        Will the fixed screen stay that way at the next change? On this page, for the registration
        component of BK-23, you{' '}
        <strong className="text-text-default">
          write a contract, prove that the checks really catch the defects, and resolve a change
          request you have not seen before with evidence.
        </strong>{' '}
        At the end you hand over your records so that someone else can check them again.
      </>
    ),
    readingTime: 'About 14 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Writing what the registration component must keep as a contract',
      'Proving in four steps that a regression check catches the defect',
      'Resolving a change request you have not seen with evidence',
      'Reviewing eight submissions and handing them over',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
