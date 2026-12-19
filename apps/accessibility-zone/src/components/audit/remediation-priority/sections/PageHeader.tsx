import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '21장 · 5 / 6',
    title: '과업 차단 · 사용자 영향 · 빈도 · 확산 범위로 개선 순서 정하기',
    lead: (
      <>
        미충족이 세 건이면 수준이 높은 것부터, 아니면 많이 보이는 것부터 고치면 될까요? 둘 다
        충분하지 않습니다. 드물어도 과업을 완전히 막는 문제가 있고, 흔해도 돌아갈 길이 있는 문제가
        있습니다. 이 페이지는 가상의 발견 세 건을{' '}
        <strong className="text-text-default">같은 열로 견줘</strong> 조치 순서와 그 근거를
        적습니다. 숫자를 더해 순위를 내지 않습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    learnItems: [
      '과업 · 영향 · 빈도 · 범위를 같은 열로 적기',
      '빈도 미상과 0을 구분하기',
      '심각도와 조치 순서를 다른 열로 두기',
      '대안이 사라질 때 순서 다시 정하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 21 · 5 of 6',
    title: 'Ordering fixes by task blocking, user impact, frequency, and spread',
    lead: (
      <>
        With three items not met, do you fix the highest level first, or the most visible? Neither
        is enough. Some problems are rare but block a task completely, and some are common but have
        a way around. This page compares three fictional findings{' '}
        <strong className="text-text-default">in the same columns</strong> and writes an order of
        action with its grounds. It does not add numbers into a rank.
      </>
    ),
    readingTime: 'About 14 min read',
    learnItems: [
      'Writing task, impact, frequency, and spread in the same columns',
      'Telling unknown frequency from zero',
      'Keeping severity and order of action in different columns',
      'Setting the order again when an alternative disappears',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
