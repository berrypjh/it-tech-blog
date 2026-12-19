import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ChoosingListInputsPage } from '@/components/data-widgets/choosing-list-inputs/ChoosingListInputsPage';

const metadata = {
  ko: {
    title: '네이티브 Select · Listbox · Combobox의 선택 기준 — A11y Lab',
    description:
      '같은 행사장 고르기를 소수의 고정값, 항상 보이는 복수 선택, 검색이 필요한 긴 목록으로 바꿔 가며 네이티브 select · listbox · combobox 가운데 맞는 것을 고르는 기준을 정리하는 페이지.',
  },
  en: {
    title: 'Criteria for choosing among native select, listbox, and combobox — A11y Lab',
    description:
      'Turning the same venue choice into a few fixed values, an always-visible multiple choice, and a long list that needs searching, to set criteria for choosing among native select, listbox, and combobox.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ChoosingListInputsPage locale={await getServerLocale()} />;

export default Page;
