import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '정상 경로만 적은 계약은 절반입니다. 버튼을 쓸 수 없을 때, 기다릴 때, 실패했을 때, 버튼이 사라질 때를 각각 따로 적습니다. 한 줄로 “비활성 처리”라고 뭉치지 않습니다.',
    caption: '정상 경로 밖의 상태 (예시 계약)',
    head: ['상태', '언제', '보이는 것', '입력을 받으면', '초점', '검증'],
    rows: [
      [
        '비활성',
        '권한이 없어 계속 쓸 수 없음',
        '쓸 수 없다는 이유를 글로',
        '아무것도 바뀌지 않음',
        '정책에 따라 순서에서 빼거나 남김. 고른 쪽을 적음',
        '이유가 버튼의 설명으로 이어지는지',
      ],
      [
        '대기',
        '저장 요청을 보낸 뒤 응답 전',
        '저장 중이라는 문구와 확정된 상태',
        '같은 항목의 중복 요청을 막음',
        '누른 버튼에 남음',
        '두 번 눌러도 요청이 하나인지',
      ],
      [
        '오류',
        '저장 실패',
        '무엇이 실패했고 지금 상태가 무엇인지',
        '다시 시도할 수 있음',
        '옮기지 않음. 오류는 그 버튼의 설명으로 이어짐',
        '오류가 맞는 항목에만 이어지는지',
      ],
      [
        '재시도',
        '오류 뒤 다시 누름',
        '다시 저장 중',
        '대기와 같음',
        '재시도 컨트롤이 사라지면 같은 항목의 토글로',
        '성공 뒤 그 항목만 바뀌는지',
      ],
      [
        '제거',
        '항목이 목록에서 사라짐',
        '목록이 줄어듦',
        '—',
        '초점이 그 항목에 있었다면 이웃 항목이나 목록의 제목으로',
        '초점이 문서 처음으로 떨어지지 않는지',
      ],
    ],
    after: [
      '이 다섯 상태를 실제로 재현하는 예제는 ',
      '에 있습니다. 변경 뒤 초점이 갈 곳의 원리는 ',
      '에서 다뤘습니다.',
    ],
    na: '이 버튼에는 해당하지 않는 상태도 적어 둡니다. 음소거 토글은 값을 입력받지 않으므로 빈 값과 입력 오류가 없고, 확인 대화상자가 없으므로 취소 경로가 없습니다. 해당 없음을 적어 두면 빠뜨린 것과 구별됩니다.',
  },
  en: {
    intro:
      'A contract that writes only the normal path is half a contract. Write separately for when the button cannot be used, when it is waiting, when it failed, and when it disappears. Do not lump them into one line saying “handle disabled”.',
    caption: 'States outside the normal path (example contract)',
    head: ['State', 'When', 'What is visible', 'On input', 'Focus', 'Verification'],
    rows: [
      [
        'Unavailable',
        'Cannot be used for now because of missing permission',
        'The reason, in text',
        'Nothing changes',
        'Removed from or kept in the order by policy; write which',
        'Whether the reason is wired as the button’s description',
      ],
      [
        'Waiting',
        'After a save request, before the response',
        'Text saying it is saving, and the confirmed state',
        'Duplicate requests for the same item are blocked',
        'Stays on the pressed button',
        'Whether two presses make one request',
      ],
      [
        'Error',
        'Saving failed',
        'What failed and what the state is now',
        'Retry is possible',
        'Not moved. The error is wired as that button’s description',
        'Whether the error is wired only to the right item',
      ],
      [
        'Retry',
        'Pressed again after an error',
        'Saving again',
        'Same as waiting',
        'If the retry control disappears, to the toggle of the same item',
        'Whether only that item changes after success',
      ],
      [
        'Removal',
        'An item leaves the list',
        'The list gets shorter',
        '—',
        'If focus was on that item, to a neighboring item or the list heading',
        'Whether focus does not drop to the start of the document',
      ],
    ],
    after: [
      'An example that really reproduces these five states is in ',
      '. The principle of where focus goes after a change was covered in ',
      '.',
    ],
    na: 'Also write the states that do not apply to this button. A mute toggle takes no typed value, so there is no empty value or input error, and there is no confirmation dialog, so there is no cancel path. Writing “not applicable” tells it apart from something forgotten.',
  },
};

export const StatesSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.states.id}>
      <DocH2 {...toc.states} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>
        {c.after[0]}
        <PageLink locale={locale} id="component-api-defaults" hash="api-practice" />
        {c.after[1]}
        <PageLink locale={locale} id="focus-after-changes" />
        {c.after[2]}
      </p>
      <p>{c.na}</p>
    </section>
  );
};
