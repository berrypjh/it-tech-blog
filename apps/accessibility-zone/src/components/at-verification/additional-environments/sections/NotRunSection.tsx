import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const template = {
  ko: `[추가 조합 계획]
조합:
넣는 이유(과업 · 입력 수단 · 지원 근거 · 예상 위험):
우선순위:
버전 · 설정:
준비물:
진입 · 도움 · 종료 방법(확인한 출처):
과업과 최소 조작:
성공 조건(실행 전에 적음):
상태(실행함 / 미실행 / 판정 보류):
미실행 · 보류 사유:
다음 담당자와 다음 시도:`,
  en: `[Additional combination plan]
Combination:
Reason to add (task, input means, support basis, expected risk):
Priority:
Versions and settings:
What to prepare:
Entry, help, and exit (source checked):
Task and minimum operation:
Success condition (written before running):
Status (run / not run / verdict held):
Reason for not running or holding:
Next owner and next attempt:`,
};

const content = {
  ko: {
    intro:
      '다섯 환경을 모두 갖춘 사람은 드뭅니다. 실행하지 못한 조합은 빈칸으로 두지 않고, 왜 못 했는지와 다음에 누가 무엇을 할지를 적습니다. 그 줄은 사유와 다음 시도만 있어도 완성된 기록입니다.',
    caption: '실행하지 못할 때의 대안',
    head: ['상황', '남기는 것', '적지 않는 것'],
    rows: [
      [
        '기기나 제품이 없음',
        '미실행, 사유, 준비물, 다음 담당자',
        '다른 조합의 결과를 옮긴 통과 · 실패',
      ],
      [
        '기기는 있으나 조작법을 확인하지 못함',
        '판정 보류, 확인하지 못한 조작, 볼 도움말',
        '몇 번 눌러 보다 된 것을 근거로 한 통과',
      ],
      [
        '그 환경의 사용자에게서 제보만 받음',
        '제보 내용 그대로, 기기 · 모드 · 단계 가운데 빠진 것, 재현 미확인',
        '재현하지 않은 제보를 확정된 결함으로',
      ],
      [
        '자동 검사나 키보드만으로 확인함',
        '그 검사의 범위(DOM · 키보드), 해당 환경은 미실행',
        '“확대 · 음성 · 스위치에서 확인”이라는 표현',
      ],
    ],
    codeLabel: '추가 조합 계획 칸 (빈 양식)',
    vary: '바꿔 볼 조건: 위 계획표에서 한 줄을 골라 자신의 서비스에 맞게 이유를 다시 적어 봅니다. 이유를 적을 수 없으면 그 조합은 지금은 넣지 않고, 넣지 않은 이유를 남깁니다.',
  },
  en: {
    intro:
      'Few people have all five environments. Do not leave a combination you could not run blank; write why you could not and who does what next. That line is a complete record with only the reason and the next attempt.',
    caption: 'Alternatives when you cannot run it',
    head: ['Situation', 'What to leave', 'What not to write'],
    rows: [
      [
        'No device or product',
        'Not run, the reason, what to prepare, the next owner',
        'A pass or failure carried over from another combination',
      ],
      [
        'A device, but the operation was not confirmed',
        'Verdict held, the operation not confirmed, the help to read',
        'A pass based on something working after pressing a few times',
      ],
      [
        'Only a report from a user of that environment',
        'The report as given, which of device, mode, and steps are missing, not reproduced',
        'A report not reproduced as a confirmed defect',
      ],
      [
        'Checked only by automated tests or keyboard',
        'The scope of that check (DOM, keyboard), and the environment as not run',
        'The phrase “checked with magnification, voice, and switch”',
      ],
    ],
    codeLabel: 'Additional combination plan (blank form)',
    vary: 'Conditions to change: pick one line of the plan table and rewrite the reason for your own service. If you cannot write a reason, leave that combination out for now and record why.',
  },
};

export const NotRunSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.notRun.id}>
      <DocH2 {...toc.notRun} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <CodeBlock label={c.codeLabel} code={template[locale]} />
      <p>{c.vary}</p>
    </section>
  );
};
