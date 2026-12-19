import type { Locale } from '@it-tech-blog/preferences';
import { Callout } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

/** 18장이 다시 쓰는 기존 과업의 위치. 과업은 복제하지 않고 그 페이지의 실습 섹션으로 링크한다. */
const tasks = {
  T1: { id: 'screen-reader-start', hash: 'practice-sample' },
  T2: { id: 'error-summary', hash: 'summary-to-field' },
  T3: { id: 'combobox-autocomplete', hash: 'combobox-practice' },
  T4: { id: 'input-switching', hash: 'final-task' },
  T5: { id: 'optimistic-recovery', hash: 'final-task' },
  T6: { id: 'embedded-frames', hash: 'frame-practice' },
};

export type TaskId = keyof typeof tasks;

/** 과업 ID와 그 과업이 있는 페이지 섹션으로 가는 링크. */
export const TaskLink = ({ locale, task }: { locale: Locale; task: TaskId }) => (
  <>
    {task}: <PageLink locale={locale} {...tasks[task]} />
  </>
);

const content = {
  ko: {
    title: '과업 페이지에 다녀오는 방법',
    body: '과업 링크는 같은 창에서 그 페이지의 실습으로 갑니다. 돌아올 때는 브라우저의 뒤로 가기를 쓰거나, 메뉴에서 18장의 이 페이지를 다시 고릅니다. 페이지를 옮기면 실습에 넣은 값은 남지 않습니다. 기록은 메모 앱이나 종이처럼 이 사이트 밖에 적어 두세요. 이 사이트는 기록을 저장하지 않습니다.',
  },
  en: {
    title: 'Going to a task page and coming back',
    body: 'A task link goes to that page’s exercise in the same window. To come back, use the browser’s Back, or choose this chapter 18 page again from the menu. Values you put into an exercise do not stay when you move between pages. Keep your record outside this site, in a notes app or on paper. This site does not store records.',
  },
};

/** 다른 페이지의 과업으로 이동하기 전에 읽는, 돌아오는 방법과 기록 보관 안내. */
export const ReturnNote = ({ locale }: { locale: Locale }) => (
  <Callout variant="note" title={content[locale].title}>
    {content[locale].body}
  </Callout>
);
