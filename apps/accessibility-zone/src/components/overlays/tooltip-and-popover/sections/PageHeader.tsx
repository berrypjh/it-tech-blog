import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '13장 · 4 / 5',
    title: 'Tooltip · Popover의 트리거 · 유지 · 종료와 터치 대안 구현하기',
    lead: (
      <>
        포인터를 올리면 나타나는 도움말은 포인터가 없는 사용자에게는 없는 것과 같습니다. 그 안에
        링크가 있다면 키보드로는 닿을 수도 없습니다. 이 페이지는{' '}
        <strong className="text-text-default">조작할 것이 없는 짧은 설명</strong>과{' '}
        <strong className="text-text-default">조작할 것이 있는 도움말</strong>을 나눠, 앞의 것은
        tooltip으로 뒤의 것은 버튼으로 여는 popover로 만듭니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    practices: '브라우저 실습 2개',
    learnItems: [
      'Tooltip을 트리거의 설명으로 잇고 호버와 포커스에서 열기',
      '내용 위에서 유지하고 Escape로 닫은 뒤 곧바로 다시 열리지 않게 하기',
      '링크가 필요한 도움말을 버튼과 popover로 만들고 미지원 환경의 대안 두기',
    ],
  },
  en: {
    eyebrow: 'Chapter 13 · 4 of 5',
    title:
      'Implementing triggers, persistence, dismissal, and touch alternatives for tooltips and popovers',
    lead: (
      <>
        Help that appears when the pointer is over something does not exist for users without a
        pointer. If it has a link inside, the keyboard cannot even reach it. This page separates{' '}
        <strong className="text-text-default">a short description with nothing to operate</strong>{' '}
        from <strong className="text-text-default">help with something to operate</strong>, building
        the former as a tooltip and the latter as a popover opened by a button.
      </>
    ),
    readingTime: 'About 13 min read',
    practices: '2 in-browser exercises',
    learnItems: [
      'Connecting a tooltip as the trigger’s description and opening it on hover and focus',
      'Keeping it over its content, and not reopening right after closing with Escape',
      'Building help that needs a link with a button and a popover, with an alternative where unsupported',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
