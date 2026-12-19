import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ListboxSelectionPage } from '@/components/data-widgets/listbox-selection/ListboxSelectionPage';

const metadata = {
  ko: {
    title: 'Listbox의 단일 · 다중 선택과 포커스 분리하기 — A11y Lab',
    description:
      'listbox에서 초점이 있는 항목과 선택한 항목을 따로 다루고, 수정키 없이 이동하고 Space로 항목마다 켜고 끄는 다중 선택을 구현하며, 항목이 지워지거나 걸러질 때 선택을 유지하고 해제하는 기준을 정하는 페이지.',
  },
  en: {
    title: 'Separating single and multiple selection from focus in a listbox — A11y Lab',
    description:
      'Handling the focused option and the selected options separately in a listbox, implementing multiple selection that moves without modifier keys and toggles each option with Space, and deciding when selection is kept or released as options are removed or filtered.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ListboxSelectionPage locale={await getServerLocale()} />;

export default Page;
