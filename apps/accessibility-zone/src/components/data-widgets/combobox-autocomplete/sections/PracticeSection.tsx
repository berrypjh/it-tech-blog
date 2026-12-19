import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { CityComboboxDemo } from '../demos/CityComboboxDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '확정한 도시가 “부산”인 상태에서 시작합니다. 검색 A는 “서”, 검색 B는 “서울”입니다. 후보는 가상 서버가 주고, 응답은 직접 버튼으로 보내므로 순서를 마음대로 바꿀 수 있습니다.',
    steps: [
      '“행사 도시” 칸의 글자를 지우고 “서”를 넣은 다음, 이어서 “울”을 넣습니다. 요청이 둘 이상 생깁니다.',
      '가상 서버에서 “서울” 요청에 성공 응답을 보내고, 입력 칸으로 돌아와 아래 화살표로 “서울” 후보를 가리킵니다.',
      '“서” 요청에 성공 응답을 늦게 보냅니다. 후보와 가리키는 ID가 그대로인지 봅니다.',
      'Escape를 누릅니다. 후보 목록과 가리키는 ID가 사라지고 확정한 도시는 “부산”입니다.',
      '아래 화살표로 다시 검색하고, 새 요청에 성공 응답을 보낸 뒤 “서울”을 가리키고 Enter를 누릅니다.',
      '“처음 상태로”를 누르고, 이번에는 실패 응답 → “다시 검색”, 맞는 도시가 없는 글자, 검색 중 Escape 뒤의 늦은 성공도 해 봅니다.',
    ],
    caption: '단계마다 기대하는 값 (교육 예시)',
    head: [
      '단계',
      '입력 칸의 글자',
      'aria-activedescendant',
      '보이는 후보',
      '확정한 도시',
      'DOM 포커스',
    ],
    rows: [
      ['시작', '부산', '없음', '없음', '부산', '아직 들어가지 않음'],
      ['B(서울) 응답 뒤 아래 화살표', '서울', '“서울” 후보의 ID', '서울', '부산', '입력 칸'],
      [
        'A(서)의 늦은 응답 뒤',
        '서울',
        '“서울” 후보의 ID',
        '서울',
        '부산',
        '입력 칸이나 누른 서버 버튼',
      ],
      ['Escape 뒤', '서울', '없음', '없음', '부산', '입력 칸'],
      ['다시 검색해 Enter로 확정한 뒤', '서울', '없음', '없음', '서울', '입력 칸'],
    ],
    after:
      '표는 기대하는 값이고, 실습 아래의 관찰 값은 페이지가 그 순간의 DOM에서 읽은 값입니다. 둘이 다르면 구현이 틀린 것입니다. 스크린 리더가 후보를 어떻게 읽는지는 이 값만으로 알 수 없으므로 실제 보조기술로 따로 확인합니다.',
  },
  en: {
    intro:
      'It starts with “Busan” as the committed city. Search A is “Se” and search B is “Seoul”. Suggestions come from a simulated server, and you send the responses with buttons, so you can change their order freely.',
    steps: [
      'Clear the “Event city” field, type “Se”, then continue typing to “Seoul”. Two or more requests are created.',
      'In the simulated server, send a success response to the “Seoul” request, return to the input, and point at the “Seoul” suggestion with Down Arrow.',
      'Send a late success response to the “Se” request. See whether the suggestions and the referenced ID stay as they were.',
      'Press Escape. The suggestion list and the referenced ID disappear, and the committed city is “Busan”.',
      'Search again with Down Arrow, send a success response to the new request, point at “Seoul”, and press Enter.',
      'Press “Reset”, and this time also try a failure response then “Search again”, text that matches no city, and a late success after Escape during a search.',
    ],
    caption: 'Expected values at each step (teaching example)',
    head: [
      'Step',
      'Text in the input',
      'aria-activedescendant',
      'Visible suggestions',
      'Committed city',
      'DOM focus',
    ],
    rows: [
      ['Start', 'Busan', 'None', 'None', 'Busan', 'Not entered yet'],
      [
        'Down Arrow after the B (Seoul) response',
        'Seoul',
        'ID of the “Seoul” suggestion',
        'Seoul',
        'Busan',
        'The input',
      ],
      [
        'After the late A (Se) response',
        'Seoul',
        'ID of the “Seoul” suggestion',
        'Seoul',
        'Busan',
        'The input or the server button pressed',
      ],
      ['After Escape', 'Seoul', 'None', 'None', 'Busan', 'The input'],
      [
        'After searching again and committing with Enter',
        'Seoul',
        'None',
        'None',
        'Seoul',
        'The input',
      ],
    ],
    after:
      'The table holds expected values, and the observed values under the exercise are what the page read from the DOM at that moment. If they differ, the implementation is wrong. How a screen reader speaks the suggestions cannot be known from these values alone, so check that separately with real assistive technology.',
  },
};

export const PracticeSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.practice.id}>
      <DocH2 {...toc.practice} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <CityComboboxDemo />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
    </section>
  );
};
