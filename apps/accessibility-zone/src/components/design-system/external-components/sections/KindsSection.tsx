import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 설정 버튼을 눌러 패널을 열고, 테마를 고르고, 닫은 뒤 하던 자리로 돌아오는 것입니다. 이 과업을 만드는 재료는 크게 세 가지입니다.',
    predict: '먼저 예상해 보세요. 스타일이 없는 동작 도구를 쓰면 접근성은 라이브러리가 책임질까요?',
    caption: '세 가지 재료를 과업으로 비교하기',
    head: ['', '스타일 없는 동작 도구 (Headless)', '완성형 외부 UI', '네이티브 요소'],
    rows: [
      [
        '제공하는 것',
        '상태, 키보드, 초점, ARIA 속성',
        '동작과 모양을 함께',
        '브라우저가 제공하는 동작',
      ],
      [
        '소비자가 채우는 것',
        '모양 전부, 대비, 포커스 표시, 이름',
        '이름, 번역, 테마 연결, 덮어쓴 모양',
        '모양, 이름, 필요한 상태 관리',
      ],
      [
        '패널 열고 닫기',
        '도구가 제공하는 범위를 문서와 소스로 확인',
        '컴포넌트가 제공하는 범위를 확인',
        'details나 dialog, popover 속성으로 가능한 범위를 확인',
      ],
      [
        '여럿 중 하나 고르기',
        '도구가 정한 역할을 확인',
        '컴포넌트가 정한 역할을 확인',
        '라디오 그룹이나 select',
      ],
      [
        '확인이 필요한 곳',
        '채운 모양이 계약을 깨지 않는지',
        '덮어쓴 클래스와 넘긴 이름',
        '브라우저와 보조기술 조합',
      ],
    ],
    answer:
      '절반만 책임집니다. 동작 도구는 모양을 주지 않으므로 대비, 포커스 표시, 크기는 소비자의 몫입니다. 완성형 UI도 이름과 번역은 소비자가 넘깁니다. 네이티브 요소도 브라우저와 보조기술의 조합마다 확인이 필요합니다. 어느 재료든 “누가 무엇을 채우는가”를 적어야 평가할 수 있습니다.',
    naming:
      '이 블로그가 쓰는 @berrypjh/react-ui는 모양까지 갖춘 컴포넌트를 제공하는 패키지입니다. 패키지 전체를 Headless라고 부르지 않습니다. 아래 평가는 패키지 전체가 아니라 설정 팝오버가 쓰는 네 가지에 한정합니다.',
  },
  en: {
    intro:
      'The task is to press the settings button to open a panel, pick a theme, close it, and return to where you were. There are broadly three materials to build this task from.',
    predict:
      'Predict first. If you use an unstyled behavior tool, is the library responsible for accessibility?',
    caption: 'Comparing three materials by task',
    head: ['', 'Unstyled behavior tool (headless)', 'Finished external UI', 'Native element'],
    rows: [
      [
        'What it provides',
        'State, keyboard, focus, ARIA attributes',
        'Behavior and appearance together',
        'Behavior the browser provides',
      ],
      [
        'What the consumer fills in',
        'All appearance, contrast, focus indication, names',
        'Names, translation, theme wiring, overridden appearance',
        'Appearance, names, any needed state management',
      ],
      [
        'Opening and closing a panel',
        'Confirm the provided scope in docs and source',
        'Confirm the scope the component provides',
        'Confirm what details, dialog, or the popover attribute can do',
      ],
      [
        'Choosing one of several',
        'Confirm the role the tool sets',
        'Confirm the role the component sets',
        'A radio group or select',
      ],
      [
        'Where confirmation is needed',
        'Whether the appearance filled in breaks the contract',
        'Overridden classes and passed names',
        'Browser and assistive technology combinations',
      ],
    ],
    answer:
      'Only half. A behavior tool gives no appearance, so contrast, focus indication, and size are the consumer’s share. Finished UI also has names and translations passed by the consumer. A native element still needs confirmation per browser and assistive technology combination. For any material, you can evaluate only once “who fills in what” is written.',
    naming:
      'The @berrypjh/react-ui package this blog uses provides components that come with appearance. Do not call the whole package headless. The evaluation below is limited to the four things the settings popover uses, not the whole package.',
  },
};

export const KindsSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.kinds.id}>
      <DocH2 {...toc.kinds} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <DocTable caption={c.caption} head={c.head} rows={c.rows} />
      <p>{c.answer}</p>
      <p>{c.naming}</p>
    </section>
  );
};
