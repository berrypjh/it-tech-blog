import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { FiveSection } from './sections/FiveSection';
import { NotRunSection } from './sections/NotRunSection';
import { PageHeader } from './sections/PageHeader';
import { PlanSection } from './sections/PlanSection';
import { ReasonsSection } from './sections/ReasonsSection';
import { getToc } from './toc';

const points = {
  ko: [
    '조합은 서비스 과업 · 입력 수단 · 지원 근거 · 예상 위험에 이유를 이을 수 있을 때 더합니다.',
    '우선순위, 버전 · 설정, 준비물, 최소 조작, 성공 조건, 보류 사유와 다음 담당자를 한 줄에 적고, 성공 조건은 실행 전에 정합니다.',
    '확대 · 음성 제어 · 스위치 · 점자는 화면 낭독기와 다른 환경입니다. 브라우저 확대, 번호 호출, 키보드 Tab, 음성 출력의 결과로 바꿔 적지 않습니다.',
    '켜기 전에 끄는 법부터 확인합니다. 확인하지 못한 조작은 확인하지 못했다고 적습니다.',
    '실행하지 못한 조합은 사유와 다음 시도를 적은 미실행입니다. 합격도 실패도 아닙니다.',
  ],
  en: [
    'Add a combination when its reason connects to a service task, an input means, a support basis, or an expected risk.',
    'Write priority, versions and settings, what to prepare, the minimum operation, the success condition, and the holding reason and next owner on one line, and set the success condition before running.',
    'Magnification, voice control, switch, and braille are environments different from a screen reader. Do not substitute results from browser zoom, calling by number, keyboard Tab, or speech output.',
    'Check the way off before turning anything on. Write an operation you could not confirm as not confirmed.',
    'A combination you could not run is not run, with a reason and a next attempt. It is neither a pass nor a failure.',
  ],
};

const references: DocReference[] = [
  SOURCES.involvingUsers,
  SOURCES.magnifier,
  SOURCES.voiceControlIos,
  SOURCES.switchAccess,
  SOURCES.switchControlIos,
  SOURCES.brailleAndroid,
  SOURCES.jawsForms,
];

export const AdditionalEnvironmentsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ReasonsSection locale={locale} />
      <PlanSection locale={locale} />
      <FiveSection locale={locale} />
      <NotRunSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="evidence-comparison" />
    </DocLayout>
  );
};
