import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '22장 · 1 / 4',
    title: '장애 당사자와 과업을 평가하고 관찰을 개선 요구로 바꾸기',
    lead: (
      <>
        화면 낭독기 사용자 한 명이 과업을 끝냈다면 그 화면은 화면 낭독기 사용자에게 문제없다고 말할
        수 있을까요? 말할 수 없습니다. 한 사람의 전략과 환경에서 본 결과입니다. 이 페이지는 사용자
        참여 평가를{' '}
        <strong className="text-text-default">
          계획하고, 유도하지 않고 묻고, 본 것을 개선 조건으로 바꾸는
        </strong>{' '}
        방법을 다룹니다. 실제 참여자를 모집하지 않고, 참가자의 말이나 결과를 지어내지 않습니다.
      </>
    ),
    readingTime: '읽는 시간 약 16분',
    learnItems: [
      '세 가지 평가의 역할 구분하기',
      '유도문과 목표만 제시하는 과업 견주기',
      '참여 계획과 동의 항목 정하기',
      '관찰을 가설과 개선 조건으로 바꾸기',
    ],
  },
  en: {
    eyebrow: 'Chapter 22 · 1 of 4',
    title:
      'Evaluating tasks with disabled people and turning observations into improvement requirements',
    lead: (
      <>
        If one screen reader user finished the task, can you say the screen is fine for screen
        reader users? You cannot. It is a result seen with one person’s strategy and environment.
        This page covers how to{' '}
        <strong className="text-text-default">
          plan an evaluation with users, ask without leading, and turn what was seen into
          improvement conditions
        </strong>
        . It recruits no real participants and invents no participant words or results.
      </>
    ),
    readingTime: 'About 16 min read',
    learnItems: [
      'Telling the roles of three kinds of evaluation apart',
      'Comparing a leading prompt with a goal-only task',
      'Setting the participation plan and consent items',
      'Turning an observation into hypotheses and an improvement condition',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
