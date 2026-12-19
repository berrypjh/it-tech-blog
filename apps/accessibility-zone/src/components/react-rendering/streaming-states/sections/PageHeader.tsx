import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '16장 · 7 / 8',
    title: 'SSR · Hydration · Suspense · Streaming의 중간 상태 설계하기',
    lead: (
      <>
        화면은 보이는데 버튼이 아직 듣지 않는 순간이 있고, 제목은 왔는데 목록은 아직 오는 중인
        순간이 있습니다. 완성된 화면만 설계하면 이 사이의 사용자는 무엇을 기다리는지 모릅니다. 이
        페이지는{' '}
        <strong className="text-text-default">
          이 글 안의 실제 서버 경계로 대기 · 빈 결과 · 실패 · 재시도를 만들고
        </strong>
        , 그동안 읽던 자리와 입력과 초점이 남는지 확인합니다.
      </>
    ),
    readingTime: '읽는 시간 약 16분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '서버가 보낸 HTML, 조작을 받기 시작하는 시점, 늦게 오는 서버 조각 구분하기',
      '제목 · 안내 · 이동 경로 · 입력은 경계 밖에, 늦는 결과만 경계 안에 두기',
      '대기 · 빈 결과 · 예상한 실패를 다음 행동이 있는 화면으로 만들기',
      '서버와 첫 클라이언트 출력을 맞추고, 운영 모드에서 도착 순서 기록하기',
    ],
  },
  en: {
    eyebrow: 'Chapter 16 · 7 of 8',
    title: 'Designing the in-between states of SSR, hydration, Suspense, and streaming',
    lead: (
      <>
        There is a moment when the screen is visible but buttons do not respond yet, and a moment
        when the heading has arrived but the list is still on its way. If you design only the
        finished screen, users in between do not know what they are waiting for. This page{' '}
        <strong className="text-text-default">
          builds waiting, no results, failure, and retry with a real server boundary inside this
          page
        </strong>
        , and checks that reading position, input, and focus stay meanwhile.
      </>
    ),
    readingTime: 'About 16 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Telling apart the HTML the server sent, the moment input starts working, and late server pieces',
      'Keeping title, guidance, navigation, and input outside the boundary, and only the late result inside',
      'Making waiting, no results, and an expected failure into screens with a next action',
      'Matching server and first client output, and recording arrival order in production mode',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
