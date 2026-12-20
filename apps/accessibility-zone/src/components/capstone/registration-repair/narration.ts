import type { NarrationScript } from '@it-tech-blog/ui';

/**
 * 23.2 해설 모드 대본. 본문을 고치면 해당 섹션 대본도 함께 고친다.
 * 패치 해설에 든 고칠 곳과 고치는 법은 말하지 않는다.
 */
export const narration: NarrationScript = {
  ko: {
    header: [
      {
        target: 'h1',
        text: '풀이를 읽고 이해했다면, 고칠 수 있는 걸까요?',
        pause: 'think',
      },
      { text: '직접 고쳐 봐야 압니다.', pause: 'short' },
      {
        text: '이 페이지를 마치면, 내 파일에서 고치고 같은 검사로 확인할 수 있어요.',
        pause: 'long',
      },
      { target: '#learn-heading', text: '오늘 내용은 셋으로 나뉩니다.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: '먼저, 시작 코드를 내 파일로 옮겨 고칩니다.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: '그다음, 참조 화면과 같은 기대값으로 견줘요.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: '마지막으로, 수정마다 대안과 비용을 설명합니다.',
        pause: 'section',
      },
    ],
    'my-fix-first': [
      {
        target: ':scope > h2',
        text: '자, 과업부터 볼게요. 이 페이지에 결함이 든 화면이 있을까요?',
        pause: 'think',
      },
      { text: '없습니다. 시작 코드는 저장소의 파일로만 있어요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 고친 화면에서 관찰되어야 하는 다섯 경로입니다.',
        pause: 'short',
      },
      { text: '경로는 서로 독립이라, 하나가 막혀도 다른 경로를 볼 수 있어요.', pause: 'short' },
      {
        target: 'ol',
        text: '절차는 복사, 진입점 한 줄 교체, 확인, 수정, 되돌리기 순서입니다.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: '명령은 작업 사본에서 직접 실행합니다. 잠깐 멈추셔도 좋아요.',
        pause: 'long',
      },
      {
        target: 'aside',
        text: '패치 해설은 직접 고친 뒤에 엽니다.',
        pause: 'short',
      },
      { text: '정리하면, 내 파일만 고치고 검사의 기대값은 바꾸지 않습니다.', pause: 'section' },
    ],
    'reference-screen': [
      {
        target: ':scope > h2',
        text: '자, 참조 화면입니다. 응답은 기다리면 올까요?',
        pause: 'think',
      },
      { text: '오지 않습니다. 직접 한 단계씩 전달해요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 소개와 다섯 단계에서 보이는 결과입니다.',
        pause: 'short',
      },
      { text: '표는 참조 화면을 열지 않아도 읽을 수 있어요.', pause: 'short' },
      {
        target: 'details',
        text: '참조 화면을 열어 한 과정을 끝까지 해 보세요. 잠깐 멈추셔도 좋아요.',
        pause: 'long',
      },
      { text: '정리하면, 참조 화면은 내 화면과 견주는 기준입니다.', pause: 'section' },
    ],
    'patch-notes': [
      {
        target: ':scope > h2',
        text: '자, 패치 해설입니다. 지금 바로 열어도 될까요?',
        pause: 'think',
      },
      { text: '직접 고친 뒤에 여는 것을 권합니다.', pause: 'short' },
      {
        target: 'details',
        text: '해설은 증상, 버린 가설, 대안과 비용, 검증할 조건 순서예요.',
        pause: 'short',
      },
      { text: '정리하면, 해설은 내 수정과 견주는 데 씁니다.', pause: 'section' },
    ],
    'steps-and-limits': [
      {
        target: ':scope > h2',
        text: '자, 마지막 주제입니다. 단계가 바뀐 것과 문서가 바뀐 것은 같을까요?',
        pause: 'think',
      },
      { text: '다릅니다. 확인하는 것도 달라요.', pause: 'short' },
      {
        target: 'table',
        text: '첫 번째 표는 단계 변경과 문서 이동에서 확인할 것입니다.',
        pause: 'short',
      },
      { text: '두 번째 표는 이 화면이 말하지 않는 것을 적었어요.', pause: 'short' },
      { text: '교육용 확인은 실제 보안 검증이 아닙니다.', pause: 'short' },
      {
        target: 'aside',
        text: '작성 안내의 권고와 HTML의 기본 동작은 나눠 적어요.',
        pause: 'short',
      },
      { text: '정리하면, 본 것과 증명하지 않은 것을 함께 적습니다.', pause: 'section' },
    ],
    summary: [
      { target: ':scope > h2', text: '자, 오늘 내용을 세 가지로 정리해 볼게요.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: '첫째, 내 파일에서 고치고 같은 검사로 확인합니다.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: '둘째, 응답은 직접 한 단계씩 전달해요.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: '셋째, 수정마다 대안과 비용, 그리고 한계를 적습니다.',
        pause: 'short',
      },
      {
        text: '처음 질문에 답하면, 직접 고쳐 봐야 압니다. 이 페이지는 여기까지예요.',
        pause: 'short',
      },
      {
        text: '다음은 증거입니다. 나아졌다는 것은 어떻게 보일 수 있을까요?',
        pause: 'section',
      },
    ],
  },
  en: {
    header: [
      { target: 'h1', text: 'You read a solution, and it makes sense.', pause: 'short' },
      { text: 'You have probably felt you could have written it.', pause: 'short' },
      { text: 'But can you actually fix it?', pause: 'think' },
      { text: 'You only know by fixing it yourself.', pause: 'short' },
      {
        text: 'After this page, you can fix in your own file and check with the same checks.',
        pause: 'long',
      },
      { target: '#learn-heading', text: 'There are three parts today.', pause: 'short' },
      {
        target: 'li:nth-child(1)',
        text: 'First, you move the starter code into your own file and fix it.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(3)',
        text: 'Then, you compare with the reference screen by the same expectations.',
        pause: 'short',
      },
      {
        target: 'li:nth-child(4)',
        text: 'Finally, you explain the alternatives and costs of each fix.',
        pause: 'section',
      },
    ],
    'my-fix-first': [
      { target: ':scope > h2', text: 'Now, the task.', pause: 'short' },
      { text: 'Is there a screen with defects on this page?', pause: 'think' },
      {
        text: 'There is not. The starter code exists only as a file in the repository.',
        pause: 'short',
      },
      {
        target: 'table',
        text: 'Notice that the first table lists five paths that must be observed on the fixed screen.',
        pause: 'short',
      },
      {
        text: 'The paths are independent, so one stuck path does not block the others.',
        pause: 'short',
      },
      {
        target: 'ol',
        text: 'The procedure is: copy, change one line of the entry, check, fix, and restore.',
        pause: 'short',
      },
      {
        target: 'pre',
        text: 'You run the commands yourself in your working copy. Feel free to pause here.',
        pause: 'long',
      },
      { target: 'aside', text: 'Open the patch notes after fixing it yourself.', pause: 'short' },
      {
        text: 'The point is: edit your own file only, and leave the expectations alone.',
        pause: 'section',
      },
    ],
    'reference-screen': [
      { target: ':scope > h2', text: 'Now, the reference screen.', pause: 'short' },
      { text: 'Do responses arrive if you wait?', pause: 'think' },
      { text: 'They do not. You deliver them one step at a time.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table gives the results shown in the introduction and the five steps.',
        pause: 'short',
      },
      { text: 'You can read that table without opening the reference screen.', pause: 'short' },
      {
        target: 'details',
        text: 'Open the reference screen and go through the process to the end. Feel free to pause here.',
        pause: 'long',
      },
      {
        text: 'The point is: the reference screen is the baseline for your own screen.',
        pause: 'section',
      },
    ],
    'patch-notes': [
      { target: ':scope > h2', text: 'Now, the patch notes.', pause: 'short' },
      { text: 'Should you open them right now?', pause: 'think' },
      { text: 'Opening them after your own fix is recommended.', pause: 'short' },
      {
        target: 'details',
        text: 'The notes go from symptom, to the hypothesis dropped, to alternatives and costs, to conditions to verify.',
        pause: 'short',
      },
      { text: 'The point is: the notes are for comparing with your own fix.', pause: 'section' },
    ],
    'steps-and-limits': [
      { target: ':scope > h2', text: 'Now, the last part.', pause: 'short' },
      { text: 'Is a step change the same as a document change?', pause: 'think' },
      { text: 'It is not, and what you check differs.', pause: 'short' },
      {
        target: 'table',
        text: 'Notice that the first table lists what to check in a step change and in document navigation.',
        pause: 'short',
      },
      { text: 'The second table lists what this screen does not say.', pause: 'short' },
      { text: 'The teaching check is not real security verification.', pause: 'short' },
      {
        target: 'aside',
        text: 'Advice from the authoring guide and the default behavior of HTML are written apart.',
        pause: 'short',
      },
      {
        text: 'The point is: write what you saw together with what it does not prove.',
        pause: 'section',
      },
    ],
    summary: [
      { target: ':scope > h2', text: 'Now, three things to take away.', pause: 'short' },
      {
        target: ':scope > ol > li:nth-child(1)',
        text: 'One. Fix in your own file and check with the same checks.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(3)',
        text: 'Two. Deliver responses yourself, one step at a time.',
        pause: 'short',
      },
      {
        target: ':scope > ol > li:nth-child(5)',
        text: 'Three. For each fix, write the alternative, the cost, and the limits.',
        pause: 'short',
      },
      {
        text: 'So, can you fix it? You only know by fixing it. That is the end of this page.',
        pause: 'short',
      },
      {
        text: 'Next comes evidence. How can you show that it got better?',
        pause: 'section',
      },
    ],
  },
};
