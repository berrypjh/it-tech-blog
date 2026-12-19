import { getServerLocale } from '@it-tech-blog/preferences/server';

import { CssSemanticsPage } from '@/components/platform-boundaries/css-semantics/CssSemanticsPage';

const metadata = {
  ko: {
    title: 'CSS 생성 콘텐츠 · display: contents 등 표현 변경의 의미 영향 검증하기 — A11y Lab',
    description:
      '생성 콘텐츠로 넣은 상태와 문서 글자로 쓴 상태, display: contents와 display: none을 한 번에 하나씩 바꿔 DOM · 생성 박스 · 브라우저의 의미 노출 · 실제 보조기술을 따로 기록하고, S17 공지가 사라진 경계를 찾는 최종 과업 페이지.',
  },
  en: {
    title:
      'Verifying how CSS generated content, display: contents, and other presentation changes affect meaning — A11y Lab',
    description:
      'Changing one thing at a time between a status in generated content and in document text, and between display: contents and display: none, to record DOM, generated boxes, browser exposure, and real assistive technology apart, with a final task of finding the boundary where the S17 notice disappeared.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <CssSemanticsPage locale={await getServerLocale()} />;

export default Page;
