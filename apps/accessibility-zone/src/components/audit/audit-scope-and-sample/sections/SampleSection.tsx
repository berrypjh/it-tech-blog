import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { SampleStageDemo } from '../demos/SampleStageDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '가상의 행사 서비스에는 고유 뷰가 30개 있습니다. 전부 볼 수 없다고 가정하고 표본을 고릅니다. 순서는 구조화 표본, 무작위 표본, 완전한 과정입니다.',
    predict:
      '먼저 예상해 보세요. 구조화 표본이 10개라면 무작위 표본은 몇 개를 더할까요? 그리고 최종 표본은 11개일까요?',
    viewCaption: '표본에 든 뷰와 고른 근거 (가상)',
    viewHead: ['뷰', '화면', '구분', '고른 근거'],
    views: [
      ['V01', '홈', '구조화', '공통 뷰. 머리말과 메뉴가 모든 뷰에 반복됨'],
      ['V02', '회차 목록', '구조화', '필수 기능. EVT-17이 접수된 뷰'],
      ['V03', '회차 상세', '구조화', '목록에서 이어지는 뷰. 같은 음소거 버튼을 씀'],
      ['V04', '알림 설정', '구조화', '필수 기능. 단일 설정 문맥'],
      ['V05', '로그인', '구조화', '유형: 한 화면 양식'],
      ['V06', '검색 결과', '구조화', '유형: 결과 목록. 빈 결과 상태 포함'],
      ['V07', '도움말 문서', '구조화', '유형: 문서'],
      ['V08', '오류 안내', '구조화', '상태: 찾을 수 없음'],
      ['V09', '행사장 지도', '구조화', '외부 의존: 지도 임베드'],
      ['V10', '저장 실패 상태의 회차 목록', '구조화', '상태: 같은 뷰의 다른 상태. 오류와 재시도'],
      [
        'V11',
        '신청 2단계: 참가자 정보',
        '무작위',
        '구조화 표본에 없는 20개 뷰에서 추출 (교육용으로 미리 정한 결과)',
      ],
      ['V12', '신청 1단계: 회차 선택', '과정 보완', 'V11이 속한 신청 과정의 단계'],
      ['V13', '신청 3단계: 내용 확인', '과정 보완', 'V11이 속한 신청 과정의 단계'],
      ['V14', '신청 4단계: 신청 완료', '과정 보완', 'V11이 속한 신청 과정의 단계'],
    ],
    random:
      '무작위 표본의 수는 원문의 규칙대로 구조화 표본의 10%입니다. 10개의 10%는 1개입니다. 모집단은 구조화 표본에 들지 않은 20개 뷰입니다. 추출할 때는 모집단의 목록, 추출 방법, 추출한 시각과 결과를 기록해 다른 사람이 과정을 확인할 수 있게 합니다. 이미 표본에 있는 뷰와 같은 뷰가 뽑히면 다른 뷰를 고르고, 새로 고를 뷰가 없으면 이 단계를 마칩니다. 이 페이지는 실제로 추출하지 않고, 결과가 V11이었다고 미리 정해 둡니다.',
    process:
      '두 표본 가운데 하나라도 어떤 과정의 일부를 포함하면 그 과정에 속한 뷰를 모두 넣습니다. V01~V10과 관련된 과정은 이미 표본 안에 있다고 가정합니다. V11은 네 단계 신청 과정의 2단계이므로 V12, V13, V14가 더해집니다.',
    stageCaption: '표본의 세 단계: 10 → 11 → 14',
    stageHead: ['단계', '포함한 뷰', '수', '이 단계에서 더한 뷰', '아직 빠진 과정 단계'],
    stages: [
      ['구조화 표본만', 'V01~V10', '10', '—', '없음'],
      ['무작위 표본 추가', 'V01~V11', '11', 'V11', 'V12, V13, V14'],
      ['완전한 과정 보완', 'V01~V14', '14', 'V12, V13, V14', '없음'],
    ],
    answer:
      '무작위 표본은 1개이고, 최종 표본은 11개가 아니라 14개입니다. 11개에서 멈추면 신청 과정의 한 단계만 평가하게 됩니다.',
    instructions:
      '세 단계를 차례로 고르고, 거꾸로도 골라 보며 포함한 뷰와 빠진 과정 단계가 표와 같은지 견주세요.',
    solution: [
      '“구조화 표본만”은 10개이고 빠진 단계가 없습니다. 아직 어떤 과정의 일부도 새로 들어오지 않았기 때문입니다.',
      '“무작위 표본 추가”는 11개입니다. V11이 들어오면서 신청 과정의 나머지 세 단계가 빠진 상태가 됩니다.',
      '“완전한 과정 보완”은 14개입니다. 다시 “구조화 표본만”을 고르면 10개로 돌아갑니다. 단계는 쌓이지 않고 그 단계의 값만 보입니다.',
      '세 단계 모두에서 중복된 뷰는 없습니다. 14는 비교 단계 전의 수입니다.',
    ],
    review:
      '14개는 끝이 아닙니다. 4단계의 비교에서 무작위 표본이 구조화 표본에 없던 유형이나 새로운 발견을 보이면, 원문은 3단계로 돌아가 표본을 더하도록 하고 2단계의 탐색 결과도 고칠 수 있다고 적습니다. 이 예에서 V11은 구조화 표본에 없던 “여러 단계 양식”입니다. 그래서 구조화 표본을 다시 검토할 사유가 됩니다.',
    notRate:
      '30개 가운데 14개를 골랐다는 것은 표본의 크기입니다. “14/30이 적합하다”나 “47%를 평가했다”처럼 적합률이나 진행률로 쓰지 않습니다. 그리고 신청 과정의 결제 창은 범위 밖이므로, V12~V14를 모두 평가해도 신청 과정 전체를 통과로 적지 않습니다.',
    change:
      '바꿔 볼 조건: 추출 결과가 V11이 아니라 어떤 과정에도 속하지 않는 뷰였다면 최종 수는 몇 개일지, 구조화 표본이 20개였다면 무작위 표본은 몇 개일지 적어 보세요.',
  },
  en: {
    intro:
      'The fictional event service has 30 unique views. Assume not all can be looked at, and select a sample. The order is structured sample, random sample, complete processes.',
    predict:
      'Predict first. If the structured sample is 10, how many random samples are added? And is the final sample 11?',
    viewCaption: 'Views in the sample and the basis for choosing them (fictional)',
    viewHead: ['View', 'Screen', 'Kind', 'Basis for choosing'],
    views: [
      ['V01', 'Home', 'Structured', 'Common view. Header and menu repeat on every view'],
      [
        'V02',
        'Session list',
        'Structured',
        'Essential functionality. The view EVT-17 was reported on',
      ],
      ['V03', 'Session detail', 'Structured', 'Follows from the list. Uses the same mute button'],
      [
        'V04',
        'Notification settings',
        'Structured',
        'Essential functionality. The single-setting context',
      ],
      ['V05', 'Sign in', 'Structured', 'Type: single-screen form'],
      ['V06', 'Search results', 'Structured', 'Type: result list. Includes the empty-result state'],
      ['V07', 'Help document', 'Structured', 'Type: document'],
      ['V08', 'Error notice', 'Structured', 'State: not found'],
      ['V09', 'Venue map', 'Structured', 'External dependency: map embed'],
      [
        'V10',
        'Session list in the save-failed state',
        'Structured',
        'State: another state of the same view. Error and retry',
      ],
      [
        'V11',
        'Registration step 2: participant details',
        'Random',
        'Drawn from the 20 views not in the structured sample (a result fixed in advance for teaching)',
      ],
      [
        'V12',
        'Registration step 1: choose session',
        'Process',
        'A step of the registration process V11 belongs to',
      ],
      [
        'V13',
        'Registration step 3: review',
        'Process',
        'A step of the registration process V11 belongs to',
      ],
      [
        'V14',
        'Registration step 4: registration complete',
        'Process',
        'A step of the registration process V11 belongs to',
      ],
    ],
    random:
      'The number of random samples follows the original’s rule: 10% of the structured sample. 10% of 10 is 1. The population is the 20 views not in the structured sample. When drawing, record the population list, the method, the time, and the result so another person can verify the process. If a view identical to one already in the sample is drawn, select another, and if there is no new view to select, finish this step. This page does not actually draw; it fixes in advance that the result was V11.',
    process:
      'If either sample includes part of a process, include every view that belongs to that process. Assume the processes related to V01–V10 are already inside the sample. V11 is step 2 of the four-step registration process, so V12, V13, and V14 are added.',
    stageCaption: 'Three stages of the sample: 10 → 11 → 14',
    stageHead: [
      'Stage',
      'Included views',
      'Count',
      'Views added at this stage',
      'Process steps still missing',
    ],
    stages: [
      ['Structured sample only', 'V01–V10', '10', '—', 'None'],
      ['Add the random sample', 'V01–V11', '11', 'V11', 'V12, V13, V14'],
      ['Complete the processes', 'V01–V14', '14', 'V12, V13, V14', 'None'],
    ],
    answer:
      'One random sample, and the final sample is 14, not 11. Stop at 11 and you evaluate only one step of the registration process.',
    instructions:
      'Choose the three stages in order, and also backwards, and compare the included views and missing process steps with the table.',
    solution: [
      '“Structured sample only” is 10 with no missing steps, because no part of a process has newly come in yet.',
      '“Add the random sample” is 11. With V11 in, the other three steps of the registration process are missing.',
      '“Complete the processes” is 14. Choose “Structured sample only” again and it returns to 10. Stages do not accumulate; only the values of that stage are shown.',
      'There is no duplicate view at any stage. 14 is the count before the comparison step.',
    ],
    review:
      '14 is not the end. If, in the comparison of Step 4, the random sample shows a type not present in the structured sample or a new finding, the original has you go back to Step 3 to add samples and says the findings of Step 2 might need adjusting too. In this example V11 is a “multi-step form” not present in the structured sample. So it is a reason to re-examine the structured sample.',
    notRate:
      'Choosing 14 of 30 is the size of the sample. Do not use it as a conformance or progress rate, as in “14/30 conform” or “47% evaluated”. And since the payment window of the registration process is out of scope, do not record the whole registration process as passed even when V12–V14 are all evaluated.',
    change:
      'Conditions to change: write what the final count would be if the draw were not V11 but a view belonging to no process, and how many random samples there would be if the structured sample were 20.',
  },
};

export const SampleSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.sample.id}>
      <DocH2 {...toc.sample} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.viewCaption} head={c.viewHead} rows={c.views} />
      <p>{c.random}</p>
      <p>{c.process}</p>
      <DocTable caption={c.stageCaption} head={c.stageHead} rows={c.stages} />
      <p>{c.answer}</p>
      <SampleStageDemo instructions={c.instructions}>
        {c.solution.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </SampleStageDemo>
      <p>{c.review}</p>
      <p>{c.notRate}</p>
      <p>{c.change}</p>
    </section>
  );
};
