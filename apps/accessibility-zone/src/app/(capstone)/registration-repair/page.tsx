import { getServerLocale } from '@it-tech-blog/preferences/server';

import { RegistrationRepairPage } from '@/components/capstone/registration-repair/RegistrationRepairPage';

const metadata = {
  ko: {
    title: 'React 화면과 콘텐츠의 결함을 수정하고 대안 설명하기 — A11y Lab',
    description:
      '가상의 문화센터 신청 과정을 자기 작업 사본에서 직접 고치고, 같은 과업과 같은 검사로 참조 화면과 견준 뒤, 수정마다 대안과 비용을 설명하는 페이지.',
  },
  en: {
    title:
      'Fixing defects in a React screen and its content, and explaining the alternatives — A11y Lab',
    description:
      'Fixing a fictional culture center registration process in your own working copy, comparing it with the reference screen by the same task and the same checks, and explaining the alternatives and costs of each fix.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <RegistrationRepairPage locale={await getServerLocale()} />;

export default Page;
