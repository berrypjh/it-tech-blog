import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { ReturnNote, TaskLink } from '../../shared/tasks';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '조합마다 한 줄씩, 같은 칸으로 적습니다. 아래 표는 가상의 서비스를 위한 계획 예시입니다. 실행한 결과가 아니고, 우선순위도 이 예시 서비스의 정책입니다.',
    caption: '추가 검증 계획 (예시 정책이며 실측이 아님)',
    head: [
      '조합',
      '우선순위와 이유',
      '버전 · 설정',
      '준비물',
      '과업과 최소 조작',
      '성공 조건',
      '보류 사유와 다음 담당자',
    ],
    rows: (locale: Locale) => [
      [
        'JAWS + Windows 브라우저',
        '1. 신청서 오류 복구가 핵심 과업이고 지원 약속에 들어 있음',
        'JAWS · 브라우저 · Windows 버전, 읽기와 폼 입력을 오가는 모드의 설정 값',
        'JAWS가 설치된 Windows PC. 사용권이나 체험 조건 확인',
        <>
          <TaskLink locale={locale} task="T2" />. 오류 요약에서 이메일 칸으로 가서 고치고 다시 제출
        </>,
        '오류 수와 칸의 오류 글을 알 수 있고, 도움 없이 고쳐 성공까지 감',
        '기기 없음 → 미실행. 담당: QA, 다음 분기에 기기 확보 뒤',
      ],
      [
        '확대 (OS 돋보기)',
        '2. 확대 사용자 문의가 있음 (가상의 예)',
        'OS 버전, 배율, 보기 방식, 따라가기 설정. 브라우저 확대 · 텍스트 확대 값은 따로',
        'Windows PC. 추가 설치 없음',
        <>
          <TaskLink locale={locale} task="T2" />. 요약 링크를 누른 뒤 이메일 칸과 그 오류 글을 다시
          찾음
        </>,
        '링크를 누른 뒤 칸이 보이는 범위 안에 들어오고, 오류 글을 놓치지 않음',
        '없음. 담당: 프런트엔드, 이번 주',
      ],
      [
        '음성 제어',
        '3. 순서 바꾸기 버튼이 이름으로 불려야 함',
        '기기 · OS 버전, 음성 제어 언어, 이름 · 번호 표시 설정',
        '음성 제어를 쓸 수 있는 기기, 조용한 곳',
        <>
          <TaskLink locale={locale} task="T4" />. 보이는 이름으로 “B 아래로”를 실행
        </>,
        '보이는 이름을 말해 한 번에 한 칸 움직임. 번호로 한 결과는 따로 적음',
        '음성 제어 언어가 페이지 언어와 다르면 보류. 담당: QA',
      ],
      [
        '스위치',
        '4. 드래그 없는 경로가 스캔으로도 되는지 위험이 예상됨',
        '기기 · OS 버전, 스캔 방식(자동 · 단계), 스캔 속도, 스위치 수',
        '스위치 장치나 스위치로 지정한 키 · 버튼',
        <>
          <TaskLink locale={locale} task="T4" />. 순차 스캔으로 “B 아래로”를 골라 실행
        </>,
        '스캔이 버튼에 닿고, 실행 뒤 다음 이동을 이어 할 수 있고, 목록에서 나올 수 있음',
        '스위치 장치 없음 → 미실행. 담당: 미정',
      ],
      [
        '점자',
        '5. 오류와 바뀐 값을 소리 없이 다시 찾을 수 있어야 함',
        '기기와 셀 수, 점역 언어 · 설정, 연결한 화면 낭독기와 버전',
        '점자 디스플레이와 연결할 기기',
        <>
          <TaskLink locale={locale} task="T2" /> 또는 <TaskLink locale={locale} task="T5" />. 오류
          글이나 바뀐 좌석 수를 다시 찾아 읽음
        </>,
        '오류가 어느 칸의 것인지, 값이 무엇으로 바뀌었는지 점자로 읽을 수 있음',
        '점자 사용자와 함께 해야 함 → 판정 보류. 담당: 접근성 담당자',
      ],
    ],
    after:
      '성공 조건은 실행하기 전에 적습니다. 실행한 뒤에 조건을 맞추면 무엇이든 통과가 됩니다. 보류 사유 칸이 비어 있지 않은 줄은 “미실행”이며, 합격도 실패도 아닙니다.',
  },
  en: {
    intro:
      'Write one line per combination, in the same cells. The table below is an example plan for a fictional service. It is not a result of running anything, and the priorities are that example service’s policy.',
    caption: 'Additional verification plan (example policy, not measurements)',
    head: [
      'Combination',
      'Priority and reason',
      'Versions and settings',
      'What to prepare',
      'Task and minimum operation',
      'Success condition',
      'Reason for holding and next owner',
    ],
    rows: (locale: Locale) => [
      [
        'JAWS + a Windows browser',
        '1. Error recovery in the application form is a core task and part of the support promise',
        'JAWS, browser, and Windows versions, and the settings of the modes for reading and form entry',
        'A Windows PC with JAWS installed. Check the license or trial terms',
        <>
          <TaskLink locale={locale} task="T2" />. Go from the error summary to the email field, fix
          it, and resubmit
        </>,
        'The number of errors and the field’s error text can be known, and the fix reaches success without help',
        'No device → not run. Owner: QA, after getting a device next quarter',
      ],
      [
        'Magnification (OS magnifier)',
        '2. There are inquiries from magnification users (a fictional example)',
        'OS version, zoom level, view, follow settings. Browser zoom and text size values separately',
        'A Windows PC. Nothing to install',
        <>
          <TaskLink locale={locale} task="T2" />. After pressing the summary link, find the email
          field and its error text again
        </>,
        'After pressing the link, the field comes inside the visible area and the error text is not missed',
        'None. Owner: front end, this week',
      ],
      [
        'Voice control',
        '3. The reorder buttons must be callable by name',
        'Device and OS version, voice control language, name and number overlay settings',
        'A device that can use voice control, and a quiet place',
        <>
          <TaskLink locale={locale} task="T4" />. Activate “Move B down” by its visible name
        </>,
        'Saying the visible name moves one position at a time. Write a result by number separately',
        'Hold if the voice control language differs from the page language. Owner: QA',
      ],
      [
        'Switch',
        '4. A risk is expected in whether the non-drag path also works by scanning',
        'Device and OS version, scanning method (auto or step), scan speed, number of switches',
        'A switch device, or a key or button assigned as a switch',
        <>
          <TaskLink locale={locale} task="T4" />. Select and activate “Move B down” by sequential
          scanning
        </>,
        'The scan reaches the button, the next move can follow after activating, and you can leave the list',
        'No switch device → not run. Owner: undecided',
      ],
      [
        'Braille',
        '5. Errors and changed values must be found again without sound',
        'Device and number of cells, braille language and settings, the connected screen reader and its version',
        'A braille display and a device to connect it to',
        <>
          <TaskLink locale={locale} task="T2" /> or <TaskLink locale={locale} task="T5" />. Find and
          read the error text or the changed seat count again
        </>,
        'Which field the error belongs to and what the value changed to can be read in braille',
        'Must be done with a braille user → verdict held. Owner: accessibility lead',
      ],
    ],
    after:
      'Write the success condition before running. If you fit the condition after running, anything passes. A line whose holding cell is not empty is “not run”, neither a pass nor a failure.',
  },
};

export const PlanSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.plan.id}>
      <DocH2 {...toc.plan} />
      <p>{c.intro}</p>
      <ReturnNote locale={locale} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows(locale)} />
      <p>{c.after}</p>
    </section>
  );
};
