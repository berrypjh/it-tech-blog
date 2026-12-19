import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ModalDialogPage } from '@/components/overlays/modal-dialog/ModalDialogPage';

const metadata = {
  ko: {
    title: '모달의 이름 · 초기 포커스 · 배경 비활성화 · 닫기 · 복귀 구현하기 — A11y Lab',
    description:
      '실제 모달을 열어 보이는 제목으로 이름을 잇고, 입력 · 긴 안내 · 삭제 확인마다 처음 초점의 자리를 다르게 정하며, 닫는 길 넷과 닫은 뒤의 복귀를 확인하는 페이지.',
  },
  en: {
    title:
      'Implementing a modal’s name, initial focus, background blocking, closing, and return — A11y Lab',
    description:
      'Opening real modals to connect the visible title as the name, choosing a different initial focus for input, long guidance, and a delete confirmation, and checking four ways to close and the return afterward.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ModalDialogPage locale={await getServerLocale()} />;

export default Page;
