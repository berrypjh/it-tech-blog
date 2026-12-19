import { getServerLocale } from '@it-tech-blog/preferences/server';

import { EditorAndUserContentPage } from '@/components/platform-boundaries/editor-and-user-content/EditorAndUserContentPage';

const metadata = {
  ko: {
    title: '콘텐츠 편집기와 사용자 생성 콘텐츠의 접근성 보존하기 — A11y Lab',
    description:
      '작성 도구 자체의 접근성과 접근 가능한 결과물을 돕는 기능을 나누고, 구조화 편집기에서 편집 · 미리보기 · 발행 · 다시 편집을 거쳐도 제목 · 목록 · 대체 텍스트가 남는지 확인하는 페이지.',
  },
  en: {
    title: 'Preserving accessibility in content editors and user-generated content — A11y Lab',
    description:
      'Separating the accessibility of the authoring tool itself from features that support accessible output, and checking in a structured editor that heading, list, and text alternative survive edit, preview, publish, and edit again.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <EditorAndUserContentPage locale={await getServerLocale()} />;

export default Page;
