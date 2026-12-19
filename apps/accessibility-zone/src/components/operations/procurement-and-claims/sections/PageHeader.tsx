import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '22장 · 3 / 4',
    title: '조달 · 외부 서비스 · 문서 · 접근성 명세와 주장 검토하기',
    lead: (
      <>
        공급자가 “접근성 보고서가 있습니다”라고 답했다면 그 서비스를 붙인 우리 화면도 확인된
        것일까요? 아닙니다. 보고서가 다룬 대상과 우리가 실제로 쓰는 것이 같은지부터 봐야 합니다. 이
        페이지는 가상의 외부 신청 위젯과 확인서 PDF를{' '}
        <strong className="text-text-default">구매 전부터 종료 기준까지</strong> 검토하고, 안내문과
        적합성 주장을 구분합니다. 실제 기관의 문서를 싣지 않고, 교육용 예는 인증이나 법적 적합
        선언이 아닙니다.
      </>
    ),
    readingTime: '읽는 시간 약 16분',
    learnItems: [
      '외부 서비스 검토의 다섯 단계 적기',
      '공급자 자료의 범위를 실제 연동과 대조하기',
      'VPAT · ACR · 안내문 · 적합성 주장 구분하기',
      '포괄 문구를 근거 있는 안내로 고치기',
    ],
  },
  en: {
    eyebrow: 'Chapter 22 · 3 of 4',
    title:
      'Reviewing procurement, external services, documents, and accessibility statements and claims',
    lead: (
      <>
        If the supplier answered “we have an accessibility report”, is our screen with that service
        attached checked too? No. First see whether what the report covered is the same as what we
        actually use. This page reviews a fictional external registration widget and confirmation
        PDF <strong className="text-text-default">from before purchase to exit criteria</strong>,
        and tells statements from conformance claims. It carries no real organization’s documents,
        and the teaching examples are not certification or a legal declaration of conformity.
      </>
    ),
    readingTime: 'About 16 min read',
    learnItems: [
      'Writing the five stages of reviewing an external service',
      'Checking the scope of supplier material against the real integration',
      'Telling VPAT, ACR, statement, and conformance claim apart',
      'Rewriting blanket wording as a grounded statement',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
