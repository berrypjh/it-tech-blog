import { getServerLocale } from '@it-tech-blog/preferences/server';

import { ParticipantEvaluationPage } from '@/components/operations/participant-evaluation/ParticipantEvaluationPage';

const metadata = {
  ko: {
    title: '장애 당사자와 과업을 평가하고 관찰을 개선 요구로 바꾸기 — A11y Lab',
    description:
      '사용자 참여 평가를 계획하고, 유도하지 않는 과업을 쓰고, 한 관찰을 가설 · 후속 질문 · 개선 조건 · 재확인으로 바꾸는 페이지.',
  },
  en: {
    title:
      'Evaluating tasks with disabled people and turning observations into improvement requirements — A11y Lab',
    description:
      'Planning an evaluation with users, writing tasks that do not lead, and turning one observation into hypotheses, a follow-up question, an improvement condition, and a recheck.',
  },
};

export const generateMetadata = async () => metadata[await getServerLocale()];

const Page = async () => <ParticipantEvaluationPage locale={await getServerLocale()} />;

export default Page;
