import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '20장 · 2 / 5',
    title: '색 · 타이포그래피 · 포커스 · 모션 · 목표 크기 토큰 설계하기',
    lead: (
      <>
        토큰 이름이 primary이면 대비도 충분할까요? 이름은 아무것도 보장하지 않습니다. 대비는 그 색이
        놓인 배경과의 조합에서 정해집니다. 이 페이지는 이 존의 실제 토큰과 전역 규칙을{' '}
        <strong className="text-text-default">목적에서 검사 방법까지 한 행으로</strong> 추적합니다.
        측정값은 싣지 않고, 어디서 무엇으로 재야 하는지를 적습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    learnItems: [
      '토큰 한 행에 목적 · 규칙 · 소비 · 상태 · 검사 적기',
      'AA 기준과 AAA 기준을 섞지 않기',
      '제품 결정과 기준 충족 구분하기',
      '실제 조합에서 확인할 것 고르기',
    ],
  },
  en: {
    eyebrow: 'Chapter 20 · 2 of 5',
    title: 'Designing tokens for color, typography, focus, motion, and target size',
    lead: (
      <>
        If a token is named primary, is its contrast sufficient? The name guarantees nothing.
        Contrast is decided in the combination with the background the color sits on. This page
        traces the real tokens and global rules of this zone{' '}
        <strong className="text-text-default">in one row from purpose to check</strong>. It carries
        no measured values; it writes where and with what to measure.
      </>
    ),
    readingTime: 'About 14 min read',
    learnItems: [
      'Writing purpose, rule, consumer, state, and check in one token row',
      'Not mixing AA criteria with AAA criteria',
      'Telling a product decision from meeting a criterion',
      'Choosing what to confirm in real combinations',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
