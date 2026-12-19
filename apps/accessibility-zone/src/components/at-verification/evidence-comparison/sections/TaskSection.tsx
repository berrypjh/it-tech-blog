import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { ReturnNote, TaskLink } from '../../shared/tasks';
import { EvidenceReportDemo } from '../demos/EvidenceReportDemo';
import { getToc } from '../toc';

const template = {
  ko: `[결함 보고 초안]
과업:
출발 상태(두 조건에서 같게 맞춘 것):
기대하는 의미와 동작:

[조건 A]
출처(직접 관찰 / 제보 / 교육 사례 / 미실행):
환경(운영체제 · 브라우저 · 보조기술과 버전, 모드 · 설정, 입력 장치):
단계:
관찰 — 화면:
관찰 — DOM · 접근성 정보:
관찰 — 발화 또는 점자:
관찰 — 실제 행동:
과업 결과(독립 완료 / 우회 · 지원 필요 / 실패 / 판정 보류):
도움 · 복구:
영향:
가설 · 담당 · 다음 재검사:
(미실행이면) 사유와 다음 시도:

[조건 B]
(조건 A와 같은 칸)

[차이]
두 조건의 차이(표현만 다름 / 필수 정보 누락 · 오류 / 조작 문제 / 차이 없음 / 불명):`,
  en: `[Defect report draft]
Task:
Starting state (made the same for both conditions):
Expected meaning and behavior:

[Condition A]
Source (direct observation / report / teaching case / not run):
Environment (operating system, browser, assistive technology and versions, mode and settings, input device):
Steps:
Observation — screen:
Observation — DOM and accessibility information:
Observation — speech or braille:
Observation — actual behavior:
Task outcome (completed independently / workaround or help needed / failed / verdict held):
Help and recovery:
Impact:
Hypothesis, owner, next retest:
(If not run) reason and next attempt:

[Condition B]
(The same cells as condition A)

[Difference]
Difference between the two conditions (wording only / required information missing or wrong / operation problem / no difference / unknown):`,
};

const content = {
  ko: {
    intro:
      '앞에서 다룬 과업 가운데 하나를 골라 두 조건에서 합니다. 과업 링크는 기록을 시작하기 전에 먼저 열어 봅니다. 아래 양식에 적다가 다른 페이지로 가면 적은 내용이 사라지기 때문입니다.',
    links: '고를 수 있는 과업',
    steps: [
      '과업 하나와 두 조건을 정하고, 출발 상태와 성공 기준을 먼저 적습니다.',
      '조건마다 과업을 하면서 기기 옆의 메모나 아래 빈 양식에 적습니다. 과업 페이지에서는 이 페이지의 양식을 쓸 수 없습니다.',
      '이 페이지로 돌아와 두 조건을 따로 옮겨 적습니다. 한쪽만 했다면 다른 쪽은 미실행으로 고릅니다.',
      '‘기록 정리’를 눌러 빠진 칸을 채우고, 정리된 글을 직접 선택해 복사합니다.',
    ],
    codeLabel: '기기 옆에서 쓰는 메모용 칸 (빈 양식)',
    noDevice:
      '기기가 전혀 없다면 위의 가상 사례 하나를 골라 출처를 “교육 사례”로 적는 연습을 할 수 있습니다. 그것은 분류 연습이고, 실제 보조기술로 한 실습이 아닙니다. 두 가지를 같은 말로 보고하지 않습니다.',
    close:
      '바꿔 볼 조건: 조건 하나를 미실행으로 바꿔 정리한 글에서 그 조건의 관찰이 빠지는지 봅니다. 브라우저만 바꾼 두 조건과, 브라우저와 보조기술을 함께 바꾼 두 조건의 기록을 견주어, 뒤쪽에서 원인을 한 제품으로 좁힐 수 없는 이유를 적어 봅니다.',
  },
  en: {
    intro:
      'Choose one of the tasks covered earlier and do it under two conditions. Open the task links before you start recording, because what you write in the form below is gone if you go to another page.',
    links: 'Tasks you can choose',
    steps: [
      'Decide one task and two conditions, and write the starting state and success criteria first.',
      'Do the task under each condition, writing in notes beside the device or in the blank form below. The form on this page cannot be used from a task page.',
      'Come back to this page and copy the two conditions in separately. If you did only one, choose not run for the other.',
      'Press “Tidy the record”, fill in the missing fields, then select the tidied text yourself and copy it.',
    ],
    codeLabel: 'Notes to write beside the device (blank form)',
    noDevice:
      'With no device at all, you can practice by picking one fictional case above and writing its source as “teaching case”. That is classification practice, not an exercise done with real assistive technology. Do not report the two in the same words.',
    close:
      'Conditions to change: switch one condition to not run and see that its observation leaves the tidied text. Compare records of two conditions that changed only the browser with two that changed the browser and the assistive technology together, and write why the latter cannot narrow the cause to one product.',
  },
};

const TASKS = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'] as const;

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro}</p>
      <ReturnNote locale={locale} />
      <p>{c.links}</p>
      <ul>
        {TASKS.map((task) => (
          <li key={task}>
            <TaskLink locale={locale} task={task} />
          </li>
        ))}
      </ul>
      <Steps items={c.steps} />
      <CodeBlock label={c.codeLabel} code={template[locale]} />
      <EvidenceReportDemo />
      <p>{c.noDevice}</p>
      <p>{c.close}</p>
    </section>
  );
};
