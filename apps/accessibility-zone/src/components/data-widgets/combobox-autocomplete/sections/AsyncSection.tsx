import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const code = `const respond = (request, items) => {
  if (request.id !== currentId) return; // 지난 요청 · 취소한 요청 · a past or canceled request
  setCurrentId(null);
  setActiveId(null);                    // 목록이 바뀌면 가리키던 후보를 비운다 · clear on replace
  setOptions(items);
  setOpen(items.length > 0);            // 후보가 없으면 열지 않는다 · no suggestions, no popup
};

const cancel = () => {                  // Escape · 떠남 · 확정 · Escape, leaving, commit
  setCurrentId(null);                   // 늦은 응답이 다시 열지 못한다 · a late response cannot reopen
  setOpen(false);
  setActiveId(null);
};`;

const ime = `const onKeyDown = (event) => {
  // 조합 중의 화살표 · Enter · Escape는 입력기의 것이다 · keys during composition belong to the IME
  if (event.nativeEvent.isComposing || justComposed.current) return;
  …
};
// compositionend 바로 뒤에 오는 keydown까지 건너뛴다 · also skip the keydown right after compositionend
<input onCompositionEnd={() => (justComposed.current = true)}
       onKeyUp={() => (justComposed.current = false)} />`;

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        후보를 서버에서 받으면 응답이 요청한 순서대로 오지 않습니다.{' '}
        <PageLink locale={locale} id="stale-responses" />의 규칙을 그대로 씁니다. 요청마다 번호를
        주고, 현재 요청의 응답만 후보 목록을 바꿉니다. combobox에서는 여기에 두 가지가 더해집니다.
        목록이 바뀌면 가리키던 후보를 비우고, 사용자가 닫은 목록은 늦은 응답이 다시 열지 못하게
        합니다.
      </>
    ),
    codeLabel: '현재 요청의 응답만 후보를 바꾸기',
    caption: '상태마다 화면과 알림 (교육 예시)',
    head: ['상태', '후보 목록', 'role="status"의 글'],
    rows: [
      ['찾는 중', '이전 후보를 그대로 두거나 닫혀 있다', '“서” 후보를 찾는 중'],
      ['후보가 하나 이상', '열린다. 가리키는 후보는 없다', '“서” 후보 3곳'],
      ['맞는 후보 없음', '닫힌다', '“x”에 맞는 도시가 없습니다.'],
      ['실패', '닫힌다. “다시 검색” 버튼이 나온다', '후보를 가져오지 못했다는 글'],
      ['닫음 · 떠남 · 확정', '닫힌다', '비운다. 지난 검색의 글을 남기지 않는다'],
    ],
    status:
      '찾는 중 · 결과 없음 · 오류는 option으로 만들지 않고 목록 밖의 글로 둡니다. 알림은 후보의 수처럼 꼭 필요한 요약만 전합니다. 후보 이름을 모두 알림에 넣으면 글자를 칠 때마다 긴 글이 쌓입니다.',
    imeText:
      '한글은 조합을 거쳐 입력됩니다. “서울”을 치는 동안 입력 칸의 값은 “ㅅ”, “서”, “성”, “서우”, “서울”처럼 바뀌고, 조합이 시작될 때, 글자가 갱신될 때, 끝날 때 각각 이벤트가 옵니다. 이 예제는 조합 중인 글자도 값이 바뀔 때마다 검색합니다. 조합이 끝나기를 기다리면 마지막 글자가 검색에 빠지기 때문입니다. 반대로 조합 중에 누른 화살표 · Enter · Escape는 입력기가 글자를 마무리하는 데 쓰므로 맡지 않습니다. 조합을 끝내는 Enter와, 그다음에 후보를 확정하려고 누르는 Enter는 서로 다른 키 입력입니다.',
    imeLabel: '조합 중의 키를 건너뛰기',
    pitfall:
      '조합을 끝내는 키가 조합 종료 이벤트의 앞에 오는지 뒤에 오는지는 브라우저와 입력기에 따라 다릅니다. 테스트 도구가 만들어 보내는 composition 이벤트는 실제 한글 입력기의 증거가 아닙니다. 실제 기기의 한글 입력기로, 조합을 끝내는 Enter가 후보를 확정하지 않는지 직접 확인합니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        When suggestions come from a server, responses do not arrive in the order requested. The
        rule from <PageLink locale={locale} id="stale-responses" /> is used as is: number each
        request, and only the current request’s response changes the suggestion list. A combobox
        adds two things: clear the active suggestion when the list changes, and do not let a late
        response reopen a list the user closed.
      </>
    ),
    codeLabel: 'Only the current request’s response changes the suggestions',
    caption: 'Screen and notice for each state (teaching example)',
    head: ['State', 'Suggestion list', 'Text of role="status"'],
    rows: [
      ['Finding', 'Previous suggestions stay, or it is closed', 'Finding suggestions for “Se”'],
      ['One or more suggestions', 'Opens; no suggestion is pointed at', '3 suggestions for “Se”'],
      ['No match', 'Closes', 'No city matches “x”.'],
      [
        'Failure',
        'Closes; a “Search again” button appears',
        'Text saying suggestions could not be fetched',
      ],
      ['Closed, left, or committed', 'Closes', 'Emptied; no text from a past search remains'],
    ],
    status:
      'Finding, no results, and errors are not made into options but kept as text outside the list. The notice conveys only the needed summary, such as the number of suggestions. Putting every suggestion name in the notice piles up long text on each keystroke.',
    imeText:
      'Hangul is entered through composition. While typing “서울” the input’s value changes like “ㅅ”, “서”, “성”, “서우”, “서울”, and events arrive when composition starts, when the text updates, and when it ends. This example searches on every value change, including text under composition, because waiting for composition to end leaves the last syllable out of the search. Conversely, arrow keys, Enter, and Escape pressed during composition are used by the input method to finish the text, so they are not handled. The Enter that ends composition and the next Enter pressed to commit a suggestion are different key presses.',
    imeLabel: 'Skipping keys during composition',
    pitfall:
      'Whether the key that ends composition comes before or after the composition-end event differs by browser and input method. Composition events synthesized by a test tool are not evidence of a real Korean input method. Check directly, with a real Korean input method on a real device, that the Enter ending composition does not commit a suggestion.',
  },
};

export const AsyncSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.async.id}>
      <DocH2 {...toc.async} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.codeLabel} code={code} tone="good" />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.status}</p>
      <p>{c.imeText}</p>
      <CodeBlock label={c.imeLabel} code={ime} tone="good" />
      <Callout variant="pitfall">{c.pitfall}</Callout>
    </section>
  );
};
