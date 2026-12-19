import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '참여 계획은 평가 자체가 참여자에게 장벽이 되지 않게 하는 문서입니다. 아래 표는 가상의 행사 서비스 팀이 쓴 예시 계획입니다. 실제 모집 공고가 아니고, 금액과 기간은 정하지 않았습니다.',
    planCaption: '참여 계획 (가상의 예시 정책)',
    planHead: ['항목', '정할 것'],
    plan: [
      [
        '참여자의 다양성',
        '과업 경험(처음 · 익숙함), 입력 방식, 자기 기기와 보조기술, 안내받는 방식, 쓰는 언어, 접속 조건을 고르게. 장애 유형의 이름으로 사람을 고르지 않음',
      ],
      [
        '모집과 설명',
        '모집 글과 신청 방법이 접근 가능해야 함. 신청 방법을 둘 이상 둠. 진단서나 실명을 요구하지 않음',
      ],
      [
        '참여 방식 선택',
        '원격과 대면, 자기 기기와 준비된 기기 가운데 참여자가 고름. 자기 보조기술과 설정을 그대로 씀',
      ],
      ['일정과 휴식', '시간을 넉넉히 잡고 쉬는 시간을 둠. 참여자가 언제든 쉬자고 할 수 있음'],
      [
        '지원',
        '지원인 동석, 수어 통역, 자막 같은 지원을 미리 묻고 준비함. 질문은 통역사나 지원인이 아니라 참여자에게 직접 함',
      ],
      [
        '사례비와 비용',
        '사례비의 형태와 지급 방법, 이동 · 통신 같은 비용의 보전을 모집 때 밝힘. 과업을 끝내지 못했거나 중단해도 지급함',
      ],
      ['예비 점검', '본 세션 전에 접속, 화면 공유, 소리 전달을 참여자의 환경에서 점검함'],
      [
        '중단 시 처리',
        '참여자가 그만두겠다고 하면 이유를 묻지 않고 멈춤. 그때까지의 자료를 어떻게 할지 참여자가 정함',
      ],
    ],
    predict: '먼저 예상해 보세요. 참여자가 녹음에 동의하지 않으면 그 사람은 평가에서 빼야 할까요?',
    consentCaption: '동의 전에 알리는 것과 거절 시 대안 (가상의 예시 정책)',
    consentHead: ['알리는 것', '내용', '거절하거나 바꿀 때'],
    consent: [
      [
        '자발성',
        '참여는 선택이고, 거절하거나 중간에 그만둬도 불이익이 없음',
        '서비스 이용과 사례비에 영향 없음',
      ],
      [
        '목적과 보는 사람',
        '무엇을 알아보려는지, 세션을 누가 지켜보고 기록을 누가 보는지',
        '참관인 없이 진행할 수 있음',
      ],
      [
        '이용 범위',
        '기록을 어디에 쓰는지. 내부 개선 보고에만 쓰는지',
        '범위를 좁혀 동의할 수 있음',
      ],
      ['보관과 파기', '어디에 얼마 동안 두고 언제 지우는지', '더 일찍 지워 달라고 할 수 있음'],
      [
        '철회',
        '언제까지, 어떤 방법으로 철회할 수 있는지와 철회하면 자료를 지운다는 것',
        '철회 방법을 둘 이상 둠',
      ],
      [
        '녹음 · 녹화 (별도 동의)',
        '녹음하는지, 무엇이 담기는지',
        '거절하면 녹음 없이 손으로 적은 기록만 남김',
      ],
      [
        '인용 (별도 동의)',
        '말한 내용을 보고서에 옮겨 적는지, 신원을 알 수 없게 하는지',
        '거절하면 인용하지 않고 요약만 씀',
      ],
      [
        '결과 공유',
        '평가 뒤 무엇이 바뀌었는지를 참여자에게 알리는 방법',
        '받지 않겠다고 할 수 있음',
      ],
    ],
    answer:
      '빼지 않습니다. 녹음과 인용은 참여와 별도로 묻고, 거절하면 손으로 적은 기록으로 진행합니다. 녹음에 동의해야만 참여할 수 있게 하면 자발성이 사라지고, 참여할 수 있는 사람도 줄어듭니다.',
    formTitle: '동의서도 접근 가능해야 합니다',
    form: '동의서는 참여자가 이해할 수 있는 말로 쓰고, 쓸 수 있는 형식으로 줍니다. 읽어 주거나, 서명 대신 말로 동의한 것을 기록하는 방법도 영국 정부 서비스 매뉴얼이 예로 듭니다. 이런 문서는 한 기관의 운영 사례입니다. 개인정보와 연구 동의에 관한 법적 요구는 지역마다 다르므로, 실제로 진행할 때는 그 지역의 요구를 따로 확인합니다.',
    na: '이 페이지에는 신청서나 동의 체크 화면이 없습니다. 실제 참여자를 받지 않기 때문입니다. 계획은 표로만 싣습니다.',
  },
  en: {
    intro:
      'A participation plan is the document that keeps the evaluation itself from being a barrier to participants. The table below is an example plan written by the fictional event service team. It is not a real recruitment notice, and amounts and periods are not set.',
    planCaption: 'Participation plan (fictional example policy)',
    planHead: ['Item', 'What to decide'],
    plan: [
      [
        'Diversity of participants',
        'A spread of task experience (first time, familiar), input methods, own devices and assistive technology, ways of receiving guidance, languages, and connection conditions. Do not pick people by the name of an impairment type',
      ],
      [
        'Recruitment and explanation',
        'The recruitment text and the way to sign up must be accessible. Offer two or more ways to sign up. Do not ask for a medical certificate or real name',
      ],
      [
        'Choice of how to take part',
        'The participant chooses between remote and in person, and between their own device and a prepared one. They use their own assistive technology and settings as they are',
      ],
      [
        'Schedule and breaks',
        'Allow generous time and include breaks. The participant can ask for a break at any time',
      ],
      [
        'Support',
        'Ask about and prepare support in advance, such as a support person, sign language interpreting, or captions. Address questions to the participant, not to the interpreter or support person',
      ],
      [
        'Payment and costs',
        'State at recruitment the form and method of the thank-you payment and the reimbursement of costs such as travel and data. Pay even if the task was not finished or the session stopped',
      ],
      [
        'Pilot check',
        'Before the session, check connection, screen sharing, and sound in the participant’s environment',
      ],
      [
        'Handling a stop',
        'If the participant says they want to stop, stop without asking why. The participant decides what happens to the material so far',
      ],
    ],
    predict:
      'Predict first. If a participant does not consent to audio recording, must that person be left out of the evaluation?',
    consentCaption:
      'What is told before consent, and the alternative on refusal (fictional example policy)',
    consentHead: ['What is told', 'Content', 'On refusal or change'],
    consent: [
      [
        'Voluntariness',
        'Taking part is a choice, and refusing or stopping partway brings no disadvantage',
        'No effect on use of the service or on payment',
      ],
      [
        'Purpose and who sees it',
        'What is being looked into, who observes the session, and who sees the records',
        'The session can run without observers',
      ],
      [
        'Scope of use',
        'Where the records are used. Whether only in internal improvement reports',
        'Consent can be given to a narrower scope',
      ],
      [
        'Storage and deletion',
        'Where it is kept, for how long, and when it is deleted',
        'Earlier deletion can be requested',
      ],
      [
        'Withdrawal',
        'Until when and by what means consent can be withdrawn, and that material is deleted on withdrawal',
        'Two or more ways to withdraw are offered',
      ],
      [
        'Audio or video recording (separate consent)',
        'Whether there is recording, and what it captures',
        'On refusal, only handwritten notes are kept, with no recording',
      ],
      [
        'Quotation (separate consent)',
        'Whether what was said is copied into the report, and whether identity is made unrecognizable',
        'On refusal, no quotation, only a summary',
      ],
      [
        'Sharing results',
        'How participants are told what changed after the evaluation',
        'They can decline to receive it',
      ],
    ],
    answer:
      'No. Ask about recording and quotation separately from taking part, and on refusal proceed with handwritten notes. Making recording a condition of taking part removes voluntariness and shrinks who can take part.',
    formTitle: 'The consent form must be accessible too',
    form: 'Write the consent form in words the participant can understand and give it in a format they can use. The UK government Service Manual gives as examples reading it aloud, or recording verbal consent in place of a signature. Such documents are one body’s operating practice. Legal requirements on personal data and research consent differ by region, so when actually running a session, check that region’s requirements separately.',
    na: 'This page has no sign-up form or consent checkbox screen, because it takes no real participants. The plan is carried as tables only.',
  },
};

export const PlanSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.plan.id}>
      <DocH2 {...toc.plan} />
      <p>{c.intro}</p>
      <DocTable caption={c.planCaption} head={c.planHead} rows={c.plan} />
      <p>{c.predict}</p>
      <DocTable caption={c.consentCaption} head={c.consentHead} rows={c.consent} />
      <p>{c.answer}</p>
      <Callout variant="note" title={c.formTitle}>
        {c.form}
      </Callout>
      <p>{c.na}</p>
    </section>
  );
};
