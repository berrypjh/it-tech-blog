import { getServerLocale } from '@it-tech-blog/preferences/server';

import { TargetSizeAndCancelPage } from '@/components/input-modes/target-size-and-cancel/TargetSizeAndCancelPage';

const metadata = {
  ko: {
    title: '터치 목표 크기 · 간격 · 포인터 취소를 조건에 맞게 구현하기 — A11y Lab',
    description:
      '아이콘과 실제로 눌리는 영역을 나누고, 24×24 CSS px 최소 크기와 간격 · 동등한 대상 · 인라인 · 사용자 에이전트 · 필수 예외를 따로 판정하며, 누르는 순간이 아니라 뗄 때 실행하고 되돌릴 수 있게 만드는 페이지.',
  },
  en: {
    title:
      'Implementing target size, spacing, and pointer cancellation to their conditions — A11y Lab',
    description:
      'Separating an icon from the area that actually takes a press, judging the 24 by 24 CSS pixel minimum and the spacing, equivalent, inline, user agent, and essential exceptions one by one, and running an action on release rather than on press, with a way to undo.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <TargetSizeAndCancelPage locale={await getServerLocale()} />;

export default Page;
