import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '21장 · 1 / 6',
    title: '사용자 제보를 최소 재현과 기대 · 실제 동작으로 바꾸기',
    lead: (
      <>
        “어떤 버튼인지 구별하기 어렵다”는 제보 한 줄로 고칠 곳을 알 수 있을까요? 알 수 없습니다.
        무엇을 하려 했고 어떤 환경이었는지가 빠져 있습니다. 이 페이지는 가상 사례 EVT-17의 제보를{' '}
        <strong className="text-text-default">다른 사람이 그대로 따라 할 수 있는 재현 기록</strong>
        으로 바꿉니다. 새로 조작할 화면은 없고, 조작은 20.3의 기준 예제에서 합니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    learnItems: [
      '제보에서 빠진 정보 다섯 가지 찾기',
      '기대와 실제, 관찰의 출처를 나눠 적기',
      '처음 실패한 단계 찾기',
      '너무 줄인 재현과 재현 안 됨 다루기',
    ],
  },
  en: {
    eyebrow: 'Chapter 21 · 1 of 6',
    title: 'Turning a user report into a minimal reproduction with expected and actual behavior',
    lead: (
      <>
        Can you tell what to fix from the one-line report “it is hard to tell which button is
        which”? You cannot. What the person was trying to do and in what environment are missing.
        This page turns the report of the fictional case EVT-17 into{' '}
        <strong className="text-text-default">
          a reproduction record another person can follow as written
        </strong>
        . There is no new screen to operate; operation happens in the reference example of 20.3.
      </>
    ),
    readingTime: 'About 13 min read',
    learnItems: [
      'Finding five things missing from a report',
      'Writing expected and actual apart, with the source of each observation',
      'Finding the first step that failed',
      'Handling over-minimized reproductions and “could not reproduce”',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
