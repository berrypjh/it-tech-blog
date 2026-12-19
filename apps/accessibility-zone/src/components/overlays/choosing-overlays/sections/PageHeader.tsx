import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '13장 · 1 / 5',
    title: 'Modal · Non-modal Dialog · Popover · Tooltip 선택하기',
    lead: (
      <>
        같은 버튼을 눌러 무언가를 띄워도, 짧은 설명과 삭제 확인은 전혀 다른 약속을 합니다. 하나는
        읽던 자리를 그대로 두고, 다른 하나는 답하기 전까지 나머지 화면을 멈춥니다. 이 장의 첫
        페이지는 <strong className="text-text-default">띄울지 말지</strong>를 먼저 정하고, 띄운다면
        무엇을 어떻게 띄우며 배경을 막을지를 따로 정합니다.
      </>
    ),
    readingTime: '읽는 시간 약 9분',
    learnItems: [
      '떠 있는 UI를 만들기 전에 본문이나 기본 펼침으로 충분한지 판단하기',
      '의미 · 표시 방식 · 모달 여부를 서로 다른 질문으로 나누기',
      '같은 화면의 네 요구에 맞는 것을 고르고 근거 남기기',
    ],
  },
  en: {
    eyebrow: 'Chapter 13 · 1 of 5',
    title: 'Choosing among modal and non-modal dialogs, popovers, and tooltips',
    lead: (
      <>
        Even when the same kind of button shows something, a short explanation and a delete
        confirmation make very different promises. One leaves the reading position alone; the other
        stops the rest of the screen until it is answered. This first page of the chapter decides{' '}
        <strong className="text-text-default">whether to float anything at all</strong>, and if so,
        separately decides what it is, how it appears, and whether it blocks the background.
      </>
    ),
    readingTime: 'About 9 min read',
    learnItems: [
      'Judging whether page content or a native disclosure is enough before building floating UI',
      'Separating semantics, presentation, and modality into different questions',
      'Choosing what fits four needs on one screen and recording the reasons',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
