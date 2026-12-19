import type { Locale } from '@it-tech-blog/preferences';
import { DocLayout, type DocReference } from '@it-tech-blog/ui';
import { ReferencesSection, SummarySection } from '@it-tech-blog/ui';

import { NextPage } from '@/components/shared/PageLink';

import { SOURCES } from '../shared/sources';

import { LossSection } from './sections/LossSection';
import { PageHeader } from './sections/PageHeader';
import { PracticeSection } from './sections/PracticeSection';
import { RoundTripSection } from './sections/RoundTripSection';
import { ToolSection } from './sections/ToolSection';
import { getToc } from './toc';

const points = {
  ko: [
    '작성 도구의 화면이 접근 가능한 것과, 그 도구가 접근 가능한 결과물을 만들도록 돕는 것은 다른 질문입니다. 둘을 따로 확인합니다.',
    '편집기는 글자 모양이 아니라 뜻을 받아 실제 제목 · 목록 · 대체 텍스트로 발행합니다. 제목 수준은 놓일 자리에 맞추고 두 번째 h1을 만들지 않습니다.',
    '정보를 전하는 이미지는 대체 텍스트를 적고, 장식 이미지는 빈 alt를 의도해서 둡니다. 제안은 작성자가 고칠 수 있어야 하고, 글자 수로 품질을 판정하지 않습니다.',
    '초안과 발행본을 따로 둡니다. 빠진 칸이 있으면 그 칸으로 돌아가게 하고, 취소하면 발행본이 그대로이며, 다시 발행해도 겹치지 않아야 합니다.',
    '붙여넣기 · 정제 · 저장 · 내보내기는 입력과 출력을 나란히 두고 진단합니다. 직접 넣어 보지 않은 편집기를 검증했다고 쓰지 않습니다.',
  ],
  en: [
    'Whether the authoring tool’s screen is accessible and whether the tool helps produce accessible output are different questions. Check them separately.',
    'The editor takes meaning, not appearance, and publishes real headings, lists, and text alternatives. Heading level follows where the post sits, and no second h1 is created.',
    'An image that conveys information gets a text alternative; a decorative image keeps an empty alt on purpose. Suggestions must be editable by the author, and quality is not judged by length.',
    'Keep the draft and the published copy apart. A missing field sends you back to that field, discarding leaves the published copy as is, and publishing again must not duplicate.',
    'Diagnose paste, sanitizing, saving, and export by putting input and output side by side. Do not write that you verified an editor you did not feed yourself.',
  ],
};

const references: DocReference[] = [SOURCES.atag];

export const EditorAndUserContentPage = ({ locale }: { locale: Locale }) => {
  const toc = getToc(locale);

  return (
    <DocLayout toc={Object.values(toc)}>
      <PageHeader locale={locale} />
      <ToolSection locale={locale} />
      <PracticeSection locale={locale} />
      <RoundTripSection locale={locale} />
      <LossSection locale={locale} />
      <SummarySection item={toc.summary} points={points[locale]} />
      <ReferencesSection item={toc.references} locale={locale} references={references} />
      <NextPage locale={locale} id="css-semantics" />
    </DocLayout>
  );
};
