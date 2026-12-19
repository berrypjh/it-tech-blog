import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const template = {
  ko: `[환경]
과업 ID:
URL · 시작 상태 · 서비스 빌드:
운영체제(이름 · 버전):
브라우저 · 엔진(이름 · 버전):
보조기술(이름 · 버전):
언어(페이지 · 음성 · 점자):
키 배열 · 입력 장치:
모드 · 상세 수준 · 바꾼 설정(바꾸기 전 값):
날짜:
등급(필수 지원 / 탐색적 확인):

[과업 전 확인]
시작 방법:
중단 · 도움 방법:
원복 방법:
키보드만으로 한 결과:

[과업]
기대하는 의미와 조작:
중단 조건:
단계별 기록(한 조작 → 알 수 있던 이름 · 역할 · 상태 → 다음 행동):
  1.
  2.
  3.
달랐던 점:
판정(통과 / 실패 / 판정 보류 / 미실행)과 이유:

[마무리]
보조기술을 껐는가:
설정을 되돌렸는가:
실행하지 않은 조합: 실습 준비 완료, 해당 조합 미실행`,
  en: `[Environment]
Task ID:
URL, start state, service build:
Operating system (name, version):
Browser and engine (name, version):
Assistive technology (name, version):
Languages (page, speech, braille):
Key layout and input device:
Mode, verbosity, changed settings (value before the change):
Date:
Tier (required / exploratory):

[Before the task]
How to start:
How to stop and get help:
How to restore:
Result with the keyboard alone:

[Task]
Expected meaning and operation:
Stop condition:
Step record (operation → name, role, state that could be known → next action):
  1.
  2.
  3.
Differences:
Verdict (pass / fail / on hold / not run) and reason:

[Wrap-up]
Assistive technology turned off:
Settings restored:
Combinations not run: Practice ready, this combination not run`,
};

const content = {
  ko: {
    intro:
      '아래 칸을 복사해 메모 앱에 붙이거나 인쇄해 씁니다. 조합 하나와 과업 하나마다 한 장을 씁니다. 이 페이지에는 입력란이 없고, 읽기만 해도 무엇을 적어야 하는지 알 수 있습니다.',
    label: '검증 기록 칸 (빈 양식)',
    after:
      '단계별 기록에는 들린 문장 전체를 받아 적지 않습니다. 한 조작 뒤에 과업에 필요한 이름 · 역할 · 상태를 알 수 있었는지와, 그래서 다음에 무엇을 했는지를 적습니다. 문장을 남겨야 할 때는 직접 들은 것만, 어느 조합에서 들었는지와 함께 적습니다.',
    vary: '바꿔 볼 조건: 자신의 서비스에서 과업 하나를 골라 이 양식의 “기대”와 “중단 조건”만 먼저 채워 보세요. 기기가 없어도 여기까지는 할 수 있고, 조합 칸은 “미실행”으로 남깁니다.',
  },
  en: {
    intro:
      'Copy the cells below into a notes app, or print them. Use one sheet per combination and task. This page has no input fields; reading alone tells you what to write.',
    label: 'Verification record (blank form)',
    after:
      'The step record is not a transcript of everything heard. After each operation, write whether the name, role, and state the task needs could be known, and what you did next because of it. When a sentence must be kept, write only what you heard yourself, with the combination you heard it in.',
    vary: 'A condition to change: pick one task in your own service and fill in only this form’s “expected” and “stop condition” first. You can get this far without a device, leaving the combination cells as “not run”.',
  },
};

export const TemplateSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.template.id}>
      <DocH2 {...toc.template} />
      <p>{c.intro}</p>
      <CodeBlock code={template[locale]} label={c.label} />
      <p>{c.after}</p>
      <p>{c.vary}</p>
    </section>
  );
};
