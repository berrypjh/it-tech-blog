import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '22장 · 4 / 4',
    title: '도움 채널 · 제보 · 개선 이력과 표준 · 플랫폼 변경 관리하기',
    lead: (
      <>
        제보에 “수정했습니다”라고 답장을 보냈다면 그 제보는 끝난 것일까요? 끝나지 않았을 수
        있습니다. 제보한 사람이 확인했는지, 다음 변경에서 다시 생기지 않는지가 남아 있습니다. 이
        페이지는 도움이 필요한 순간부터 재발까지를{' '}
        <strong className="text-text-default">한 기록으로 잇는</strong> 방법을 다룹니다. 문의 폼이나
        발송 기능은 없고, 답변은 예시 글로만 싣습니다.
      </>
    ),
    readingTime: '읽는 시간 약 17분',
    learnItems: [
      '3.2.6이 요구하는 것과 요구하지 않는 것 구분하기',
      '변경을 재검토 신호로 기록하기',
      '제보를 접수부터 종료까지 잇기',
      '재발했을 때 기록을 다시 열기',
    ],
  },
  en: {
    eyebrow: 'Chapter 22 · 4 of 4',
    title:
      'Managing help channels, reports, improvement history, and changes in standards and platforms',
    lead: (
      <>
        If you replied “fixed” to a report, is that report over? It may not be. Whether the reporter
        confirmed it, and whether it comes back in the next change, remain. This page covers how to{' '}
        <strong className="text-text-default">tie into one record</strong> everything from the
        moment help is needed to a recurrence. There is no enquiry form or sending feature, and
        replies appear as example text only.
      </>
    ),
    readingTime: 'About 17 min read',
    learnItems: [
      'Telling what 3.2.6 requires from what it does not',
      'Recording changes as review signals',
      'Tying a report from receipt to closing',
      'Reopening the record on recurrence',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
