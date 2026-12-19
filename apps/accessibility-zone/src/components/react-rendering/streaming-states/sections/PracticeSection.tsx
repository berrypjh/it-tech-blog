import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import type { Scenario } from '../loadSessions';
import { getToc } from '../toc';

import { StreamExample } from './StreamExample';

const content = {
  ko: {
    intro:
      '아래 예제는 이 글의 서버 본문 안에 있는 실제 Suspense 경계입니다. 단계마다 무엇이 먼저 보이고 무엇이 남는지 예상한 뒤 눌러 보세요.',
    steps: [
      '메모 칸에 “관찰 중”이라고 적습니다. 글자 수 문구가 4로 바뀌는지 봅니다.',
      '“지연” 링크로 가서 Enter를 누르고, 곧바로 Tab으로 메모 칸에 가서 한 글자를 더 칩니다.',
      '결과가 들어올 때까지 지켜봅니다. 대기 문구가 “회차 3개를 불러왔습니다.”로 바뀌는 동안 메모와 초점이 남는지 확인합니다.',
      '“결과 없음”을 누릅니다. 빈 목록 대신 글과 “기본 결과 보기” 링크가 있는지 봅니다.',
      '“예상한 실패”를 누릅니다. 실패했다는 글과 “다시 시도” 링크가 보이는지 확인하고, 링크를 눌러 기본 결과로 돌아옵니다. 이때 초점이 어디에 있는지 적습니다.',
      '“지연”을 누른 직후 “기본”을 누릅니다. 나중에 누른 기본 결과가 남는지 봅니다. 다시 “지연”을 누르고 결과가 오기 전에 사이드바로 다른 글에 갔다가 돌아옵니다.',
    ],
    vary: '바꿔 볼 조건: 주소의 result를 목록에 없는 값으로 바꿔 기본 결과가 나오는지 보세요. 개발자 도구에서 네트워크를 느리게 하고 새로고침해, 화면이 보인 뒤 글자 수 문구가 바뀌기 시작할 때까지의 간격을 지켜봅니다.',
    reveal: '풀이 보기',
    caption: '단계별 풀이 (교육 예시)',
    head: ['단계', '결과 영역', '메모와 글자 수', '초점'],
    rows: [
      ['1. 메모 적기', '회차 3개를 불러왔습니다.', '“관찰 중”, 4', '메모 칸'],
      ['2. 지연 누르고 메모로', '회차를 불러오는 중입니다.', '한 글자 늘어 5', '메모 칸'],
      ['3. 결과 도착', '회차 3개를 불러왔습니다. 목록 3줄', '그대로 5', '메모 칸에 그대로'],
      [
        '4. 결과 없음',
        '조건에 맞는 회차가 없습니다. “기본 결과 보기”',
        '그대로',
        '“결과 없음” 링크',
      ],
      [
        '5. 예상한 실패, 다시 시도',
        '실패 글과 “다시 시도”, 그 뒤 목록 3줄',
        '그대로',
        '다시 시도 뒤는 관찰해서 기록 (결과 영역을 가리킴)',
      ],
      [
        '6. 지연 뒤 기본, 이탈',
        '기본 결과. 돌아온 뒤에도 오류 없음',
        '이탈하면 비워짐',
        '관찰해서 기록',
      ],
    ],
  },
  en: {
    intro:
      'The example below is a real Suspense boundary inside this page’s server body. At each step, predict what shows first and what stays, then press.',
    steps: [
      'Type “watching” in the note field. See the character count text change to 8.',
      'Go to the “Delayed” link, press Enter, then go straight to the note field with Tab and type one more character.',
      'Watch until the result comes in. Check that the note and focus stay while the waiting text changes to “Loaded 3 sessions.”',
      'Press “No results”. See text and a “Show the default result” link instead of an empty list.',
      'Press “Expected failure”. Check for the failure text and the “Try again” link, and press the link to return to the default result. Note where focus is then.',
      'Press “Default” right after “Delayed”. See that the default result, pressed later, remains. Press “Delayed” again and, before the result arrives, go to another page from the sidebar and come back.',
    ],
    vary: 'Conditions to change: change result in the address to a value not in the list and see the default result. Slow the network in DevTools and reload, and watch the gap between the screen appearing and the character count starting to change.',
    reveal: 'Show the solution',
    caption: 'Solution by step (teaching example)',
    head: ['Step', 'Results region', 'Note and count', 'Focus'],
    rows: [
      ['1. Type the note', 'Loaded 3 sessions.', '“watching”, 8', 'The note field'],
      [
        '2. Press Delayed, go to the note',
        'Loading the sessions.',
        'One more character, 9',
        'The note field',
      ],
      [
        '3. Result arrives',
        'Loaded 3 sessions. Three list rows',
        'Still 9',
        'Still the note field',
      ],
      [
        '4. No results',
        'No sessions match. “Show the default result”',
        'Unchanged',
        'The “No results” link',
      ],
      [
        '5. Expected failure, try again',
        'Failure text and “Try again”, then three list rows',
        'Unchanged',
        'After retry, observe and record (it points at the results region)',
      ],
      [
        '6. Default after Delayed, leaving',
        'The default result. No errors after coming back',
        'Cleared when you leave',
        'Observe and record',
      ],
    ],
  },
};

export const PracticeSection = ({ locale, scenario }: { locale: Locale; scenario: Scenario }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.practice.id}>
      <DocH2 {...toc.practice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <StreamExample locale={locale} scenario={scenario} />
      <details className="my-xl rounded-sm border border-stroke-light p-md text-xsm">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.reveal}</summary>
        <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      </details>
      <p>{c.vary}</p>
    </section>
  );
};
