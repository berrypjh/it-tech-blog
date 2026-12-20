import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const blank = {
  ko: `| 번호 | 제출물 | 증거 ID | 상태 (제출 / 보완 / 미확인) | 보완할 것 |
| --- | --- | --- | --- | --- |
| 1 | 범위 | | | |
| 2 | 최소 재현과 반증 | | | |
| 3 | 내 React 수정과 대안 | | | |
| 4 | 자동 · 키보드 전후 | | | |
| 5 | 실제 데스크톱 · 모바일 보조기술 | | | |
| 6 | 감사 보고 | | | |
| 7 | 계약과 회귀 | | | |
| 8 | 처음 본 변경 | | | |

인계받는 사람이 이 기록만 보고 다시 할 수 있는가: 예 / 아니오 (아니오라면 빠진 것)
남은 문제와 담당자 · 기한:`,
  en: `| No. | Submission | Evidence ID | Status (submitted / to improve / not checked) | What to improve |
| --- | --- | --- | --- | --- |
| 1 | Scope | | | |
| 2 | Minimal reproduction and refutation | | | |
| 3 | My React fix and alternatives | | | |
| 4 | Automated · keyboard, before and after | | | |
| 5 | Real desktop · mobile assistive technology | | | |
| 6 | Audit report | | | |
| 7 | Contract and regression | | | |
| 8 | The change seen for the first time | | | |

Can the person taking over do it again from this record alone: yes / no (if no, what is missing)
Remaining problems, with owner · due date:`,
};

