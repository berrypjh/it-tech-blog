import { getServerLocale } from '@it-tech-blog/preferences/server';

import { PortalOverlaysPage } from '@/components/react-rendering/portal-overlays/PortalOverlaysPage';

const metadata = {
  ko: {
    title: 'Portal과 오버레이에서 DOM 순서 · 관계 · 복귀 유지하기 — A11y Lab',
    description:
      'createPortal로 그린 대화상자에서 React 부모와 DOM 조상이 다르다는 점을 확인하고, 안정적인 host · showModal · 닫는 경로 · 호출 버튼 복귀와 삭제 시 대안을 실제로 검증하는 페이지.',
  },
  en: {
    title: 'Keeping DOM order, relationships, and focus return in portals and overlays — A11y Lab',
    description:
      'Checking that the React parent and the DOM ancestor differ for a dialog rendered with createPortal, and verifying a stable host, showModal, closing paths, return to the opening button, and the fallback when it was deleted.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <PortalOverlaysPage locale={await getServerLocale()} />;

export default Page;
