import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { AuditSection } from './sections/AuditSection';
import { DecideSection } from './sections/DecideSection';
import { KindsSection } from './sections/KindsSection';
import { PageHeader } from './sections/PageHeader';
import { getToc } from './toc';

const points = {
  ko: [
    '“접근성 지원”이라는 문구는 근거가 아닙니다. 소스 근거, 문서 약속, 설치 버전, 소비 설정, 실측, 미확인을 나눠 적습니다.',
    '지원 여부는 제품 전체가 아니라 과업과 조합마다 판정합니다.',
    '이름, 라벨, 번역처럼 소비자가 넘기는 값은 소비자의 책임으로 남습니다.',
    '확인하지 못한 조건은 미확인으로 두고, 담당자에게 넘길 최소 재현을 적습니다.',
    '도입, 보류, 교체의 조건과 임시 대안을 미리 정해 둡니다.',
  ],
  en: [
    'The phrase “supports accessibility” is not evidence. Write source evidence, documented promises, installed version, consumer configuration, measurement, and unknowns separately.',
    'Judge support per task and combination, not for a whole product.',
    'Values the consumer passes, such as names, labels, and translations, remain the consumer’s responsibility.',
    'Leave unconfirmed conditions as unknown, and write the minimal reproduction to hand to the owner.',
    'Decide in advance the conditions to adopt, hold, or replace, and the interim alternative.',
  ],
};

const references: DocReference[] = [
  SOURCES.apgReadMe,
  SOURCES.htmlAria,
  SOURCES.aria12,
  SOURCES.wcag22,
];

export const ExternalComponentsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <KindsSection locale={locale} />
      <AuditSection locale={locale} />
      <DecideSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="ownership-and-regression" />
    </DocLayout>
  );
};