const content = {
  ko: {
    intro:
      '마지막 과업은 지금까지 만든 것을 한 묶음으로 인계하는 일입니다. 인계받는 사람이 기록만 보고 같은 조건으로 다시 재현하고 다시 검사할 수 있어야 합니다.',
    itemsCaption: '여덟 제출물과 검토할 물음',
    itemsHead: ['번호', '제출물', '검토할 물음'],
    items: [
      ['1', '범위', '포함한 단계 · 기준과 목표 수준 · 예외와 이유 · 환경이 적혀 있나'],
      ['2', '최소 재현과 반증', '가장 짧은 순서로 다시 일어나고, 버린 가설과 그 관찰이 있나'],
      ['3', '내 React 수정과 대안', '내 파일의 차이와, 고르지 않은 방법의 비용이 있나'],
      ['4', '자동 · 키보드 전후', '수정 전과 후가 바꾼 한 가지만 다른 같은 조건인가'],
      [
        '5',
        '실제 데스크톱 · 모바일 보조기술',
        '직접 실행한 조합마다 판본과 설정이 있고, 못 한 조합이 미실행으로 남았나',
      ],
      ['6', '감사 보고', '판정마다 근거 문서의 판본 · 항목 · 적용 이유가 있나'],
      ['7', '계약과 회귀', '검사가 결함 하나에서 실패하고 복구 뒤 통과한 로그가 있나'],
      ['8', '처음 본 변경', '요청 번호, 바꾸기 전의 부족함, 새 검사, 기존 과업의 재검증이 있나'],
    ],
    states:
      '제출물마다 세 가지 가운데 하나로 스스로 검토합니다. “제출”은 증거 ID가 있고 다른 사람이 다시 할 수 있는 것입니다. “보완”은 기록은 있지만 조건이나 근거가 빠진 것입니다. “미확인”은 실행하지 못했거나 조건이 바뀐 뒤 다시 확인하지 않은 것입니다. 미확인은 그대로 인계합니다.',
    blankLabel: '인계 검토표 (복사해서 쓰기)',
    backCaption: '보완이 필요할 때 돌아갈 곳',
    backHead: ['부족한 것', '돌아갈 곳', '다시 할 일'],
    retry:
      '다시 도전할 때는 같은 요청을 다시 열어도 되고 다른 요청을 골라도 됩니다. 이전 기록은 지우지 않고, 새 증거 ID로 이어 적습니다.',
    calloutTitle: '완주는 버튼이나 점수로 정해지지 않습니다',
    callout:
      '이 페이지에는 채점도 수료 표시도 없습니다. 정해진 답과 문장이 같은지도 보지 않습니다. 남는 것은 다른 사람이 다시 확인할 수 있는 기록입니다.',
    back: [
      ['키보드 경로와 초점', '경로를 다시 기록'],
      ['교육용 본인 확인과 다른 방법', '합성 값으로 경로를 다시 확인'],
      ['만료 뒤 입력 유지와 확인 단계', '적용 조건을 다시 검토'],
      ['문서 이동과 단계 변경의 구별', '제목 · 알림 · 초점을 다시 확인'],
      ['실패 뒤 복구와 응답 순서', '복구 경로를 다시 기록'],
      ['경로를 따라가는 검사', '검사를 다시 작성'],
      ['증거의 보관과 판정 경계', '기록 양식을 다시 채움'],
    ],
  },
  en: {
    intro:
      'The last task is handing over what you have made so far as one bundle. The person taking over must be able to reproduce it and check it again under the same conditions from the record alone.',
    itemsCaption: 'Eight submissions and the questions for reviewing them',
    itemsHead: ['No.', 'Submission', 'Question for review'],
    items: [
      [
        '1',
        'Scope',
        'Are the steps included, the reference and target level, exceptions with reasons, and environments written',
      ],
      [
        '2',
        'Minimal reproduction and refutation',
        'Does it happen again in the shortest order, and are the dropped hypotheses and their observations there',
      ],
      [
        '3',
        'My React fix and alternatives',
        'Are the diff of my file and the cost of the methods not chosen there',
      ],
      [
        '4',
        'Automated · keyboard, before and after',
        'Are before and after the same conditions, differing only in the one thing changed',
      ],
      [
        '5',
        'Real desktop · mobile assistive technology',
        'Does each combination run directly have versions and settings, and are combinations not done left as not run',
      ],
      [
        '6',
        'Audit report',
        'Does each verdict have the version, item, and reason for applying of its source document',
      ],
      [
        '7',
        'Contract and regression',
        'Is there a log of the check failing on one defect and passing after restoring',
      ],
      [
        '8',
        'The change seen for the first time',
        'Are the request number, what was lacking before the change, the new checks, and re-verification of the existing task there',
      ],
    ],
    states:
      'Review each submission yourself as one of three. “Submitted” has an evidence ID and can be done again by someone else. “To improve” has a record but lacks conditions or grounds. “Not checked” was not run, or was not checked again after conditions changed. Hand over not checked as it is.',
    blankLabel: 'Handover review sheet (copy and use)',
    backCaption: 'Where to go back when something needs improving',
    backHead: ['What is lacking', 'Where to go back', 'What to do again'],
    retry:
      'When you try again, you can open the same request again or choose the other. Do not erase earlier records; continue with new evidence IDs.',
    calloutTitle: 'Finishing is not decided by a button or a score',
    callout:
      'This page has no grading and no completion mark. It does not check whether your wording equals a set answer either. What remains is a record someone else can check again.',
    back: [
      ['Keyboard path and focus', 'Record the path again'],
      ['Teaching identity check and another method', 'Check the path again with synthetic values'],
      ['Keeping input after expiry, and the confirmation step', 'Review the conditions again'],
      [
        'Telling document navigation from a step change',
        'Check title, announcement, and focus again',
      ],
      ['Recovery after failure, and response order', 'Record the recovery path again'],
      ['A check that follows a path', 'Write the check again'],
      ['Keeping evidence, and the limits of verdicts', 'Fill in the record form again'],
    ],
  },
};

const backLinks = [
  { id: 'keyboard-path-check', hash: 'final-task' },
  { id: 'authentication-paths', hash: 'synthetic-sign-in' },
  { id: 'timeouts-and-confirmation', hash: 'final-task' },
  { id: 'route-transitions', hash: 'title-announce-focus' },
  { id: 'optimistic-recovery', hash: 'final-task' },
  { id: 'behavior-tests', hash: 'path-practice' },
  { id: 'evidence-management', hash: 'final-task' },
];

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro}</p>
      <DocTable caption={c.itemsCaption} head={c.itemsHead} rows={c.items} />
      <p>{c.states}</p>
      <CodeBlock label={c.blankLabel} code={blank[locale]} />
      <DocTable
        caption={c.backCaption}
        head={c.backHead}
        rows={c.back.map(([lack, again], index) => [
          lack,
          <PageLink key={backLinks[index].id} locale={locale} {...backLinks[index]} />,
          again,
        ])}
      />
      <p>{c.retry}</p>
      <Callout variant="note" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
