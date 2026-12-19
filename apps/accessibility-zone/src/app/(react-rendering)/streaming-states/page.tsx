import { getServerLocale } from '@it-tech-blog/preferences/server';

import {
  type ResultQuery,
  StreamingStatesPage,
} from '@/components/react-rendering/streaming-states/StreamingStatesPage';

const metadata = {
  ko: {
    title: 'SSR · Hydration · Suspense · Streaming의 중간 상태 설계하기 — A11y Lab',
    description:
      '서버가 보낸 HTML, 클라이언트 컴포넌트가 조작을 받기 시작하는 시점, 늦게 도착하는 서버 조각을 나누고, 실제 Suspense 경계로 대기 · 결과 없음 · 예상한 실패 · 재시도를 설계하는 페이지.',
  },
  en: {
    title: 'Designing the in-between states of SSR, hydration, Suspense, and streaming — A11y Lab',
    description:
      'Separating the HTML the server sent, the moment Client Components start taking input, and server pieces that arrive late, and designing waiting, no results, an expected failure, and retry with a real Suspense boundary.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

/** 쿼리는 기다리지 않고 그대로 넘긴다. 늦는 것은 본문의 경계 안 서버 자식 하나뿐이다. */
const Page = async ({ searchParams }: { searchParams: Promise<ResultQuery> }) => (
  <StreamingStatesPage locale={await getServerLocale()} searchParams={searchParams} />
);

export default Page;
