import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { ScopeRecordDemo } from '../demos/ScopeRecordDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    before:
      '에서 관찰마다 출처를 붙였습니다. 여기서는 같은 기록에 환경을 더합니다. 아래 두 장면을 읽고 여섯 칸을 채운 뒤 풀이와 대조하세요. 풀이에서 눈여겨볼 곳은 “미검증” 칸이 비어 있지 않다는 점입니다.',
    vary: '직접 바꿔 볼 조건도 있습니다. 지금 이 페이지를 연 환경을 장면 하나로 삼아 같은 여섯 칸을 적어 보세요. 기기와 브라우저의 이름 · 판을 모르면 “모름”이 아니라 확인하는 방법을 적습니다.',
  },
  en: {
    before:
      ' attached a source to every observation. Here the same record gains the environment. Read the two scenes below, fill in six fields, and compare with the solution. The thing to notice in the solution is that the “not checked” field is never empty.',
    vary: 'There is a condition to change yourself. Take the environment you opened this page in as one more scene and write the same six fields. If you do not know the device and browser names and versions, write how to find out rather than “unknown”.',
  },
};

export const RecordSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.record.id}>
      <DocH2 {...toc.record} />
      <p>
        <PageLink locale={locale} id="observation-sources" />
        {c.before}
      </p>
      <ScopeRecordDemo />
      <p>{c.vary}</p>
    </section>
  );
};
