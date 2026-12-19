import { getServerLocale } from '@it-tech-blog/preferences/server';

import { DialogResponsibilitiesPage } from '@/components/overlays/dialog-responsibilities/DialogResponsibilitiesPage';

const metadata = {
  ko: {
    title: '네이티브 dialog와 사용자 정의 Dialog의 책임 비교하기 — A11y Lab',
    description:
      '같은 dialog 요소를 show()와 showModal()로 열어 open · :modal · 초점 · 배경 버튼의 동작을 견주고, role="dialog"로 직접 만들 때 떠맡는 책임을 표로 정리하는 페이지.',
  },
  en: {
    title: 'Comparing the responsibilities of the native dialog and a custom dialog — A11y Lab',
    description:
      'Opening dialog elements with show() and showModal() to compare open, :modal, focus, and whether a background button works, then listing what a custom role="dialog" has to take on.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <DialogResponsibilitiesPage locale={await getServerLocale()} />;

export default Page;
