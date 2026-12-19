import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '16장 · 4 / 8',
    title: 'Portal과 오버레이에서 DOM 순서 · 관계 · 복귀 유지하기',
    lead: (
      <>
        회차 수정 창이 목록의 스크롤 영역에 잘려서, 창을 문서의 다른 자리에 그리기로 합니다. React의
        Portal이 그 일을 합니다. 그런데 자리를 옮기면 Tab 순서, id 참조, 스타일 상속은 새 자리를
        따르고 이벤트는 원래 부모를 따릅니다. 이 페이지는{' '}
        <strong className="text-text-default">
          무엇이 React 트리를 따르고 무엇이 DOM을 따르는지
        </strong>
        를 나누고, 닫힌 뒤 초점이 돌아올 곳까지 확인합니다.
      </>
    ),
    readingTime: '읽는 시간 약 16분',
    practices: '브라우저 실습 1개',
    learnItems: [
      'React 부모와 DOM 조상이 다를 때 달라지는 것과 그대로인 것 나누기',
      '화면에 붙은 뒤 준비되는 안정적인 host에 Portal 그리기',
      '이름 있는 dialog를 showModal로 열고, 닫는 길을 한 곳으로 모으기',
      '호출한 버튼으로 복귀하고, 그 버튼이 사라졌으면 이웃으로 옮기기',
    ],
  },
  en: {
    eyebrow: 'Chapter 16 · 4 of 8',
    title: 'Keeping DOM order, relationships, and focus return in portals and overlays',
    lead: (
      <>
        The session edit window is clipped by the list’s scroll area, so you decide to render it
        elsewhere in the document. React’s portal does that. But once moved, Tab order, id
        references, and style inheritance follow the new place while events follow the original
        parent. This page separates{' '}
        <strong className="text-text-default">
          what follows the React tree from what follows the DOM
        </strong>
        , and checks all the way to where focus returns after closing.
      </>
    ),
    readingTime: 'About 16 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Separating what changes from what stays when the React parent and DOM ancestor differ',
      'Rendering a portal into a stable host that is ready after the screen is attached',
      'Opening a named dialog with showModal and gathering every way of closing into one place',
      'Returning to the opening button, or moving to a neighbor when that button is gone',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
