import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { EnvironmentSection } from './sections/EnvironmentSection';
import { PageHeader } from './sections/PageHeader';
import { TasksSection } from './sections/TasksSection';
import { TemplateSection } from './sections/TemplateSection';
import { TiersSection } from './sections/TiersSection';
import { VerdictSection } from './sections/VerdictSection';
import { getToc } from './toc';

const points = {
  ko: [
    '조합은 필수 지원 · 탐색적 확인 · 미확인으로 나눕니다. 근거는 서비스의 약속과 사용자 과업과 위험이고, 가진 기기가 아닙니다. 후보 조합을 공식 지원이라고 부르지 않습니다.',
    '환경표에는 운영체제 · 브라우저 · 보조기술 각각의 이름과 버전, 언어, 키 배열과 입력 장치, 모드와 설정, 날짜를 적습니다. 한 번에 한 조건만 바꿉니다.',
    '과업보다 먼저 시작 · 중단과 도움 · 원복을 확인하고, 같은 브라우저의 키보드 단독 경로를 기록합니다. 보조기술 경로가 같은 키를 쓰리라고 기대하지 않습니다.',
    '기대에는 들릴 문장이 아니라 과업에 필요한 의미와 조작을 적고, 중단 조건을 미리 정합니다. 판정은 통과 · 실패 · 판정 보류 · 미실행 넷입니다.',
    '실행하지 않은 조합은 “실습 준비 완료, 해당 조합 미실행”으로 남깁니다. 결과를 추측해 채우지 않고, 동의 없이 음성이나 화면을 수집하지 않습니다.',
  ],
  en: [
    'Sort combinations into required, exploratory, and not checked. The basis is the service’s promise, user tasks, and risk, not the devices you own. Do not call a candidate combination officially supported.',
    'The environment table holds the name and version of the operating system, browser, and assistive technology each, languages, key layout and input device, mode and settings, and the date. Change one condition at a time.',
    'Before the task, check start, stop and help, and restore, and record the keyboard-only path in the same browser. Do not expect the assistive technology path to use the same keys.',
    'Write the meaning and operation the task needs as the expectation, not a sentence to be heard, and set the stop condition in advance. There are four verdicts: pass, fail, on hold, not run.',
    'Leave a combination you did not run as “Practice ready, this combination not run”. Do not fill in results by guessing, and do not collect speech or screens without consent.',
  ],
};

const references: DocReference[] = [SOURCES.involvingUsers];

export const SupportMatrixPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <TiersSection locale={locale} />
      <EnvironmentSection locale={locale} />
      <TasksSection locale={locale} />
      <VerdictSection locale={locale} />
      <TemplateSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="nvda-windows" />
    </DocLayout>
  );
};
