import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '18장 · 2 / 6',
    title: 'NVDA와 Windows 브라우저에서 문서 · 폼 · 복합 UI 검증하기',
    lead: (
      <>
        NVDA를 켜고 아래 화살표를 눌렀는데 콤보박스의 후보가 움직이지 않습니다. 페이지가
        잘못됐을까요, 아니면 키가 페이지까지 가지 않았을까요? 이 페이지는 Windows에서 NVDA와
        브라우저 하나로 시작해{' '}
        <strong className="text-text-default">누른 키가 어디로 갔는지부터 확인</strong>하고, 문서 ·
        폼 · 콤보박스 과업을 한 뒤 다른 브라우저와 견줍니다. 이 글의 절차는 공식 사용자 가이드에서
        확인한 것이고, 저자가 이 조합을 직접 실행한 결과가 아닙니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    learnItems: [
      'NVDA의 시작 · 말 멈추기 · 종료와 키보드 배열 · NVDA 키 확인하기',
      '탐색 모드와 포커스 모드를 구분하고 키가 전달되는 곳 알기',
      '03.5 · 11.3 · 14.3의 과업에서 이름 · 역할 · 상태와 다음 행동 기록하기',
      '키가 전달되지 않은 경우와 의미가 구별되지 않는 경우 나누기',
    ],
  },
  en: {
    eyebrow: 'Chapter 18 · 2 of 6',
    title: 'Verifying documents, forms, and composite UI with NVDA and Windows browsers',
    lead: (
      <>
        You turn on NVDA and press Down Arrow, and the combobox suggestions do not move. Is the page
        wrong, or did the key never reach the page? This page starts on Windows with NVDA and one
        browser,{' '}
        <strong className="text-text-default">checks first where the pressed key went</strong>, does
        the document, form, and combobox tasks, then compares with another browser. The steps here
        were checked in the official user guide; they are not results of the author running this
        combination.
      </>
    ),
    readingTime: 'About 15 min read',
    learnItems: [
      'Checking how to start NVDA, silence speech, and quit, plus the keyboard layout and the NVDA key',
      'Telling browse mode from focus mode and knowing where keys are delivered',
      'Recording name, role, state, and the next action in the tasks from 03.5, 11.3, and 14.3',
      'Separating a key that was not delivered from a meaning that could not be told apart',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
