import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const minimal = `<!doctype html>
<html lang="ko">
  <title>P-01 최소 재현</title>
  <button type="button" aria-pressed="false">S17 알림 음소거</button>
  <button type="button" aria-pressed="false">S18 알림 음소거</button>
</html>`;

const content = {
  ko: {
    intro:
      '이 섹션은 F-01과 다른, 별도의 가상 사례 P-01을 씁니다. 가정은 이렇습니다. 문제를 스크립트도 스타일도 없는 네이티브 HTML까지 줄였는데도, 가상의 브라우저 X의 한 버전에서만 결과가 다릅니다. 실제 브라우저의 결함이 아니고, 이 페이지는 어디에도 제보를 보내지 않습니다.',
    predict:
      '먼저 예상해 보세요. 우리 화면에서 한 브라우저만 다르게 동작한다면 바로 그 브라우저에 제보해도 될까요?',
    ruleOutCaption: '제보 전에 먼저 배제할 세 가지',
    ruleOutHead: ['배제할 것', '확인 방법', 'P-01에서의 결과 (가정)'],
    ruleOut: [
      [
        '저작 오류',
        '우리 코드를 걷어 내고 네이티브 요소만 남긴 최소 문서에서도 남는지',
        '최소 문서에서도 남음',
      ],
      [
        '설정',
        '브라우저와 보조기술을 기본 설정으로, 확장 기능 없이 다시 해도 남는지',
        '기본 설정에서도 남음',
      ],
      [
        '지원 차이',
        '그 기능이 그 조합에서 지원된다고 문서에 나와 있는지, 앞 버전에서는 됐는지',
        '앞 버전에서는 기대대로 동작함',
      ],
    ],
    answer:
      '아직 안 됩니다. 한 브라우저만 다르다는 것은 출발점입니다. 우리 코드의 오류, 설정, 원래 지원하지 않는 기능일 가능성을 먼저 지워야 합니다. 세 가지를 지운 뒤에도 남으면 제보 초안을 씁니다.',
    minimalLabel: 'P-01 최소 재현 문서 (가상)',
    caption: 'P-01 제보 초안 (가상. 보내지 않음)',
    head: ['항목', '내용'],
    rows: [
      [
        '요약',
        '네이티브 button의 aria-pressed 변경이 브라우저 X 버전 N에서 전달되지 않음 (한 문장, 한 가지 문제만)',
      ],
      [
        '버전 · 환경',
        '브라우저 X 버전 N과 빌드 번호, 운영체제와 버전, 보조기술과 버전. 문제가 재현되는 가장 이른 버전',
      ],
      [
        '재현 단계',
        '1. 최소 문서를 연다 2. 첫 번째 버튼으로 이동한다 3. 눌러 상태를 바꾼다 4. 다시 그 버튼의 상태를 확인한다',
      ],
      [
        '기대한 결과와 근거',
        '눌림 상태가 바뀐 것으로 전달됨. 근거: 관련 표준의 해당 절 (제보에 절 주소를 적음)',
      ],
      ['실제 결과', '상태가 바뀌기 전 그대로 전달됨'],
      [
        '재현율',
        '시도한 횟수 가운데 재현된 횟수 (예: 5번 중 5번). 한 번이라도 안 됐으면 그 조건을 적음',
      ],
      [
        '비교 결과',
        '같은 문서를 버전 N-1에서: 기대대로. 다른 브라우저에서: 기대대로. 다른 보조기술 조합에서: 미실행',
      ],
      ['영향', '눌림 상태에 기대는 모든 토글 버튼. 사용자는 음소거가 적용됐는지 알 수 없음'],
      ['우회', '상태를 보이는 글자로도 함께 제공함. 우회가 임시라는 점을 적음'],
      ['중복 확인', '같은 문제가 이미 제보됐는지 검색한 낱말과 결과'],
      ['첨부', '최소 재현 문서. 실제 서비스 주소, 사용자 정보, 내부 화면 캡처는 넣지 않음'],
    ],
    after:
      '초안은 원인을 단정하지 않습니다. “브라우저 X의 버그”라고 쓰지 않고 “버전 N에서 이렇게 관찰됨, 버전 N-1에서는 이렇게 관찰됨”이라고 씁니다. 책임이 어디에 있는지는 받는 쪽이 판단합니다. 비교 결과의 미실행도 그대로 적습니다.',
    guideTitle: '제보 지침에서 공통으로 요구하는 것',
    guide:
      'Mozilla의 Bug Writing Guidelines는 재현 단계를 제보에서 가장 중요한 부분이라고 하고, 문제 하나에 제보 하나, 이미 제보됐는지 확인, 정확한 재현 단계와 기대한 결과 · 실제 결과, 줄인 테스트 케이스 첨부를 요구합니다. WebKit의 Bug Report Guidelines는 버전, 구성요소, 플랫폼과 운영체제, 요약, 설명 같은 항목을 두고, 제보 하나에 문제를 둘 이상 넣지 말 것과 줄인 테스트 케이스 첨부를 안내합니다. 실제로 제보할 때는 그 프로젝트의 지침을 다시 읽습니다.',
    ours: '플랫폼에 제보했다고 우리 쪽 조치가 끝나지 않습니다. 사용자는 지금 그 버전을 쓰고 있습니다. 우회를 적용했다면 감사 보고서의 임시 대안에 적고, 플랫폼이 고쳐진 뒤 우회를 걷어 낼 조건을 재검토 조건으로 남깁니다.',
  },
  en: {
    intro:
      'This section uses P-01, a separate fictional case different from F-01. The assumption: the problem was reduced to native HTML with no script and no style, and still the result differs in only one version of a fictional browser X. It is not a defect of any real browser, and this page sends no report anywhere.',
    predict:
      'Predict first. If only one browser behaves differently on our screen, may you report to that browser right away?',
    ruleOutCaption: 'Three things to rule out before reporting',
    ruleOutHead: ['What to rule out', 'How to check', 'Result in P-01 (assumed)'],
    ruleOut: [
      [
        'Authoring error',
        'Whether it remains in a minimal document with our code removed and only native elements left',
        'Remains in the minimal document',
      ],
      [
        'Settings',
        'Whether it remains with browser and assistive technology at default settings, without extensions',
        'Remains at default settings',
      ],
      [
        'Support differences',
        'Whether documentation says the feature is supported in that combination, and whether it worked in the previous version',
        'Behaves as expected in the previous version',
      ],
    ],
    answer:
      'Not yet. One browser differing is a starting point. First cross off the possibility of an error in our code, of settings, and of a feature that was never supported. If it remains after the three are crossed off, write a report draft.',
    minimalLabel: 'P-01 minimal reproduction document (fictional)',
    caption: 'P-01 report draft (fictional; not sent)',
    head: ['Item', 'Content'],
    rows: [
      [
        'Summary',
        'A change of aria-pressed on a native button is not conveyed in browser X version N (one sentence, one problem only)',
      ],
      [
        'Version, environment',
        'Browser X version N and build number, operating system and version, assistive technology and version. The earliest version in which the problem reproduces',
      ],
      [
        'Steps to reproduce',
        '1. Open the minimal document 2. Move to the first button 3. Press it to change the state 4. Check the state of that button again',
      ],
      [
        'Expected result, with grounds',
        'The pressed state is conveyed as changed. Grounds: the relevant section of the related standard (give the section address in the report)',
      ],
      ['Actual result', 'The state is conveyed as it was before the change'],
      [
        'Reproduction rate',
        'Times reproduced out of times tried (for example, 5 of 5). If it failed to reproduce even once, write that condition',
      ],
      [
        'Comparison results',
        'The same document in version N-1: as expected. In another browser: as expected. In another assistive technology combination: not run',
      ],
      [
        'Impact',
        'Every toggle button that relies on the pressed state. The user cannot tell whether mute was applied',
      ],
      [
        'Workaround',
        'Also provide the state as visible text. Note that the workaround is temporary',
      ],
      [
        'Duplicate check',
        'The words searched to see whether the same problem was already reported, and the result',
      ],
      [
        'Attachments',
        'The minimal reproduction document. No real service address, user information, or internal screenshots',
      ],
    ],
    after:
      'The draft does not assert the cause. It does not say “a bug in browser X”; it says “observed like this in version N, observed like this in version N-1”. Where responsibility lies is for the receiving side to judge. The not run in the comparison results is written as is.',
    guideTitle: 'What reporting guidelines ask for in common',
    guide:
      'Mozilla’s Bug Writing Guidelines call steps to reproduce the most important part of a report and ask for one report per issue, checking whether it was already reported, precise steps with expected and actual results, and an attached reduced test case. WebKit’s Bug Report Guidelines list fields such as version, component, platform and OS, summary, and description, and advise not including more than one bug per report and attaching a test case reduction. When actually reporting, read that project’s guidelines again.',
    ours: 'Reporting to the platform does not finish action on our side. Users are on that version now. If a workaround was applied, write it under temporary alternatives in the audit report, and leave the condition for removing the workaround after the platform is fixed as a condition for review.',
  },
};

export const PlatformSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.platform.id}>
      <DocH2 {...toc.platform} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.ruleOutCaption} head={c.ruleOutHead} rows={c.ruleOut} />
      <p>{c.answer}</p>
      <CodeBlock label={c.minimalLabel} code={minimal} />
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.after}</p>
      <Callout variant="note" title={c.guideTitle}>
        {c.guide}
      </Callout>
      <p>{c.ours}</p>
    </section>
  );
};
