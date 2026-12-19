import type { NarrationScript } from '@it-tech-blog/ui';

/** 22.3 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다. */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '공급자에게 보고서가 있다면, 우리 화면도 확인된 것일까요?',
        pause: 'think',
      },
      { text: '아닙니다.', pause: 'short' },
      { text: '이 페이지를 마치면, 공급자 자료의 범위와 주장을 검토할 수 있어요.', pause: 'long' },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 외부 서비스 검토의 다섯 단계를 적습니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(2)',
        text: '그다음, 공급자 자료의 범위를 실제 연동과 대조해요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '마지막으로, 서식과 보고서, 안내문, 주장을 구분합니다.',
        pause: 'section',
      },
    ],
    'procurement-stages': [
      {
        target: ':scope > h2',
        text: '자, 첫 번째 주제입니다. 데모가 잘 됐다면 연동 뒤 확인은 생략해도 될까요?',
        pause: 'think',
      },
      { text: '생략할 수 없습니다.', pause: 'short' },
      {
        target: 'table',
        text: '표는 구매 전 요구부터 종료 기준까지 다섯 단계예요.',
        pause: 'short',
      },
      { text: '앞 단계는 뒤 단계를 대신하지 못합니다.', pause: 'short' },
      { text: '정리하면, 대체 경로와 종료 기준은 구매할 때 함께 정해요.', pause: 'section' },
    ],
    'supplier-evidence-scope': [
      {
        target: ':scope > h2',
        text: '자, 두 번째 주제입니다. 두 열에서 같은 것은 몇 가지일까요?',
        pause: 'think',
      },
      { text: '하나도 없습니다.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 보고서가 다룬 것과 우리가 쓰는 것을 견줘요.',
        pause: 'short',
      },
      { text: '보고서는 그 문서가 밝힌 대상에 대해서만 말합니다.', pause: 'short' },
      { text: '두 번째 표는 임베드와 확인서에서 직접 확인할 조건이에요.', pause: 'short' },
      { target: 'aside', text: '공급자의 답변은 근거의 하나로 따로 보관합니다.', pause: 'section' },
    ],
    'statements-and-claims': [
      {
        target: ':scope > h2',
        text: '자, 세 번째 주제입니다. VPAT가 있다면 기준을 충족한다는 뜻일까요?',
        pause: 'think',
      },
      { text: '아닙니다. VPAT는 서식의 이름입니다.', pause: 'short' },
      { target: 'table', text: '첫 번째 표는 여섯 문서의 목적을 견줘요.', pause: 'short' },
      { target: 'pre', text: '첫 번째 코드는 확인할 수 없는 포괄 문구입니다.', pause: 'short' },
      { text: '고친 안내는 범위와 한계, 대안, 회신 경로를 적어요.', pause: 'short' },
      { text: '정리하면, 안내문은 적합성 주장이 아닙니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(2)',
        text: '첫째, 공급자 자료는 범위를 나눠 읽고 대조합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 공급자의 답변만으로 합격시키지 않아요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 포괄 문구 대신 범위와 한계를 적습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 대상이 같은지부터 봅니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      { text: '다음은 출시 뒤입니다. 답장을 보내면 제보는 끝난 것일까요?', pause: 'section' },
    ],
  },
};
