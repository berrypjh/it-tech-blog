import type { Locale } from '@it-tech-blog/preferences';
import { DocPageHeader, type HeaderContent } from '@it-tech-blog/ui';

import { narration } from '../narration';

const content: Record<Locale, HeaderContent> = {
  ko: {
    eyebrow: '17장 · 2 / 4',
    title: 'iframe · 임베드 · 서드파티 위젯의 탐색과 책임 범위',
    lead: (
      <>
        지도, 결제, 동영상처럼 다른 곳에서 만든 화면을 페이지에 넣으면{' '}
        <strong className="text-text-default">문서 안에 또 하나의 문서</strong>가 생깁니다. 이
        페이지는 실제 iframe 하나를 키보드로 드나들며 누가 무엇에 이름을 붙이는지 나누고, 프레임을
        쓸 수 없을 때의 길과 고칠 수 없는 부분을 누구에게 넘길지 정리합니다.
      </>
    ),
    readingTime: '읽는 시간 약 15분',
    practices: '브라우저 실습 1개',
    learnItems: [
      '프레임의 title, 프레임 안 문서의 제목, 안쪽 조작의 이름을 따로 책임지기',
      '프레임 앞뒤로 키보드가 드나들고 대체 경로가 처음부터 있는지 확인하기',
      '저작 통제와 출처를 다른 축으로 보고 관찰마다 근거를 붙이기',
      '통합자와 공급자의 조치, 그리고 적합성 진술의 조건을 나누기',
    ],
  },
  en: {
    eyebrow: 'Chapter 17 · 2 of 4',
    title: 'Navigation and responsibility for iframes, embeds, and third-party widgets',
    lead: (
      <>
        Putting a screen made elsewhere into a page, such as a map, a payment form, or a video,
        creates <strong className="text-text-default">another document inside the document</strong>.
        This page moves in and out of one real iframe by keyboard to split who names what, and sorts
        out the path when the frame is unavailable and whom to hand the parts you cannot fix.
      </>
    ),
    readingTime: 'About 15 min read',
    practices: '1 in-browser exercise',
    learnItems: [
      'Owning the frame’s title, the framed document’s title, and the inner control names separately',
      'Checking that the keyboard moves in and out of the frame and that a fallback path exists from the start',
      'Treating authoring control and origin as different axes and attaching a basis to each observation',
      'Splitting the integrator’s and the supplier’s actions, and the conditions of a conformance statement',
    ],
  },
};

export const PageHeader = ({ locale }: { locale: Locale }) => (
  <DocPageHeader locale={locale} content={content[locale]} script={narration} />
);
