import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = `let generation = 0;

const open = () => { generation += 1; dialog.showModal(); };
const save = () => send({ id: nextId++, generation, values });

const onResponse = (request, ok) => {
  if (ok) applyToList(request);
  // 지금 열린 창이 보낸 요청일 때만 창과 초점을 바꾼다
  // change the window and focus only for a request the open window sent
  if (request.generation !== generation || !dialog.open) return;
  if (ok) dialog.close('saved');
  else showErrorInside();
};`;

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        저장을 누른 뒤 응답이 오기 전에 창을 닫고 다른 행의 수정 창을 열 수 있습니다. 그때 앞선
        저장이 끝나면서 “저장이 끝났으니 창을 닫고 초점을 돌려보낸다”는 코드가 그대로 실행되면, 지금
        쓰고 있는 창이 닫히고 초점이 엉뚱한 버튼으로 갑니다. 늦은 응답이 화면을 덮어쓰는 문제와 같은
        구조입니다(
        <PageLink locale={locale} id="stale-responses" />
        ). 창을 열 때마다 세대 번호를 올리고 요청에 그 번호를 실어 보내면, 응답이 지금 창의 것인지
        가릴 수 있습니다.
      </>
    ),
    label: '열기 세대로 늦은 완료를 가리는 코드',
    caption: '저장 응답이 도착했을 때',
    head: ['상황', '데이터', '창과 초점'],
    rows: [
      ['지금 창이 보낸 저장이 성공', '목록에 반영', '창을 닫고 연 버튼으로'],
      ['지금 창이 보낸 저장이 실패', '그대로', '창을 열어 둔 채 창 안에 오류. 값 유지, 다시 저장'],
      ['닫힌 창이 보낸 저장이 늦게 성공', '목록에 반영', '건드리지 않음'],
      ['닫힌 창이 보낸 저장이 늦게 실패', '그대로', '건드리지 않음. 이력에만 남김'],
      ['저장 중에 저장을 또 누름', '새 요청 없음', '그대로. 이미 저장 중이라고 알림'],
    ],
  },
  en: {
    intro: (locale: Locale) => (
      <>
        After pressing save and before the response comes, the user can close the window and open
        the edit window of another row. If the earlier save then finishes and code saying “the save
        is done, so close the window and send focus back” runs as is, the window in use closes and
        focus goes to the wrong button. It has the same structure as a late response overwriting the
        screen (
        <PageLink locale={locale} id="stale-responses" />
        ). Raising a generation number each time the window opens and sending it with the request
        makes it possible to tell whether a response belongs to the current window.
      </>
    ),
    label: 'Code that tells a late completion apart by opening generation',
    caption: 'When a save response arrives',
    head: ['Situation', 'Data', 'Window and focus'],
    rows: [
      [
        'A save sent by the current window succeeds',
        'Applied to the list',
        'Close and return to the opener',
      ],
      [
        'A save sent by the current window fails',
        'Unchanged',
        'Window stays open with the error inside; values kept, save again',
      ],
      ['A save sent by a closed window succeeds late', 'Applied to the list', 'Left alone'],
      [
        'A save sent by a closed window fails late',
        'Unchanged',
        'Left alone; only recorded in the history',
      ],
      ['Save pressed again while saving', 'No new request', 'Unchanged; says it is already saving'],
    ],
  },
};

export const StaleSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.stale.id}>
      <DocH2 {...toc.stale} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.label} code={code} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
    </section>
  );
};
