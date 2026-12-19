import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '아래 항목은 이 페이지가 대신 확인해 줄 수 없습니다. 실제 휴대전화나 태블릿에서 위의 폼을 열고 차례로 확인한 뒤, 기기와 브라우저의 이름 · 판과 함께 적습니다. 확인하지 못한 줄은 지우지 말고 “미확인”으로 남깁니다.',
    caption: '실제 기기에서 확인할 항목 (수동 절차)',
    head: ['확인할 것', '기대', '적을 것'],
    rows: [
      [
        '세로에서 입력하다가 가로로 돌리기',
        '내용이 가려지지 않고 적은 값과 오류 글이 남음',
        '방향을 바꾼 시점, 남은 값',
      ],
      [
        '참석 인원 칸을 눌러 가상 키보드 띄우기',
        '입력 중인 칸이 키보드에 가리지 않거나 스크롤로 보임',
        '키보드가 뜬 뒤 칸과 “신청 보내기”의 위치',
      ],
      [
        '두 손가락으로 벌려 확대하기',
        '확대가 막히지 않고, 확대한 채로 폼 끝까지 갈 수 있음',
        '확대가 되는지, 가로 스크롤이 필요한 곳',
      ],
      [
        '기기를 흔들기',
        '이 폼에서는 아무 일도 일어나지 않음. 동작 입력을 쓰지 않음',
        '저절로 실행된 기능이 있는지',
      ],
      [
        '운영체제의 방향 고정을 켠 채 사용하기',
        '고정한 방향에서 과업을 끝낼 수 있음',
        '고정한 방향, 끝낸 단계',
      ],
    ],
  },
  en: {
    intro:
      'This page cannot check the items below for you. Open the form above on a real phone or tablet, check them in turn, and write them down with the device and browser names and versions. Do not delete a row you could not check; leave it as “not checked”.',
    caption: 'Items to check on a real device (manual procedure)',
    head: ['What to check', 'Expected', 'What to record'],
    rows: [
      [
        'Rotating to landscape while typing in portrait',
        'Content is not hidden, and the typed values and error text remain',
        'When the orientation changed, and the values left',
      ],
      [
        'Tapping the party size field to bring up the virtual keyboard',
        'The field being typed in is not covered, or can be scrolled into view',
        'Where the field and “Send request” sit after the keyboard appears',
      ],
      [
        'Spreading two fingers to zoom',
        'Zoom is not blocked, and the end of the form is reachable while zoomed',
        'Whether zoom works, and where horizontal scrolling is needed',
      ],
      [
        'Shaking the device',
        'Nothing happens in this form; it uses no motion input',
        'Whether any function ran by itself',
      ],
      [
        'Using it with the OS orientation lock on',
        'The task can be finished in the locked orientation',
        'The locked orientation, and the step reached',
      ],
    ],
  },
};

export const ManualSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.manual.id}>
      <DocH2 {...toc.manual} />
      <p>{c.intro}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
    </section>
  );
};
