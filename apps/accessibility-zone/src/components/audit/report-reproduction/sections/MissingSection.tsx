import type { Locale } from '@it-tech-blog/preferences';
import { Callout, DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    caseTitle: '가상 사례 EVT-17',
    caseBody: [
      '',
      '의 최종 과업에서 “목록의 회차명을 없애고 아이콘만 남긴다”는 변경 제안을 판정했습니다. EVT-17은 그 제안이 그대로 적용됐다고 가정한 가상의 버전에 들어온 가상의 제보입니다. 지금의 20.3 예제나 실제 사용자의 결함이 아닙니다.',
    ],
    report: '제보 원문: “S17만 음소거하려는데 어떤 버튼인지 구별하기 어렵다.”',
    goal: '사용자의 목표는 세 가지입니다. S17만 저장에 성공해 음소거 적용이 되고, S18은 음소거 해제로 남고, 저장이 실패하면 오류를 찾아 다시 시도하는 것입니다.',
    predict: '먼저 예상해 보세요. 이 한 줄에서 재현에 필요한 정보는 몇 가지나 빠져 있을까요?',
    caption: '제보 한 줄에 있는 것과 없는 것',
    head: ['필요한 정보', '제보에 있는가', '없으면 생기는 일'],
    rows: [
      ['사용자 목표', '있음. S17만 음소거', '—'],
      [
        '입력 방식',
        '없음',
        '키보드, 터치, 화면 낭독기, 음성 입력 중 무엇인지에 따라 “구별”의 뜻이 달라짐',
      ],
      ['환경과 버전', '없음', '브라우저와 보조기술 조합을 몰라 같은 조건을 만들 수 없음'],
      ['빌드', '없음', '어느 버전의 화면인지 몰라 이미 고친 문제를 다시 찾게 됨'],
      ['시작 상태', '없음', '목록에 회차가 몇 개였는지, 저장 중이었는지 모름'],
      [
        '실제로 일어난 일',
        '일부. “구별하기 어렵다”',
        '고르지 못했는지, 잘못 골랐는지, 저장이 실패했는지 모름',
      ],
    ],
    answer:
      '다섯 가지가 빠져 있거나 불분명합니다. 빠진 정보는 추측으로 채우지 않습니다. 제보한 사람에게 물을 수 있으면 묻고, 물을 수 없으면 “확인 못 한 조건”으로 남깁니다.',
    calloutTitle: '적지 않는 것',
    callout:
      '재현 기록에는 작동 조건만 적습니다. 제보한 사람의 이름, 연락처, 장애의 진단명은 적지 않습니다. “화면 낭독기로 버튼 목록을 훑어 이동함”처럼 어떻게 사용했는지를 적으면 재현에 충분합니다.',
  },
  en: {
    caseTitle: 'Fictional case EVT-17',
    caseBody: [
      'The final task of ',
      ' judged the proposed change “remove the session name from the list and leave only the icon”. EVT-17 is a fictional report received on a fictional version that assumes the proposal was applied as is. It is not a defect of the current 20.3 example or of any real user.',
    ],
    report:
      'Report as received: “I want to mute only S17, but it is hard to tell which button is which.”',
    goal: 'The user has three goals: only S17 saves successfully and becomes muted, S18 stays not muted, and if saving fails, the error can be found and retried.',
    predict:
      'Predict first. How many pieces of information needed for reproduction are missing from this one line?',
    caption: 'What the one-line report has and lacks',
    head: ['Needed information', 'In the report?', 'What happens without it'],
    rows: [
      ['User goal', 'Yes. Mute only S17', '—'],
      [
        'Input method',
        'No',
        '“Tell apart” means different things for keyboard, touch, screen reader, or voice input',
      ],
      [
        'Environment and versions',
        'No',
        'Without the browser and assistive technology combination the same conditions cannot be built',
      ],
      [
        'Build',
        'No',
        'Without knowing which version of the screen, you look again for a problem already fixed',
      ],
      [
        'Starting state',
        'No',
        'How many sessions were in the list, and whether a save was in progress, are unknown',
      ],
      [
        'What actually happened',
        'Partly. “Hard to tell”',
        'Could not pick, picked wrong, or the save failed: unknown',
      ],
    ],
    answer:
      'Five are missing or unclear. Do not fill missing information by guessing. Ask the reporter if you can, and if you cannot, leave it as an “unconfirmed condition”.',
    calloutTitle: 'What not to write',
    callout:
      'A reproduction record holds operating conditions only. Do not write the reporter’s name, contact details, or diagnosis. Writing how the product was used, such as “moves by skimming the list of buttons with a screen reader”, is enough for reproduction.',
  },
};

export const MissingSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.missing.id}>
      <DocH2 {...toc.missing} />
      <Callout variant="note" title={c.caseTitle}>
        {c.caseBody[0]}
        <PageLink locale={locale} id="ownership-and-regression" hash="final-task" />
        {c.caseBody[1]}
      </Callout>
      <p>{c.report}</p>
      <p>{c.goal}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <Callout variant="practice" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
