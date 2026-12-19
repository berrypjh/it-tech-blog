import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { TaskLink } from '../../shared/tasks';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '아래 다섯 사례는 분류를 연습하기 위한 가상의 사례입니다. 실제 제품의 결과가 아니고, 실제 발화를 옮긴 것도 아닙니다. 사례마다 세 축의 값을 먼저 스스로 정해 본 뒤 표의 오른쪽 칸과 견주세요.',
    caption: '가상 사례 다섯 개와 분류 (실제 제품 결과가 아님)',
    head: ['사례', '기록된 것', '분류', '다음에 할 일'],
    rows: (locale: Locale) => [
      [
        <>
          A. <TaskLink locale={locale} task="T4" />
        </>,
        '두 조합 모두 버튼의 이름 · 역할 · 방향과 위치를 알 수 있었고 순서도 한 번만 바뀜. 전하는 말의 순서만 다름',
        '과업: 독립 완료. 차이: 표현만 다름',
        '문구 차이만으로 결함을 등록하지 않음. 차이가 있었다는 사실만 기록',
      ],
      [
        <>
          B. <TaskLink locale={locale} task="T5" />
        </>,
        'C 실패 뒤 화면에는 표시 20과 초안 22가 남아 있음. 보조기술로는 오류를 찾지 못했고 어느 칸의 것인지 알 수 없어, 관찰자가 알려 준 뒤에 고침',
        '과업: 우회 · 지원 필요 (독립 복구 실패). 차이: 필수 정보 누락 · 오류',
        'DOM이 맞다는 것만으로 통과로 적지 않음. 초점, 오류와 칸의 연결, 접근성 정보를 확인하고 다른 조합에서 다시 봄',
      ],
      [
        <>
          C. <TaskLink locale={locale} task="T6" />
        </>,
        '프레임 안에서 다음 조작으로 나오지 못했다는 제보. 기기 · 모드 · 단계는 적혀 있지 않음',
        '실행 근거: 제보 (재현 미확인). 과업: 판정 보류. 차이: 불명',
        '제보를 지우지 않고 그대로 보존. 빠진 정보를 물어 따로 조사하고, 그동안 글로 된 경로 같은 대안을 안내',
      ],
      [
        <>
          D. <TaskLink locale={locale} task="T4" />
        </>,
        '“B 아래로”를 한 번 실행했는데 두 칸 움직임. 보조기술 없이 직접 눌러도, 보조기술 경로로도 같게 재현됨',
        '과업: 실패. 차이: 조작 문제 (두 조건 사이의 차이는 없음)',
        '“이벤트 중복”은 가설로 적음. 누른 횟수와 순서의 변화를 견주고, 고친 뒤 같은 조건으로 다시 봄',
      ],
      [
        <>
          E. <TaskLink locale={locale} task="T5" />
        </>,
        '기기 없이 브라우저 자동 검사의 결과만 읽음',
        '실행 근거: 미실행. 과업과 차이는 적지 않음',
        'DOM 기대표는 쓸 수 있음. 보조기술 칸은 미실행이며 합격도 실패도 아님',
      ],
    ],
    after:
      'D는 두 조건의 결과가 같아서 “차이 없음”이지만 과업은 실패입니다. 차이가 없다는 것과 문제가 없다는 것은 다른 말입니다. C처럼 정보가 빠진 제보도 버리지 않습니다. 실제 사용자의 경험이 담긴 유일한 기록일 수 있습니다.',
  },
  en: {
    intro:
      'The five cases below are fictional, for practicing classification. They are not real product results and do not quote real speech. For each case, decide the values on the three axes yourself first, then compare with the right-hand cells.',
    caption: 'Five fictional cases and their classification (not real product results)',
    head: ['Case', 'What was recorded', 'Classification', 'What to do next'],
    rows: (locale: Locale) => [
      [
        <>
          A. <TaskLink locale={locale} task="T4" />
        </>,
        'In both combinations the button’s name, role, direction, and position could be known, and the order changed only once. Only the order of the words conveyed differs',
        'Task: completed independently. Difference: wording only',
        'Do not file a defect on wording alone. Record only that a difference existed',
      ],
      [
        <>
          B. <TaskLink locale={locale} task="T5" />
        </>,
        'After C fails, the screen still holds display 20 and draft 22. With the assistive technology the error could not be found or tied to a field, and it was fixed after the observer said where it was',
        'Task: workaround or help needed (independent recovery failed). Difference: required information missing or wrong',
        'Do not write a pass just because the DOM is right. Check focus, the link between error and field, and accessibility information, and look again in another combination',
      ],
      [
        <>
          C. <TaskLink locale={locale} task="T6" />
        </>,
        'A report that the next operation did not leave the frame. Device, mode, and steps are not given',
        'Basis: report (not reproduced). Task: verdict held. Difference: unknown',
        'Keep the report as it is. Ask for the missing information and investigate separately, and meanwhile point to an alternative such as the route in text',
      ],
      [
        <>
          D. <TaskLink locale={locale} task="T4" />
        </>,
        '“Move B down” was activated once but B moved two positions. It reproduces the same by pressing directly without assistive technology and through the assistive technology path',
        'Task: failed. Difference: operation problem (no difference between the two conditions)',
        'Write “duplicated event” as a hypothesis. Compare the number of presses with the change in order, and look again under the same conditions after the fix',
      ],
      [
        <>
          E. <TaskLink locale={locale} task="T5" />
        </>,
        'Only the results of automated browser tests were read, with no device',
        'Basis: not run. Task and difference are not written',
        'A table of DOM expectations can be written. The assistive technology cell is not run, neither a pass nor a failure',
      ],
    ],
    after:
      'D is “no difference” because both conditions gave the same result, yet the task failed. Having no difference and having no problem are different statements. A report with missing information, like C, is not thrown away either. It may be the only record that holds a real user’s experience.',
  },
};

export const CasesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.cases.id}>
      <DocH2 {...toc.cases} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <p>{c.after}</p>
    </section>
  );
};
