import { getServerLocale } from '@it-tech-blog/preferences/server';

import { VirtualizedListsPage } from '@/components/data-widgets/virtualized-lists/VirtualizedListsPage';

const metadata = {
  ko: {
    title: '가상화 · 무한 스크롤 · Feed에서 위치 · 개수 · 포커스 유지하기 — A11y Lab',
    description:
      '일부만 그리는 격자, 더 받아 오는 목록, 글을 이어 읽는 feed를 따로 다루며 전체 개수와 그린 범위와 초점을 지키고, 회차를 찾아 좌석 수를 고치고 다시 찾는 최종 과업으로 14장을 마치는 페이지.',
  },
  en: {
    title:
      'Keeping position, count, and focus in virtualization, infinite scroll, and feeds — A11y Lab',
    description:
      'Treating a grid that renders only part, a list that loads more, and a feed for reading articles in sequence as separate things while keeping the total count, the rendered range, and focus, and closing chapter 14 with a final task of finding a session, correcting its seats, and finding it again.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <VirtualizedListsPage locale={await getServerLocale()} />;

export default Page;
