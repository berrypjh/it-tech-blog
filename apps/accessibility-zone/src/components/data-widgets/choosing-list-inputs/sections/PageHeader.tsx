import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '14장 · 1 / 8',
    title: '네이티브 Select · Listbox · Combobox의 선택 기준',
    lead: (
      <>
        목록에서 하나를 고르는 일은 단순해 보이지만, 값이 다섯 개일 때와 오백 개일 때, 하나를 고를
        때와 여럿을 고를 때 알맞은 컨트롤이 다릅니다. 이 장의 첫 페이지는 같은{' '}
        <strong className="text-text-default">행사장 고르기</strong>를 세 가지 요구로 바꿔 가며,
        직접 만들기 전에 네이티브 <code>select</code>로 충분한지부터 판단합니다.
      </>
    ),
    readingTime: '읽는 시간 약 10분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '값이 적고 정해져 있을 때 label과 네이티브 select로 완성하기',
      '편집 · 직접 입력 · 확정 방식 · 모바일 비용으로 세 컨트롤 견주기',
      'option 안의 조작 요소와 두 가지 autocomplete 속성 구분하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 14 · 1 of 8',
    title: 'Criteria for choosing among native select, listbox, and combobox',
    lead: (
      <>
        Choosing one item from a list looks simple, but the fitting control differs between five
        values and five hundred, and between choosing one and choosing several. This first page of
        the chapter turns the same <strong className="text-text-default">venue choice</strong> into
        three needs and, before building anything, judges whether the native <code>select</code> is
        enough.
      </>
    ),
    readingTime: 'About 10 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Finishing with a label and the native select when values are few and fixed',
      'Comparing three controls by editing, free entry, how a value is committed, and mobile cost',
      'Telling apart interactive elements inside an option and the two autocomplete attributes',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
