import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ComboboxAutocompletePage } from '@/components/data-widgets/combobox-autocomplete/ComboboxAutocompletePage';

const metadata = {
  ko: {
    title: 'Combobox · Autocomplete의 입력 · 후보 · 선택 · 닫기 구현하기 — A11y Lab',
    description:
      '입력한 글자, 가리키는 후보, 확정한 값, DOM 포커스를 따로 다루는 편집 가능한 combobox를 만들고, 늦게 도착한 응답과 취소 뒤의 응답이 후보와 확정값을 바꾸지 않게 하는 페이지.',
  },
  en: {
    title:
      'Implementing input, suggestions, selection, and closing for a combobox with autocomplete — A11y Lab',
    description:
      'Building an editable combobox that handles the typed text, the active suggestion, the committed value, and DOM focus separately, and keeping late responses and responses after cancel from changing the suggestions or the committed value.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ComboboxAutocompletePage locale={await getServerLocale()} />;

export default Page;
