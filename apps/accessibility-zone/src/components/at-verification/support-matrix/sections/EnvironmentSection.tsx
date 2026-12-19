import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '같은 화면 낭독기라도 버전, 브라우저, 설정이 다르면 결과가 달라질 수 있습니다. 나중에 누가 다시 해 볼 수 있도록 실행할 때마다 아래 칸을 채웁니다. 버전은 기억으로 적지 않고 그 프로그램의 정보 화면에서 읽어 옮깁니다.',
    caption: '환경표의 칸',
    head: ['칸', '적는 것', '빠지면 생기는 일'],
    rows: [
      ['과업 ID', '아래 과업 표의 T1~T6', '어느 과업의 결과인지 모름'],
      [
        'URL · 시작 상태 · 서비스 빌드',
        '주소와 섹션, 처음 상태(예: 부산이 확정된 상태), 배포 버전이나 커밋',
        '다른 화면을 본 결과와 섞임',
      ],
      ['운영체제', '이름과 버전', '재현할 수 없음'],
      ['브라우저 · 엔진', '이름과 버전', '브라우저 차이와 보조기술 차이를 가릴 수 없음'],
      ['보조기술', '이름과 버전', '버전이 바뀐 뒤 비교할 수 없음'],
      [
        '언어',
        '페이지 언어, 음성 언어, 점자 표시 언어(쓰는 경우)',
        '읽는 방식의 차이를 결함으로 오해함',
      ],
      [
        '키 배열 · 입력 장치',
        '데스크톱/노트북 배열, 보조키 설정, 외장 키보드 · 터치 · 점자 디스플레이',
        '같은 키를 눌렀는데 다른 명령이 됨',
      ],
      [
        '모드 · 상세 수준 · 관련 설정',
        '탐색/포커스 모드, 읽기 상세 수준, 기본값에서 바꾼 설정',
        '설정 차이를 페이지 결함으로 적음',
      ],
      ['날짜', '실행한 날', '어느 시점의 결과인지 모름'],
      [
        '기대와 중단 조건',
        '과업에 필요한 의미와 조작, 여기서 멈춘다는 조건',
        '끝없이 시도하거나, 통과 기준이 사람마다 다름',
      ],
    ],
    oneTitle: '한 번에 한 조건만 바꿉니다',
    one: '브라우저와 보조기술 버전을 함께 바꾸면 결과가 달라져도 어느 쪽 때문인지 알 수 없습니다. 가능한 한 한 조건만 바꾼 조합끼리 비교합니다. 그럴 수 없으면 바뀐 조건을 모두 적고, 원인을 정하지 않은 채로 둡니다.',
    baseline:
      '보조기술을 켜기 전에 같은 브라우저에서 키보드만으로 과업을 먼저 하고 기록합니다. 그래야 보조기술을 켠 뒤 달라진 것을 가릴 수 있습니다. 다만 보조기술을 켠 경로가 같은 키를 써야 한다고 기대하지 않습니다. 화면 낭독기는 자신의 탐색 명령으로 같은 과업을 끝낼 수 있고, 과업의 결과가 같은지를 봅니다.',
  },
  en: {
    intro:
      'Even with the same screen reader, a different version, browser, or setting can change the result. Fill in the cells below every time you run, so someone can try again later. Do not write versions from memory; read them from each program’s about screen.',
    caption: 'Cells of the environment table',
    head: ['Cell', 'What to write', 'What happens if it is missing'],
    rows: [
      [
        'Task ID',
        'T1 to T6 from the task table below',
        'Nobody knows which task the result is for',
      ],
      [
        'URL, start state, service build',
        'Address and section, the initial state (for example, Busan committed), the deployed version or commit',
        'Results from a different screen get mixed in',
      ],
      ['Operating system', 'Name and version', 'It cannot be reproduced'],
      [
        'Browser and engine',
        'Name and version',
        'Browser differences cannot be told from assistive technology differences',
      ],
      ['Assistive technology', 'Name and version', 'No comparison after a version change'],
      [
        'Languages',
        'Page language, speech language, braille display language (if used)',
        'A difference in reading style is mistaken for a defect',
      ],
      [
        'Key layout and input device',
        'Desktop or laptop layout, modifier key setting, external keyboard, touch, braille display',
        'The same key press becomes a different command',
      ],
      [
        'Mode, verbosity, related settings',
        'Browse or focus mode, verbosity level, settings changed from defaults',
        'A settings difference is written down as a page defect',
      ],
      ['Date', 'The day you ran it', 'Nobody knows when the result was true'],
      [
        'Expectation and stop condition',
        'The meaning and operation the task needs, and the condition for stopping here',
        'Endless attempts, or pass criteria that differ by person',
      ],
    ],
    oneTitle: 'Change one condition at a time',
    one: 'If you change the browser and the assistive technology version together, a different result cannot be traced to either. As far as possible compare combinations that differ in one condition. When you cannot, write down every changed condition and leave the cause undecided.',
    baseline:
      'Before turning on assistive technology, do the task with the keyboard alone in the same browser and record it. That lets you tell what changed once it is on. But do not expect the assistive technology path to use the same keys. A screen reader can finish the same task with its own navigation commands; what you compare is the outcome of the task.',
  },
};

export const EnvironmentSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.environment.id}>
      <DocH2 {...toc.environment} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        <strong className="text-text-default">{c.oneTitle}.</strong> {c.one}
      </p>
      <p>{c.baseline}</p>
    </section>
  );
};
