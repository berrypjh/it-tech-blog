import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { FormSection } from './sections/FormSection';
import { NodesSection } from './sections/NodesSection';
import { OrderSection } from './sections/OrderSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { getToc } from './toc';

const points = {
  ko: [
    '컴포넌트 이름은 문서에 남지 않습니다. 확인할 대상은 실제 button의 type, 글자, 속성, 폼 소유자입니다.',
    'type을 적지 않은 button은 폼 안에서 폼을 제출합니다. 재사용 버튼은 기본값을 button으로 두고, 고정할 값은 전개한 props 뒤에 적습니다.',
    '핸들러를 합칠 때는 사용자의 것을 먼저 부르고, 한 번 누를 때 각 함수가 한 번씩만 불리는지 확인합니다. button은 Enter와 Space를 click으로 바꿔 줍니다.',
    'React 19에서는 ref를 props로 넘깁니다. 컴포넌트가 ref와 aria-*, id를 실제 요소에 넘겨야 쓰는 쪽이 초점과 관계를 다룰 수 있습니다.',
    '제출 이벤트는 확정이 아닙니다. 값이 유효할 때만 저장하고, disabled인 제출 버튼은 입력 칸의 Enter로도 폼을 제출하지 않습니다.',
  ],
  en: [
    'A component name never reaches the document. What you check is the real button’s type, text, attributes, and form owner.',
    'A button with no type submits the form it is in. Give a reusable button the default of button, and write the values you fix after the spread props.',
    'When combining handlers, call the caller’s first and check that each function is called once per press. A button turns Enter and Space into a click.',
    'In React 19 you pass ref as a prop. The component must pass ref, aria-*, and id on to the real element so the caller can manage focus and relationships.',
    'A submit event is not a confirmation. Save only when the value is valid; a disabled submit button does not submit the form even by Enter in a field.',
  ],
};

const references: DocReference[] = [
  SOURCES.forwardRef,
  SOURCES.refs,
  SOURCES.button,
  SOURCES.implicitSubmission,
];

export const JsxDomContractPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <NodesSection locale={locale} />
      <OrderSection locale={locale} />
      <FormSection locale={locale} />
      <PracticeSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="stable-ids" />
    </DocLayout>
  );
};
