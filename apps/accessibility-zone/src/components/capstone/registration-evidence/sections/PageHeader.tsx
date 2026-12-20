import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '23장 · 3 / 4',
    title: '자동 · 키보드 · 보조기술 검증으로 개선 결과와 한계 증명하기',
    lead: (
      <>
        고친 화면이 나아졌다는 것은 어떻게 보일 수 있을까요? 이 페이지에서는 BK-23의 수정 결과를{' '}
        <strong className="text-text-default">
          규칙 검사, 행동 검사, 키보드, 실제 보조기술 기록으로 나눠 남기고, 확인하지 못한 것을 함께
          적습니다.
        </strong>{' '}
        기록 양식은 모두 비어 있고, 채우는 것은 직접 실행한 결과뿐입니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    learnItems: [
      '확인한 대상과 조건을 증거 기록으로 묶기',
      '규칙 검사와 행동 검사가 잡는 것 구별하기',
      '키보드와 실제 보조기술 결과를 조합마다 따로 남기기',
      '판정과 한계를 보고서로 잇기',
    ],
  },
  en: {
    eyebrow: 'Chapter 23 · 3 of 4',
    title:
      'Proving the improvement and its limits with automated, keyboard, and assistive technology checks',
    lead: (
      <>
        How can you show that the fixed screen got better? On this page you{' '}
        <strong className="text-text-default">
          record the result of the BK-23 fix as rule checks, behavior checks, keyboard, and real
          assistive technology records, and write down what you could not check alongside.
        </strong>{' '}
        Every record form is blank, and only results you ran yourself go in.
      </>
    ),
    readingTime: 'About 13 min read',
    learnItems: [
      'Tying the target checked and its conditions into an evidence record',
      'Telling apart what a rule check and a behavior check catch',
      'Keeping keyboard and real assistive technology results separately per combination',
      'Carrying verdicts and limits into a report',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
