import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '17장 · 1 / 4',
    title: 'Web Components · Shadow DOM의 이름 · 관계 · 포커스 경계',
    lead: (
      <>
        16.4의 Portal은 노드의 자리만 옮겼고, 같은 문서 안이라 id 참조가 그대로 닿았습니다. Shadow
        DOM은 다릅니다. 요소 하나에 <strong className="text-text-default">별도의 트리</strong>가
        붙습니다. 이 페이지는 일반 체크박스와 실제 shadow root 안의 체크박스를 견주어, 이름과 설명이
        어디서 끊기고 초점이 어떻게 보이는지 관찰합니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '이름 · 설명 · 입력을 한 트리 안에서 완결하기',
      'ID 참조 속성, 요소 참조 API, ElementInternals를 같은 것으로 보지 않기',
      'document.activeElement와 shadowRoot.activeElement를 함께 읽기',
      '전역 스타일이 닿지 않는 곳에서 포커스 표시와 설정을 따로 확인하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 17 · 1 of 4',
    title: 'Names, relationships, and focus boundaries in Web Components and Shadow DOM',
    lead: (
      <>
        The portal in 16.4 only moved a node, and because it stayed in the same document, id
        references still reached it. Shadow DOM is different: one element gets{' '}
        <strong className="text-text-default">a separate tree</strong> attached to it. This page
        compares a regular checkbox with one inside a real shadow root to observe where name and
        description break and how focus appears.
      </>
    ),
    readingTime: 'About 14 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Completing name, description, and input inside one tree',
      'Not treating ID reference attributes, element reference APIs, and ElementInternals as the same thing',
      'Reading document.activeElement and shadowRoot.activeElement together',
      'Checking the focus indicator and settings separately where global styles do not reach',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
