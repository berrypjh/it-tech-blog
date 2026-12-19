import { getServerLocale } from '@it-tech-blog/preferences/server';

import { FocusReturnPathsPage } from '@/components/overlays/focus-return-paths/FocusReturnPathsPage';

const metadata = {
  ko: {
    title: '중첩 UI · 열기 요소 삭제 · 비동기 종료에서 복귀 경로 결정하기 — A11y Lab',
    description:
      '수정 창 안의 삭제 확인을 한 층씩 닫고, 연 버튼이 사라졌을 때 돌아갈 자리를 정하며, 이전 창의 늦은 완료가 지금 창과 초점을 건드리지 않게 하는 최종 과업으로 13장을 마치는 페이지.',
  },
  en: {
    title:
      'Deciding the return path for nested UI, a removed opener, and asynchronous closing — A11y Lab',
    description:
      'Chapter 13, last page: closing a delete confirmation inside an edit window one layer at a time, deciding where to return when the opener is gone, and keeping a late completion from an earlier window away from the current window and focus.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <FocusReturnPathsPage locale={await getServerLocale()} />;

export default Page;
