import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { ErrorSection } from './sections/ErrorSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { RelationsSection } from './sections/RelationsSection';
import { UseIdSection } from './sections/UseIdSection';
import { getToc } from './toc';

const points = {
  ko: [
    'for와 aria-describedby는 id로 상대를 찾습니다. id를 손으로 적은 컴포넌트를 두 번 그리면 라벨과 안내가 다른 편집기에 붙습니다.',
    'useId는 반복되는 자식 컴포넌트의 맨 위에서 부르고, 그 값을 앞머리로 입력 · 안내 · 오류의 id를 만듭니다. map과 조건문 안에서는 부르지 않습니다.',
    'key는 데이터와 인스턴스를 구별하는 React의 값이고, useId는 문서에 남는 id입니다. 같은 회차의 편집기가 둘이면 key도 서로 달라야 합니다.',
    '오류일 때만 aria-invalid와 오류 글, 오류 참조를 둡니다. 고치면 오류는 사라지고 기본 안내는 남습니다.',
    '서버와 브라우저의 트리가 같아야 useId의 값도 같습니다. id의 글자 모양은 검사하지 않고, 라벨이 가리키는 입력과 참조가 닿는 요소로 확인합니다.',
  ],
  en: [
    'for and aria-describedby find their partner by id. Render a component with a hand-written id twice, and labels and hints attach to another editor.',
    'Call useId at the top of the repeated child component and use its value as the prefix for the field, hint, and error ids. Never call it inside map or a condition.',
    'key is React’s value for telling data and instances apart; useId is the id that stays in the document. Two editors of one session need different keys.',
    'Keep aria-invalid, the error text, and the error reference only while in error. After a fix the error goes and the basic hint stays.',
    'The server and browser trees must match for useId values to match. Do not test the shape of the id string; check the field a label points to and the element each reference reaches.',
  ],
};

const references: DocReference[] = [SOURCES.useId, SOURCES.state, SOURCES.hydrateRoot];

export const StableIdsPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <RelationsSection locale={locale} />
      <UseIdSection locale={locale} />
      <ErrorSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="focus-lifetime" />
    </DocLayout>
  );
};
