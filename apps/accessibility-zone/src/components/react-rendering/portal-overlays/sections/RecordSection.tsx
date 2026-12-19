import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '16.1부터 여기까지 같은 순서로 확인했습니다. JSX에 적은 것이 어떤 실제 노드가 되고, 그 노드의 이름과 id 관계가 맞고, 상태와 선택이 유지되고, 바뀐 뒤 초점이 갈 곳이 있는지입니다. 새 컴포넌트를 만들 때 아래 표의 한 줄을 채워 기록으로 남기세요.',
    caption: 'JSX에서 초점 복귀까지의 비교표 (교육용 모델)',
    head: ['단계', '16.1 버튼', '16.2 반복 입력', '16.3 목록', '16.4 Portal 창'],
    rows: [
      [
        'JSX',
        'ActionButton과 전개한 props',
        '자식 컴포넌트와 useId',
        '같은 key의 줄, 바뀌는 key의 편집기',
        'createPortal로 그린 dialog',
      ],
      [
        '실제 노드',
        'button. type은 button 또는 submit',
        '편집기마다 label · input · 안내',
        '같은 노드가 유지되거나 새로 생김',
        'host 안의 dialog. 목록 영역의 자손이 아님',
      ],
      [
        '이름과 id 관계',
        '보이는 글자, aria-describedby',
        'for와 aria-describedby가 제 입력을 가리킴',
        '줄마다 회차가 들어간 이름',
        'aria-labelledby가 가리키는 제목',
      ],
      [
        '상태와 선택',
        '실행 · 저장 횟수, disabled',
        '편집기마다의 초안과 오류',
        '초안, 선택 범위, 비운 초안의 보관',
        '열림, 닫힌 이유, 저장 횟수',
      ],
      [
        '변경 뒤 초점과 복구',
        '오류면 입력으로',
        '지우면 이웃 편집기로',
        '다음 → 이전 → 추가 버튼',
        '호출한 버튼, 없으면 이웃 → 추가 버튼',
      ],
    ],
    manualIntro:
      '이 페이지들이 읽어 보여 준 것은 실제 DOM과 초점까지입니다. 보조기술이 무엇을 어떻게 전하는지는 직접 확인해야 하며, 확인하기 전에는 미확인으로 적습니다. 확인 환경을 적는 법은 ',
    manualEnd: '을 따릅니다.',
    manualCaption: '실제 보조기술로 따로 확인할 것 (미확인 목록)',
    manualHead: ['확인할 것', '절차', '결과'],
    manualRows: [
      [
        '16.1 버튼의 이름과 설명',
        '화면 낭독기로 “S17 저장”에 가서 이름과 설명이 전해지는지 듣기',
        '미확인',
      ],
      ['16.1 마감된 버튼', '마감 처리 뒤 저장 버튼에 닿는지, 쓸 수 없음을 아는지 확인', '미확인'],
      [
        '16.2 라벨 · 안내 · 오류',
        '각 입력에서 제 라벨 · 안내 · 오류가 전해지고, 고친 뒤 오류가 빠지는지 듣기',
        '미확인',
      ],
      [
        '16.3 갱신 중의 읽기 위치',
        '입력에서 읽는 도중 순서가 바뀔 때 읽던 자리를 잃는지 확인',
        '미확인',
      ],
      ['16.3 삭제 뒤의 초점', '행을 지운 뒤 옮겨 간 입력이 어디인지 알 수 있는지 듣기', '미확인'],
      [
        '16.4 창의 이름과 배경',
        '창이 열릴 때 이름이 전해지고, 배경을 탐색할 수 없는지 확인',
        '미확인',
      ],
      ['16.4 닫힌 뒤의 복귀', '닫은 뒤 호출한 버튼이나 이웃 버튼에 있음을 아는지 듣기', '미확인'],
      [
        '터치 화면 낭독기',
        'VoiceOver · TalkBack의 쓸기 순서로 같은 과업을 끝낼 수 있는지 확인',
        '미확인',
      ],
    ],
    calloutTitle: '예상은 관찰이 아닙니다',
    callout:
      '“이렇게 읽을 것이다”라는 예상을 기록에 관찰처럼 적지 않습니다. 브라우저 · 보조기술 · 버전을 적고 실제로 들은 것만 결과에 옮깁니다.',
  },
  en: {
    intro:
      'From 16.1 to here you checked in the same order: what real node the JSX becomes, whether the node’s name and id relationships are right, whether state and selection are kept, and whether focus has somewhere to go after a change. When you build a new component, fill in one row of the table below and keep it as a record.',
    caption: 'A comparison from JSX to focus return (teaching model)',
    head: ['Step', '16.1 Button', '16.2 Repeated fields', '16.3 List', '16.4 Portal window'],
    rows: [
      [
        'JSX',
        'ActionButton and spread props',
        'A child component and useId',
        'Rows with the same key; an editor with a changing key',
        'A dialog rendered with createPortal',
      ],
      [
        'Real node',
        'A button; type is button or submit',
        'A label, input, and hint per editor',
        'The same node is kept, or a new one appears',
        'A dialog inside the host; not a descendant of the list area',
      ],
      [
        'Name and id relationships',
        'Visible text, aria-describedby',
        'for and aria-describedby point to their own field',
        'Names that include the session in each row',
        'The title aria-labelledby points to',
      ],
      [
        'State and selection',
        'Run and save counts, disabled',
        'A draft and error per editor',
        'Draft, selection range, the kept cleared draft',
        'Open, why it closed, save count',
      ],
      [
        'Focus and recovery after a change',
        'To the field on error',
        'To a neighboring editor on removal',
        'Next → previous → add button',
        'The opening button; otherwise neighbor → add button',
      ],
    ],
    manualIntro:
      'What these pages read and showed goes as far as the real DOM and focus. What assistive technology conveys, and how, must be checked directly, and is recorded as not checked until then. Record the environment as in ',
    manualEnd: '.',
    manualCaption: 'What to check separately with real assistive technology (not-checked list)',
    manualHead: ['What to check', 'Procedure', 'Result'],
    manualRows: [
      [
        '16.1 Button name and description',
        'Go to “Save S17” with a screen reader and listen for its name and description',
        'Not checked',
      ],
      [
        '16.1 The closed button',
        'After marking as closed, check whether the save button is reachable and known to be unavailable',
        'Not checked',
      ],
      [
        '16.2 Label, hint, and error',
        'On each field, listen for its own label, hint, and error, and that the error drops after a fix',
        'Not checked',
      ],
      [
        '16.3 Reading position during an update',
        'Check whether the reading position is lost when the order changes while reading a field',
        'Not checked',
      ],
      [
        '16.3 Focus after removal',
        'After removing a row, listen for whether you can tell which field you moved to',
        'Not checked',
      ],
      [
        '16.4 Window name and background',
        'Check that the name is conveyed when the window opens and the background cannot be explored',
        'Not checked',
      ],
      [
        '16.4 Return after closing',
        'After closing, listen for whether you know you are on the opening or a neighboring button',
        'Not checked',
      ],
      [
        'Touch screen readers',
        'Check that the same task can be finished in the swipe order of VoiceOver and TalkBack',
        'Not checked',
      ],
    ],
    calloutTitle: 'A prediction is not an observation',
    callout:
      'Do not write the prediction “it will read like this” into a record as if it were observed. Write down the browser, assistive technology, and versions, and move only what you actually heard into the result.',
  },
};

export const RecordSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.record.id}>
      <DocH2 {...toc.record} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        {c.manualIntro}
        <PageLink locale={locale} id="observation-sources" />
        {c.manualEnd}
      </p>
      <DocTable caption={c.manualCaption} head={c.manualHead} rows={c.manualRows} />
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
