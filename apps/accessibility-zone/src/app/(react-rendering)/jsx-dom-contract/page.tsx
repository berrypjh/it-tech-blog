import { getServerLocale } from '@it-tech-blog/preferences/server';

import { JsxDomContractPage } from '@/components/react-rendering/jsx-dom-contract/JsxDomContractPage';

const metadata = {
  ko: {
    title: 'JSX · props · 합성 컴포넌트에서 최종 DOM 계약 확인하기 — A11y Lab',
    description:
      '회차 수정 버튼 하나를 HTML에서 재사용 컴포넌트로 옮기며, 컴포넌트 이름이 아니라 실제 button의 type · 이름 · 속성 전달 · disabled · 폼 소유자 · ref · 핸들러 결합 순서로 동작을 확인하는 페이지.',
  },
  en: {
    title: 'Checking the final DOM contract in JSX, props, and composed components — A11y Lab',
    description:
      'Moving one session edit button from HTML into a reusable component, and checking its behavior by the real button’s type, name, attribute passing, disabled, form owner, ref, and handler order rather than by the component name.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <JsxDomContractPage locale={await getServerLocale()} />;

export default Page;
