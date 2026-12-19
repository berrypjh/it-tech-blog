import type { NarrationScript } from '@it-tech-blog/ui';

/** 18.1 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '화면 낭독기로 확인했다는 말은 무엇을 확인했다는 뜻일까요?',
        pause: 'think',
      },
      { text: '조합과 과업과 기준을 적지 않으면 알 수 없습니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 검증 계획과 기록 칸을 만들 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 조합을 세 등급으로 나누고 근거를 적습니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 환경표와 과업의 기대를 정해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 실행하지 않은 조합을 미실행으로 남깁니다.',
        pause: 'section',
      },
    ],
    'scope-and-tiers': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 가진 기기가 필수 지원의 근거가 될까요?',
        pause: 'think',
      },
      { text: '되지 않습니다. 근거는 약속과 과업과 위험이에요.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 조합은 필수 지원, 탐색적 확인, 미확인으로 나뉩니다.',
        pause: 'short',
      },
      { target: 'aside', text: '후보 조합을 공식 지원이라고 부르지 않습니다.', pause: 'short' },
      { text: '정리하면, 등급은 서비스가 조합을 다루는 방식입니다.', pause: 'section' },
    ],
    'environment-record': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 환경표에는 무엇을 적어야 할까요?',
        pause: 'think',
      },
      { text: '다시 해 볼 수 있을 만큼 적습니다.', pause: 'short' },
      {
        target: 'table',
        text: '표에서 운영체제와 브라우저와 보조기술의 이름과 버전을 따로 적어요.',
        pause: 'short',
      },
      { text: '설정과 날짜와 중단 조건도 함께 남깁니다.', pause: 'short' },
      { text: '정리하면, 한 번에 한 조건만 바꿉니다.', pause: 'section' },
    ],
    'task-set': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. 어떤 과업을 반복할까요?',
        pause: 'think',
      },
      { text: '앞 장에서 이미 해 본 과업 여섯 개입니다.', pause: 'short' },
      {
        target: 'aside',
        text: '과업 페이지에 다녀올 때는 브라우저의 뒤로 가기를 써요.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '표에서 과업마다 시작 상태와 기대와 중단 조건을 확인합니다.',
        pause: 'short',
      },
      { text: '정리하면, 기대에는 문장이 아니라 의미와 조작을 적습니다.', pause: 'section' },
    ],
    'verdict-rules': [
      {
        target: ':scope > h2',
        text: '자, 네 번째 주제입니다. 과업보다 먼저 무엇을 확인할까요?',
        pause: 'think',
      },
      { text: '시작과 중단과 원복입니다.', pause: 'short' },
      {
        target: 'ol',
        text: '순서에서 키보드만으로 먼저 하고, 그다음 보조기술을 켜요.',
        pause: 'short',
      },
      {
        target: 'table',
        text: '표에서 판정은 통과, 실패, 판정 보류, 미실행 넷입니다.',
        pause: 'short',
      },
      { target: 'aside', text: '기기가 없으면 증거를 만들지 않습니다.', pause: 'short' },
      { text: '정리하면, 문장의 차이만으로는 실패가 아닙니다.', pause: 'section' },
    ],
    'record-template': [
      {
        target: ':scope > h2',
        text: '자, 마지막 주제입니다. 기록은 어디에 남길까요?',
        pause: 'think',
      },
      { text: '이 사이트 밖의 메모나 종이에 남깁니다.', pause: 'short' },
      {
        target: 'pre',
        text: '빈 양식을 복사해 조합 하나와 과업 하나마다 한 장을 써요.',
        pause: 'short',
      },
      { text: '잠깐 멈추고 양식의 기대와 중단 조건을 채워 보셔도 좋아요.', pause: 'long' },
      { text: '정리하면, 직접 들은 것만 조합과 함께 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 조합은 근거를 적어 세 등급으로 나눕니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 과업보다 먼저 시작과 중단과 원복을 확인해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 실행하지 않은 조합은 미실행으로 남깁니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 조합과 과업과 기준입니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 NVDA입니다. 누른 키는 어디로 전달될까요?', pause: 'section' },
    ],
  },
};
