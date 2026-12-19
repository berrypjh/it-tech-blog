import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '13장 · 3 / 5',
    title: '모달의 이름 · 초기 포커스 · 배경 비활성화 · 닫기 · 복귀 구현하기',
    lead: (
      <>
        모달이 열리면 사용자는 하던 일에서 잠시 떨어져 나옵니다. 무엇에 관한 창인지 알고, 알맞은
        자리에서 시작하고, 언제든 닫고 원래 자리로 돌아올 수 있어야 그 시간이 짧아집니다. 이
        페이지는{' '}
        <strong className="text-text-default">showModal()이 맡는 일에 작성자의 결정 셋</strong>을
        더합니다. 이름, 처음 초점의 자리, 닫힌 뒤의 정리입니다.
      </>
    ),
    readingTime: '읽는 시간 약 13분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '보이는 제목으로 이름을 잇고 설명을 연결할지 판단하기',
      '입력 · 긴 안내 · 삭제 확인에서 처음 초점의 자리를 다르게 정하기',
      '닫기 버튼 · 취소 · Escape · 확인을 한 곳에서 정리하고 복귀 확인하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 13 · 3 of 5',
    title: 'Implementing a modal’s name, initial focus, background blocking, closing, and return',
    lead: (
      <>
        When a modal opens, the user is pulled away from the task for a moment. That moment stays
        short when they know what the window is about, start at a fitting place, and can close it at
        any time and come back to where they were. This page adds{' '}
        <strong className="text-text-default">
          three author decisions to what showModal() does
        </strong>
        : the name, the place of initial focus, and the cleanup after closing.
      </>
    ),
    readingTime: 'About 13 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Connecting the visible title as the name and judging whether to connect a description',
      'Choosing a different initial focus for input, long guidance, and a delete confirmation',
      'Cleaning up the close button, cancel, Escape, and confirm in one place and checking the return',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
