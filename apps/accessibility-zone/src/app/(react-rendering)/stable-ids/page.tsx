import { getServerLocale } from '@it-tech-blog/preferences/server';

import { StableIdsPage } from '@/components/react-rendering/stable-ids/StableIdsPage';

const metadata = {
  ko: {
    title: '안정적인 ID로 라벨 · 설명 · 오류 관계 유지하기 — A11y Lab',
    description:
      '같은 편집기를 여러 번 그릴 때 useId로 라벨 · 설명 · 오류의 id를 만들고, 순서 교체 · 추가 · 삭제 · 오류 표시와 해제에도 중복 id와 끊어진 참조가 없도록 확인하는 페이지.',
  },
  en: {
    title: 'Keeping label, description, and error relationships with stable IDs — A11y Lab',
    description:
      'Deriving label, description, and error ids with useId when the same editor is rendered many times, and checking that reordering, adding, removing, and showing or clearing errors leave no duplicate ids or broken references.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <StableIdsPage locale={await getServerLocale()} />;

export default Page;
