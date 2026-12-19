import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '18장 · 1 / 6',
    title: '지원 조합 · 버전 · 설정 · 과업 · 판정 기준 정하기',
    lead: (
      <>
        “화면 낭독기로 확인했습니다”라는 한 줄로는 무엇을 확인했는지 알 수 없습니다. 어느 운영체제와
        브라우저와 보조기술에서, 어떤 설정으로, 어느 과업을, 무엇을 기준으로 봤는지가 빠져 있기
        때문입니다. 이 페이지는 실제 조합을 켜기 전에{' '}
        <strong className="text-text-default">무엇을 어디까지 볼지와 언제 멈출지</strong>를 표로
        정합니다. 기기가 없어도 계획과 기록 칸까지는 만들 수 있습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    learnItems: [
      '조합을 필수 지원 · 탐색적 확인 · 미확인으로 나누고 근거 적기',
      '환경표에 이름과 버전, 설정, 날짜를 빠짐없이 남기기',
      '시작 · 중단 · 원복을 먼저 확인하고 과업의 기대와 중단 조건 정하기',
      '실행하지 않은 조합을 미실행으로 남기고 증거를 만들지 않기',
    ],
  },
  en: {
    eyebrow: 'Chapter 18 · 1 of 6',
    title: 'Deciding supported combinations, versions, settings, tasks, and pass criteria',
    lead: (
      <>
        The single line “checked with a screen reader” does not tell what was checked. It leaves out
        which operating system, browser, and assistive technology, with what settings, on which
        task, and against what criteria. Before turning on a real combination, this page settles in
        tables{' '}
        <strong className="text-text-default">what to look at, how far, and when to stop</strong>.
        Even without a device you can get as far as the plan and the record template.
      </>
    ),
    readingTime: 'About 14 min read',
    learnItems: [
      'Sorting combinations into required, exploratory, and not checked, with the basis written down',
      'Leaving names, versions, settings, and dates in an environment table without gaps',
      'Checking start, stop, and restore first, then setting each task’s expectation and stop condition',
      'Leaving a combination you did not run as not run, without making up evidence',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
