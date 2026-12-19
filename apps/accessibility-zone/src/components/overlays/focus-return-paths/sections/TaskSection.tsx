import type { Locale } from '@it-tech-blog/preferences';
import { DocH2 } from '@it-tech-blog/ui';

import { Steps } from '@/components/shared/Steps';

import { RecoveryPathDemo } from '../demos/RecoveryPathDemo';
import { ReturnRecordDemo } from '../demos/ReturnRecordDemo';
import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '이 장을 과업 하나로 마칩니다. 과업은 “신청 목록에서 한 행의 수정 창을 열고, 그 안에서 삭제 확인을 열었다가 닫고, 삭제하고, 저장이 늦게 끝나도 작업 위치를 잃지 않는다”입니다. 열린 창 안에 지금 열린 층이 적혀 있고, 닫을 때마다 예상한 도착지와 실제 활성 요소가 본문의 이력에 남습니다.',
    steps: [
      '“이도윤 신청 수정”을 열고, 그 안에서 “이 신청 삭제”를 눌러 삭제 확인을 엽니다.',
      'Escape를 한 번 누릅니다. 안쪽 창만 닫히고 초점이 “이 신청 삭제”에 있는지 봅니다.',
      'Escape를 한 번 더 누릅니다. 초점이 목록의 “이도윤 신청 수정”으로 돌아왔는지 봅니다.',
      '다시 열어 이번에는 삭제를 확인합니다. 초점이 다음 행의 수정 버튼에 도착했는지 이력에서 읽습니다.',
      '남은 행을 모두 삭제해 초점이 이전 행, 그다음 “신청 추가”로 가는지 확인하고 “처음 상태로”를 누릅니다.',
      '“김하늘 신청 수정”에서 인원을 바꿔 저장하고, 응답을 보내기 전에 닫습니다. “이도윤 신청 수정”을 연 뒤 창 안의 가상 서버에서 #1 성공 응답을 보냅니다.',
      '지금 창이 그대로 열려 있고 초점이 누른 버튼에 있는지, 목록의 김하늘 인원은 바뀌었는지 닫은 뒤 확인합니다.',
      '저장을 누른 뒤 실패 응답을 보내 창 안의 오류를 보고, 다시 저장해 성공 응답으로 마칩니다. 저장을 두 번 눌러 요청이 하나인지도 봅니다.',
    ],
    record:
      '조작을 마쳤으면 세 장면을 기록합니다. 장면마다 직전 위치, 열린 층과 닫은 이유, 예상한 도착지와 그 이유, 실제 활성 요소, 배경을 조작할 수 있었는지, 보조기술로 더 확인할 것을 적습니다. 화면의 이력에서 읽은 값만 관찰로 적습니다.',
  },
  en: {
    intro:
      'The chapter ends with one task: “open the edit window of one row in an application list, open and close a delete confirmation inside it, delete, and keep the working position even when a save finishes late.” The open window states which layers are open, and each closing leaves the expected destination and the actual active element in the history in the page.',
    steps: [
      'Open “Edit Doyun Lee’s application”, and inside it press “Delete this application” to open the confirmation.',
      'Press Escape once. See only the inner window close, with focus on “Delete this application”.',
      'Press Escape once more. See focus back on “Edit Doyun Lee’s application” in the list.',
      'Open it again and this time confirm the deletion. Read in the history whether focus arrived on the next row’s edit button.',
      'Delete the remaining rows to check focus going to the previous row and then “Add application”, and press “Back to start”.',
      'In “Edit Haneul Kim’s application”, change the seats, save, and close before sending a response. Open “Edit Doyun Lee’s application” and send the #1 success response from the model server inside the window.',
      'Check that the current window stays open with focus on the pressed button, and after closing, that Haneul Kim’s seats changed in the list.',
      'Press save and send a failure response to see the error inside the window, then save again and finish with a success response. Also press save twice and see only one request.',
    ],
    record:
      'After operating, record three scenes. For each, write the position just before, the open layers and the reason for closing, the expected destination and why, the actual active element, whether the background could be operated, and what remains to check with assistive technology. Record as observations only values read from the history on screen.',
  },
};

export const TaskSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.task.id}>
      <DocH2 {...toc.task} />
      <p>{c.intro}</p>
      <Steps items={c.steps} />
      <RecoveryPathDemo />
      <p>{c.record}</p>
      <ReturnRecordDemo />
    </section>
  );
};
