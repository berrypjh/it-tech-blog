import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocH3, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const diffName = `   <button type="button" className={controlClass} onClick={() => onFilter('all')}>
     <RotateCcw className="h-4 w-4" aria-hidden="true" />
+    {c.showAll}
   </button>`;

const diffLatest = `-const applyResponse = (view, response) =>
-  response.ok ? { ...view, list: response.list, status: 'ready' } : { ...view, status: 'error' };
+const applyResponse = (view, response) => {
+  if (response.id !== view.latestId) return view;
+  return response.ok
+    ? { ...view, list: response.list, status: 'ready' }
+    : { ...view, status: 'error' };
+};`;

const diffDraft = `-const MethodStep = ({ c, onChange, error, firstId, errorId }) => {
-  const [value, setValue] = useState('');
+const MethodStep = ({ c, method, onChange, error, firstId, errorId }) => {
 ...
-            checked={value === option}
-            onChange={() => {
-              setValue(option);
-              onChange(option);
-            }}
+            checked={method === option}
+            onChange={() => onChange(option)}`;

const content = {
  ko: {
    intro:
      '아래 해설은 시작 코드의 세 곳을 참조 구현과 견준 것입니다. 정답 전체가 아니라 핵심 줄만 싣습니다. 직접 고친 뒤에 펼쳐, 자기 수정과 다른 점을 찾는 데 쓰세요.',
    open: '패치 해설 보기',
    summaryCaption: '세 수정: 증상에서 검증할 조건까지',
    summaryHead: ['증상', '관찰과 버린 가설', '대안과 비용', '검증할 조건'],
    rows: [
      [
        '회차 고르기의 버튼 하나에 이름이 없음',
        '계산된 이름이 비어 있음. “모양이 같은 버튼이 둘이라 헷갈린다”는 가설은, 버튼이 하나뿐이라 버림',
        'aria-label로 이름만 붙이는 방법. 보이는 글자가 없어 화면을 보는 사람과 음성으로 조작하는 사람에게 단서가 없고, 번역에서 빠지기 쉬움',
        '자동 검사에서 이 버튼이 이름 규칙을 통과하고, 보이는 글자가 이름에 들어 있음',
      ],
      [
        '오후를 골랐는데 목록이 오전 회차로 바뀜',
        '요청 B 다음에 요청 A의 응답을 전달하면 다시 일어남. “시간대 선택이 잘못 저장된다”는 가설은, 선택이 계속 오후라 버림',
        '앞선 요청을 취소하는 방법. 통신은 줄지만 이미 도착한 응답은 막지 못해, 요청 번호 확인을 따로 둠',
        'B 성공 뒤 A 성공을 전달해도, A 실패를 전달해도 시간대 · 목록 · 상태 글이 B의 것으로 남음',
      ],
      [
        '거절된 뒤 수정 화면에서 신청 방식이 비어 있음',
        '검토 화면에는 ‘현장’이 보였음. “서버가 값을 지운다”는 가설은, 거절 전 검토에 값이 있었고 화면만 비어 버림',
        '단계를 없애지 않고 숨겨 두는 방법. 숨긴 선택지가 탭 순서와 검증에 남지 않게 따로 관리해야 함',
        '거절 뒤 수정 화면에 ‘현장’이 선택돼 있고, 재인증과 “이전”으로 돌아와도 같음',
      ],
    ],
    nameTitle: '수정 1: 보이는 글자로 이름 주기',
    latestTitle: '수정 2: 마지막 요청의 응답만 반영하기',
    draftTitle: '수정 3: 값을 사라지지 않는 곳에 두기',
    diffLabel: '핵심 줄의 차이',
    draftNote:
      'React는 컴포넌트를 화면에서 없애면 그 컴포넌트의 상태도 없앱니다. 신청 방식 단계는 검토로 가면 화면에서 사라지므로, 값은 사라지지 않는 뼈대가 들고 이 단계는 받은 값을 보여 주기만 합니다.',
    contentTitle: '콘텐츠: 색과 아이콘에만 맡긴 안내 고치기',
    contentCaption: '안내 문장의 수정 전과 후 (가상의 예)',
    contentHead: ['수정 전', '무엇이 어려운가', '수정 후'],
    contentRows: [
      [
        '초록 점이 있는 회차만 신청할 수 있습니다',
        '색을 구별하지 못하거나 화면을 보지 않으면 어느 회차인지 알 수 없음',
        '신청 가능 시간: 매일 오전 9시부터 오후 6시까지',
      ],
      [
        '기록 워크숍 / 기록 워크숍',
        '이름이 같아 두 선택지를 구별할 수 없음',
        '기록 워크숍 · R17 · 오전 10시 / 기록 워크숍 · R18 · 오후 2시',
      ],
      [
        '중복 불가',
        '무엇이 중복인지, 어떻게 하라는 것인지 없음',
        '접수 조건: 한 사람이 한 회차만 신청할 수 있습니다',
      ],
    ],
    choices:
      '회차 선택은 fieldset과 legend, 그리고 보이는 라벨이 붙은 라디오로 만들었습니다. 목록의 key는 회차 번호이고, useId는 라디오 묶음의 name과 오류 글의 id처럼 DOM 관계에만 썼습니다. 일정표처럼 보인다는 이유로 Grid 패턴을 쓰지 않았습니다. 고르는 것은 하나뿐이고 칸 사이를 방향키로 다닐 일이 없습니다.',
  },
  en: {
    intro:
      'The notes below compare three places in the starter code with the reference implementation. They show only the key lines, not the whole answer. Open them after fixing it yourself, to find what differs from your own fix.',
    open: 'Show the patch notes',
    summaryCaption: 'Three fixes: from symptom to the conditions to verify',
    summaryHead: [
      'Symptom',
      'Observation and the hypothesis dropped',
      'Alternative and cost',
      'Conditions to verify',
    ],
    rows: [
      [
        'One button in choosing a session has no name',
        'The computed name is empty. The hypothesis “two buttons look alike and get confused” was dropped because there is only one such button',
        'Only adding a name with aria-label. With no visible text, people who see the screen and people who operate by voice get no cue, and it is easily missed in translation',
        'The button passes the name rule in the automated check, and the visible text is in the name',
      ],
      [
        'Afternoon was chosen but the list changes to the morning session',
        'It happens again when the response of request A is delivered after request B. The hypothesis “the time of day is stored wrongly” was dropped because the choice stays Afternoon',
        'Cancelling the earlier request. It reduces traffic but cannot stop a response that already arrived, so the request number check is kept separately',
        'Delivering success for A after success for B, or failure for A, leaves the time of day, list, and status text as B’s',
      ],
      [
        'After a rejection, the registration method is empty on the editing screen',
        '“On site” was shown on the review screen. The hypothesis “the server clears the value” was dropped because the value was in the review before the rejection and only the screen was empty',
        'Hiding the step instead of removing it. Hidden options then have to be kept out of the tab order and validation separately',
        '“On site” is chosen on the editing screen after the rejection, and also after re-authentication and coming back with “Back”',
      ],
    ],
    nameTitle: 'Fix 1: giving the name with visible text',
    latestTitle: 'Fix 2: applying only the response of the last request',
    draftTitle: 'Fix 3: keeping the value where it does not disappear',
    diffLabel: 'Difference in the key lines',
    draftNote:
      'When React removes a component from the screen, it also removes that component’s state. The registration method step disappears from the screen on going to review, so the frame that does not disappear holds the value and this step only shows the value it receives.',
    contentTitle: 'Content: fixing guidance left to color and icons alone',
    contentCaption: 'Guidance sentences before and after (fictional example)',
    contentHead: ['Before', 'What is hard', 'After'],
    contentRows: [
      [
        'Only sessions with a green dot can be registered',
        'Without telling colors apart, or without seeing the screen, you cannot know which session',
        'Registration hours: every day from 9 a.m. to 6 p.m.',
      ],
      [
        'Records Workshop / Records Workshop',
        'The names are the same, so the two options cannot be told apart',
        'Records Workshop · R17 · 10 a.m. / Records Workshop · R18 · 2 p.m.',
      ],
      [
        'No duplicates',
        'It does not say what a duplicate is or what to do',
        'Condition: one person can register for one session only',
      ],
    ],
    choices:
      'Choosing a session is built with a fieldset and legend, and radios with visible labels. The list key is the session number, and useId is used only for DOM relationships such as the name of the radio group and the id of the error text. The Grid pattern is not used just because it looks like a timetable. Only one thing is chosen, and there is no moving between cells with arrow keys.',
  },
};

export const PatchSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.patch.id}>
      <DocH2 {...toc.patch} />
      <p>{c.intro}</p>
      {/* 본문 그대로 듣기는 닫힌 펼침 안도 읽는다. 풀이는 직접 열어 읽을 때만 전한다. */}
      <details data-narration="skip" className="rounded-sm border border-stroke-light p-md">
        <summary className="cursor-pointer font-semiBold text-text-default">{c.open}</summary>
        <DocTable caption={c.summaryCaption} head={c.summaryHead} rows={c.rows} />
        <DocH3>{c.nameTitle}</DocH3>
        <CodeBlock label={c.diffLabel} code={diffName} />
        <DocH3>{c.latestTitle}</DocH3>
        <CodeBlock label={c.diffLabel} code={diffLatest} />
        <DocH3>{c.draftTitle}</DocH3>
        <CodeBlock label={c.diffLabel} code={diffDraft} />
        <p>{c.draftNote}</p>
        <DocH3>{c.contentTitle}</DocH3>
        <DocTable caption={c.contentCaption} head={c.contentHead} rows={c.contentRows} />
        <p>{c.choices}</p>
      </details>
    </section>
  );
};
