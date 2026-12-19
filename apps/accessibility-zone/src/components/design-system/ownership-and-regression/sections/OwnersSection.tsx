import type { Locale } from '@it-tech-blog/preferences';
import { DocH2, DocTable } from '@it-tech-blog/ui';

import { getToc } from '../toc';

const content = {
  ko: {
    intro:
      '과업은 음소거 토글의 계약이 그것을 쓰는 모든 화면에서 지켜지게 하는 것입니다. 그러려면 누가 무엇을 책임지는지가 먼저 정해져야 합니다.',
    predict:
      '먼저 예상해 보세요. 버튼의 이름이 비어 있다면 컴포넌트를 만든 쪽의 문제일까요, 쓰는 쪽의 문제일까요?',
    answer:
      '계약에 따라 다릅니다. 컴포넌트가 label을 필수로 받는다면 값을 넘기는 소비 화면과 그 문구를 쓰는 콘텐츠 담당의 몫입니다. 계약이 없으면 서로 상대의 몫이라고 생각합니다.',
    layerCaption: '이 저장소의 제공 주체 (실제 구조)',
    layerHead: ['층', '제공하는 것', '제공 주체', '소비자'],
    layers: [
      [
        '@berrypjh/react-ui',
        'Popover, SegmentControl 같은 컴포넌트와 --ds-* 토큰, 테마',
        '이 저장소 밖의 별도 패키지',
        '이 저장소의 packages/ui와 각 존',
      ],
      [
        '@it-tech-blog/ui (소스는 packages/ui)',
        '문서 컴포넌트, 셸, 설정 팝오버',
        '이 저장소. 워크스페이스 안에서는 비공개 패키지',
        '이 저장소의 세 존',
      ],
      [
        '@berrypjh/it-tech-blog-ui (배포된 이름)',
        '같은 소스를 다른 저장소가 쓰도록 배포한 것',
        '이 저장소가 배포',
        '다른 저장소의 존. 이 저장소의 검사가 닿지 않음',
      ],
      ['각 존의 페이지와 예제', '이 장의 음소거 예제 같은 화면', '각 존', '독자'],
    ],
    layerAfter:
      '층이 다르면 고칠 수 있는 곳도 다릅니다. 별도 패키지의 문제는 이 저장소에서 고칠 수 없으니 재현을 전달하고, 배포된 패키지를 쓰는 다른 저장소의 화면은 이 저장소의 검사로 확인할 수 없으니 변경을 안내합니다.',
    roleCaption: '역할별 책임 (예시 정책)',
    roleHead: ['역할', '책임지는 것', '계약서에서 채우는 칸', '검사 시점'],
    roles: [
      [
        '디자인',
        '상태별 모양, 포커스 표시, 대비, 크기, 이름이 보이는 배치',
        '토큰, 상태별 시안',
        '시안 검토, 변경 제안 때',
      ],
      ['콘텐츠', '이름과 설명, 오류 문구, 두 언어의 번역', '이름 규칙, 번역 표', '문구 변경 때'],
      [
        '공용 컴포넌트 개발',
        '역할, 상태 속성, 키보드, 초점, 금지 조합',
        'props, 마크업, 상태 전이',
        '컴포넌트 변경 때마다',
      ],
      [
        '소비 화면 개발',
        '넘기는 이름과 문맥, 목록에서의 구분, 초점 복귀',
        '사용 문맥, 소비 화면 검사',
        '화면 변경과 공용 패키지 갱신 때',
      ],
      [
        'QA',
        '수동 점검과 실제 보조기술, 지원 조합의 기록',
        '지원 조합, 미확인, 예외',
        '배포 전과 배포 뒤',
      ],
    ],
  },
  en: {
    intro:
      'The task is for the mute toggle contract to hold on every screen that uses it. For that, who is responsible for what must be decided first.',
    predict:
      'Predict first. If a button’s name is empty, is it the problem of whoever built the component or whoever uses it?',
    answer:
      'It depends on the contract. If the component requires label, it is the share of the consumer screen that passes the value and the content owner who writes that text. Without a contract, each side thinks it is the other’s share.',
    layerCaption: 'Providers in this repository (real structure)',
    layerHead: ['Layer', 'What it provides', 'Provider', 'Consumer'],
    layers: [
      [
        '@berrypjh/react-ui',
        'Components such as Popover and SegmentControl, --ds-* tokens, themes',
        'A separate package outside this repository',
        'packages/ui and each zone in this repository',
      ],
      [
        '@it-tech-blog/ui (source in packages/ui)',
        'Document components, shell, settings popover',
        'This repository. A private package inside the workspace',
        'The three zones of this repository',
      ],
      [
        '@berrypjh/it-tech-blog-ui (published name)',
        'The same source published for other repositories',
        'Published by this repository',
        'Zones in other repositories. This repository’s checks do not reach them',
      ],
      [
        'Pages and examples of each zone',
        'Screens such as the mute example of this chapter',
        'Each zone',
        'Readers',
      ],
    ],
    layerAfter:
      'A different layer means a different place where a fix can happen. A problem in the separate package cannot be fixed in this repository, so hand over a reproduction; screens in other repositories that use the published package cannot be confirmed by this repository’s checks, so announce the change.',
    roleCaption: 'Responsibility by role (example policy)',
    roleHead: ['Role', 'Responsible for', 'Cells it fills in the contract', 'When it checks'],
    roles: [
      [
        'Design',
        'Appearance per state, focus indication, contrast, size, layout where the name is visible',
        'Tokens, per-state mockups',
        'Design review; when a change is proposed',
      ],
      [
        'Content',
        'Names and descriptions, error text, translation in both languages',
        'Naming rule, translation table',
        'When text changes',
      ],
      [
        'Shared component development',
        'Role, state attributes, keyboard, focus, forbidden combinations',
        'Props, markup, state transitions',
        'At every component change',
      ],
      [
        'Consumer screen development',
        'The name and context passed, distinction in lists, focus return',
        'Usage context, consumer screen checks',
        'On screen changes and shared package updates',
      ],
      [
        'QA',
        'Manual checks and real assistive technology, record of supported combinations',
        'Supported combinations, unknowns, exceptions',
        'Before and after release',
      ],
    ],
  },
};

export const OwnersSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.owners.id}>
      <DocH2 {...toc.owners} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <p>{c.answer}</p>
      <DocTable caption={c.layerCaption} head={c.layerHead} rows={c.layers} />
      <p>{c.layerAfter}</p>
      <DocTable caption={c.roleCaption} head={c.roleHead} rows={c.roles} />
    </section>
  );
};
