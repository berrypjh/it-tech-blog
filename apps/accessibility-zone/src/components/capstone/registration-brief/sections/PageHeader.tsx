import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '23장 · 1 / 4',
    title: '예약 · 신청 서비스의 접근성 범위와 결함 재현 계획 세우기',
    lead: (
      <>
        처음 보는 서비스에 제보 두 건이 들어왔습니다. 무엇이 문제인지는 아직 아무도 모릅니다. 이
        페이지에서는 고치지 않습니다. 원인을 정하기 전에{' '}
        <strong className="text-text-default">
          무엇을 성공으로 볼지, 무엇이 보이면 내 생각을 버릴지
        </strong>
        를 먼저 적습니다. 모든 서비스 · 사람 · 기록은 가상이고, 실제 인증 · 신청 · 결제는 없습니다.
      </>
    ),
    readingTime: '읽는 시간 약 12분',
    learnItems: [
      '제보를 읽고 성공 조건 먼저 적기',
      '상황 기록에서 관찰 사실만 고르기',
      '과정의 범위와 확인할 환경 정하기',
      '가설 두 개와 반증할 관찰 적기',
    ],
  },
  en: {
    eyebrow: 'Chapter 23 · 1 of 4',
    title:
      'Setting the accessibility scope and a defect reproduction plan for a booking and registration service',
    lead: (
      <>
        Two reports have come in for a service you have never seen. Nobody knows yet what is wrong.
        This page fixes nothing. Before deciding on a cause, you first write down{' '}
        <strong className="text-text-default">
          what counts as success, and what you would have to see to drop your idea
        </strong>
        . Every service, person, and record is fictional, and there is no real sign-in,
        registration, or payment.
      </>
    ),
    readingTime: 'About 12 min read',
    learnItems: [
      'Writing success conditions first from a report',
      'Picking only observed facts from situation records',
      'Setting the scope of the process and the environments to check',
      'Writing two hypotheses and the observations that refute them',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
