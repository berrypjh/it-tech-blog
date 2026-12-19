import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { ClaimsSection } from './sections/ClaimsSection';
import { PageHeader } from './sections/PageHeader';
import { ScopeSection } from './sections/ScopeSection';
import { StagesSection } from './sections/StagesSection';
import { getToc } from './toc';

const points = {
  ko: [
    '외부 서비스는 구매 전 요구, 공급자 자료, 실제 연동 인수, 계약상 개선과 통지, 대체 경로와 종료 기준의 다섯 단계로 검토합니다.',
    '공급자 자료는 대상, 버전, 날짜, 방법, 조합, 제외, 미해결을 나눠 읽고, 우리가 쓰는 것과 같은지 대조합니다.',
    '공급자의 답변만으로 통합된 제품을 합격시키지 않습니다. 실제 연동 빌드와 문서에서 핵심 과업을 직접 확인합니다.',
    'VPAT는 서식이고, 작성된 ACR은 그 문서가 밝힌 범위의 보고서입니다.',
    '접근성 안내문은 적합성 선언이 아닙니다. 포괄 문구 대신 범위, 평가일, 알려진 한계, 대안, 회신 경로를 적습니다.',
  ],
  en: [
    'Review an external service in five stages: pre-purchase requirements, supplier material, acceptance of the real integration, contractual improvement and notice, and alternative path and exit criteria.',
    'Read supplier material by target, version, date, method, combinations, exclusions, and open issues, and check whether it matches what we use.',
    'Do not pass the integrated product on the supplier’s answers alone. Check the core tasks directly on the real integrated build and documents.',
    'A VPAT is a template, and a completed ACR is a report of the scope that document states.',
    'An accessibility statement is not a declaration of conformity. In place of blanket wording, write scope, evaluation date, known limitations, alternatives, and a reply path.',
  ],
};

const references: DocReference[] = [SOURCES.vpat, SOURCES.statements, SOURCES.conformanceClaims];

export const ProcurementAndClaimsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <StagesSection locale={locale} />
      <ScopeSection locale={locale} />
      <ClaimsSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="feedback-and-change-management" />
    </DocLayout>
  );
};
