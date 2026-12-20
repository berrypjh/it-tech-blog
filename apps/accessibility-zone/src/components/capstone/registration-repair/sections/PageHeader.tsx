import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '23장 · 2 / 4',
    title: 'React 화면과 콘텐츠의 결함을 수정하고 대안 설명하기',
    lead: (
      <>
        풀이를 읽고 고개를 끄덕이는 것과 직접 고치는 것은 다릅니다. 이 페이지에서는 BK-23의 한
        과정을{' '}
        <strong className="text-text-default">
          자기 작업 사본에서 직접 고치고, 같은 과업과 같은 검사로 참조 화면과 견줍니다.
        </strong>{' '}
        참조 화면과 패치 해설은 직접 열 때만 보입니다. 모든 데이터는 가상이고, 실제 인증 · 신청 ·
        결제는 없습니다.
      </>
    ),
    readingTime: '읽는 시간 약 14분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '시작 코드를 내 파일로 옮겨 고치기',
      '응답을 한 단계씩 전달해 같은 순서 다시 만들기',
      '참조 화면과 같은 기대값으로 견주기',
      '수정마다 대안과 비용 설명하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 23 · 2 of 4',
    title: 'Fixing defects in a React screen and its content, and explaining the alternatives',
    lead: (
      <>
        Reading a solution and nodding is not the same as fixing it yourself. On this page you{' '}
        <strong className="text-text-default">
          fix the BK-23 process in your own working copy, and compare it with the reference screen
          by the same task and the same checks.
        </strong>{' '}
        The reference screen and the patch notes appear only when you open them. All data is
        fictional, and there is no real sign-in, registration, or payment.
      </>
    ),
    readingTime: 'About 14 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Moving the starter code into your own file and fixing it',
      'Delivering responses one step at a time to recreate the same order',
      'Comparing with the reference screen by the same expectations',
      'Explaining the alternatives and costs of each fix',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
