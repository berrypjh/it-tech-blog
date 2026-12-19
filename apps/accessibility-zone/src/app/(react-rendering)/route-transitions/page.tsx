import { getServerLocale } from '@it-tech-blog/preferences/server';

import { RouteTransitionsPage } from '@/components/react-rendering/route-transitions/RouteTransitionsPage';

const metadata = {
  ko: {
    title: 'SPA 경로 전환의 제목 · 안내 · 포커스 · 뒤로 가기 설계하기 — A11y Lab',
    description:
      '문서 전체가 바뀌는 이동과 같은 문서 안의 쿼리 · 해시 변경을 구분하고, 이동마다 제목 · 안내 · 초점 · 스크롤 · 다음 Tab 목적지를 먼저 정한 뒤 실제 필터와 뒤로 가기로 확인하는 페이지.',
  },
  en: {
    title: 'Designing title, announcement, focus, and Back for SPA route transitions — A11y Lab',
    description:
      'Telling a change of the whole document from a query or hash change within the same document, deciding title, announcement, focus, scroll, and the next Tab stop for each move first, then checking with a real filter and the Back button.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <RouteTransitionsPage locale={await getServerLocale()} />;

export default Page;
