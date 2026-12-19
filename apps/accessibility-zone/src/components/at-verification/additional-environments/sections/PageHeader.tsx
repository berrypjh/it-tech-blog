import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '18장 · 5 / 6',
    title: 'JAWS · 확대 · 음성 제어 · 스위치 · 점자 환경의 추가 검증 계획하기',
    lead: (
      <>
        화면 낭독기 두세 개로 확인했다고 해서 화면을 크게 키워 보는 사람, 말로 버튼을 부르는 사람,
        스위치 하나로 항목을 고르는 사람의 과업까지 확인한 것은 아닙니다. 이 페이지는 추가 조합을{' '}
        <strong className="text-text-default">왜 넣는지부터 적고</strong>, 준비물과 최소 조작, 성공
        조건, 보류 사유를 한 표로 계획합니다. 이 글은 다섯 환경 가운데 어느 것도 직접 실행하지
        않았고, 공식 도움말에서 확인한 범위만 적습니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    learnItems: [
      '추가 조합의 이유를 과업 · 입력 수단 · 지원 근거 · 위험에 잇기',
      '우선순위부터 다음 담당자까지 한 표로 계획하기',
      '다섯 환경의 진입 · 도움 · 종료와 한 가지 시도 정하기',
      '실행하지 못한 조합을 미실행으로 정직하게 남기기',
    ],
  },
  en: {
    eyebrow: 'Chapter 18 · 5 of 6',
    title:
      'Planning additional verification for JAWS, magnification, voice control, switch, and braille environments',
    lead: (
      <>
        Checking with two or three screen readers does not check the task for someone who enlarges
        the screen, calls a button by voice, or selects items with a single switch. This page{' '}
        <strong className="text-text-default">starts by writing why a combination is added</strong>,
        then plans what to prepare, the minimum operation, the success condition, and the reason for
        holding in one table. The author ran none of the five environments; only what was checked in
        official help is written here.
      </>
    ),
    readingTime: 'About 15 min read',
    learnItems: [
      'Tying the reason for an added combination to tasks, input means, support basis, and risk',
      'Planning from priority to the next owner in one table',
      'Deciding entry, help, exit, and one attempt for five environments',
      'Leaving a combination you could not run honestly as not run',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
