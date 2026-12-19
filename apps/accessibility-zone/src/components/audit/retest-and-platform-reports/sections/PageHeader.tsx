import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '21장 · 6 / 6',
    title: '수정 · 재검증 · 잔여 위험을 보고하고 플랫폼 결함 제보하기',
    lead: (
      <>
        “버튼에 이름을 넣었습니다. 수정 완료.”라는 한 줄로 감사가 끝날까요? 끝나지 않습니다. 같은
        조건에서 다시 확인했는지, 무엇을 아직 확인하지 못했는지가 빠져 있습니다. 이 페이지는 수정
        전후를 <strong className="text-text-default">같은 조건으로 견주고</strong>, 남은 위험과 함께
        보고서로 묶습니다. 실행한 결과는 싣지 않고, 실제 제보도 보내지 않습니다.
      </>
    ),
    readingTime: '읽는 시간 약 18분',
    learnItems: [
      '수정 전후를 같은 조건으로 견주기',
      '기대 · 미실행 · 실제 관찰을 나눠 적기',
      '플랫폼 결함 제보 초안 쓰기',
      '재검증할 수 있는 감사 보고서 쓰기',
    ],
  },
  en: {
    eyebrow: 'Chapter 21 · 6 of 6',
    title: 'Reporting fixes, retests, and residual risk, and reporting platform defects',
    lead: (
      <>
        Does the audit end with the one line “Added a name to the button. Fixed.”? It does not.
        Whether it was checked again under the same conditions, and what has not been confirmed yet,
        are missing. This page compares before and after a fix{' '}
        <strong className="text-text-default">under the same conditions</strong> and binds it into a
        report with the remaining risk. It carries no executed results and sends no real report.
      </>
    ),
    readingTime: 'About 18 min read',
    learnItems: [
      'Comparing before and after a fix under the same conditions',
      'Writing expectation, not run, and actual observation apart',
      'Drafting a platform defect report',
      'Writing an audit report that can be retested',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
