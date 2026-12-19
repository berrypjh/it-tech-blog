import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '19장 · 4 / 6',
    title: 'Storybook에서 컴포넌트 변형 · 조합 · 소비 화면 검사하기',
    lead: (
      <>
        스토리의 접근성 검사가 통과했습니다. 그 컴포넌트를 쓰는 화면도 괜찮을까요? 스토리는
        컴포넌트를 앱에서 떼어 낸 한 장면입니다. 이 페이지는 이 저장소의 실제 스토리를 읽으며{' '}
        <strong className="text-text-default">변형 · 조합 · 소비 화면</strong>의 세 단계에서 각각
        무엇을 더 확인해야 하는지 견줍니다. 이 페이지에는 스토리를 실행한 화면이나 결과가 없고,
        코드와 예상만 있습니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    learnItems: [
      '스토리와 play 함수가 고정하는 것 읽기',
      '변형 · 조합 · 소비 화면에서 더 확인할 것 견주기',
      '스토리 검사와 실제 화면 검사가 보는 것 구분하기',
      '수집 범위 · 제외 · 규칙 범위를 기록에 적기',
    ],
  },
  en: {
    eyebrow: 'Chapter 19 · 4 of 6',
    title: 'Checking component variants, combinations, and consumer screens in Storybook',
    lead: (
      <>
        A story’s accessibility check passed. Is the screen that uses the component fine too? A
        story is one scene of a component taken out of the app. This page reads real stories in this
        repository and compares what more to confirm at three stages:{' '}
        <strong className="text-text-default">variant, combination, and consumer screen</strong>.
        This page has no screen or result from running stories, only code and predictions.
      </>
    ),
    readingTime: 'About 13 min read',
    learnItems: [
      'Reading what a story and a play function pin down',
      'Comparing what more to confirm for variants, combinations, and consumer screens',
      'Telling what a story check sees from what a real screen check sees',
      'Writing the collected range, exclusions, and rule range in the record',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
