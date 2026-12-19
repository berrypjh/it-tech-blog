import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '22장 · 2 / 4',
    title: '기획 · 디자인 · 개발 · 배포의 완료 기준과 담당자 정하기',
    lead: (
      <>
        검사가 모두 통과했다면 출시해도 될까요? 누가 그렇게 정했는지, 실행하지 않은 검사는
        무엇인지에 따라 다릅니다. 이 페이지는 20.5의 부품과 화면 책임 위에{' '}
        <strong className="text-text-default">제품 단위 인수표</strong>를 올려, 단계마다 누가 무엇을
        받아 무엇으로 끝났다고 하는지를 적습니다. 출시 판단의 기준은 가상의 팀이 정한 예시
        정책입니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    learnItems: [
      '단계마다 결정권자 한 명과 완료 조건 적기',
      '두 출시 시나리오 판독하기',
      '조건부 처리에 필요한 여섯 항목 확인하기',
      '기한 초과 · 담당 부재 · 엇갈린 평가 다루기',
    ],
  },
  en: {
    eyebrow: 'Chapter 22 · 2 of 4',
    title: 'Setting completion criteria and owners for planning, design, development, and release',
    lead: (
      <>
        If every check passed, may you release? It depends on who decided so and which checks were
        not run. This page puts{' '}
        <strong className="text-text-default">a product handover table</strong> on top of the part
        and screen responsibilities of 20.5, writing for each stage who receives what and calls it
        done by what. The basis for release decisions is an example policy set by a fictional team.
      </>
    ),
    readingTime: 'About 14 min read',
    learnItems: [
      'Writing one decision owner and completion conditions per stage',
      'Reading two release scenarios',
      'Checking the six items conditional handling needs',
      'Handling overdue, no owner, and diverging assessments',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
